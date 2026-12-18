import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "학습과 서빙의 자원 경계를 실제 스케줄링·승인 동작으로 진단하고, 검증된 불변 결과물로 두 영역을 연결한다.",
    "Diagnose training/serving resource boundaries through real scheduling and admission behavior, and connect both sides via verified immutable artifacts."
  ],
  "example": "apiVersion: v1\nkind: ResourceQuota\nmetadata: {name: gpu, namespace: training}\nspec:\n  hard:\n    requests.nvidia.com/gpu: \"8\"\n# serving: image ranker@sha256:ab12..., model ranker v12",
  "questions": [
    {
      "prompt": [
        "training 네임스페이스에 requests.nvidia.com/gpu: 8 할당량이 있고 이미 GPU 8개가 요청된 상태입니다. 작업이 GPU 1개짜리 파드를 하나 더 만들면?",
        "Namespace training has ResourceQuota requests.nvidia.com/gpu: 8 and 8 GPUs are already requested. A job creates one more 1-GPU pod. What happens?"
      ],
      "choices": [
        [
          "API 서버가 할당량 초과로 파드 생성을 거부한다",
          "The API server rejects the pod creation for exceeding quota"
        ],
        [
          "GPU가 풀릴 때까지 Pending 상태로 대기한다",
          "It waits as Pending until a GPU frees up"
        ],
        [
          "serving 네임스페이스의 남는 GPU로 배치된다",
          "It is placed on spare GPUs of the serving namespace"
        ],
        [
          "가장 낮은 우선순위의 서빙 파드를 선점한다",
          "It preempts the lowest-priority serving pod"
        ]
      ],
      "explanation": [
        "할당량은 생성 시점의 승인 단계에서 검사되므로 초과 요청은 대기열에 들어가지 않고 403으로 거부됩니다. 할당량은 다른 네임스페이스 자원을 빌려오거나 선점하지 않습니다.",
        "Quota is enforced at admission, so an over-quota create is rejected (403 Forbidden), not queued. Quota never borrows another namespace's capacity or triggers preemption."
      ],
      "concept": "quota-admission-rejection",
      "reference": "https://kubernetes.io/docs/concepts/policy/resource-quotas/"
    },
    {
      "prompt": [
        "training 네임스페이스에 requests.cpu·requests.memory 할당량을 추가하자, 자원 요청이 없는 기존 작업 파드가 생성되지 않습니다. 가장 덜 파괴적인 해결책은?",
        "After adding requests.cpu and requests.memory quota to training, existing job pods without resource requests fail to be created. What is the least disruptive fix?"
      ],
      "choices": [
        [
          "LimitRange로 기본 요청값을 지정하거나 파드에 요청값을 명시한다",
          "Add a LimitRange with default requests, or set requests on the pods"
        ],
        [
          "할당량을 삭제해 이전 상태로 되돌린다",
          "Delete the quota to restore the previous behavior"
        ],
        [
          "할당량의 hard 값을 두 배로 늘린다",
          "Double the quota's hard values"
        ],
        [
          "작업을 할당량이 없는 default 네임스페이스로 옮긴다",
          "Move the jobs to the default namespace, which has no quota"
        ]
      ],
      "explanation": [
        "컴퓨트 할당량이 켜지면 해당 자원의 요청값이 없는 파드는 거부됩니다. 한도를 늘려도 '값이 없음'은 해결되지 않고, 다른 네임스페이스로 옮기면 경계 자체가 무너집니다.",
        "Once compute quota is enabled, pods lacking requests for those resources are rejected. Raising the hard limit doesn't supply missing values, and moving namespaces dismantles the boundary."
      ],
      "concept": "quota-requires-requests",
      "reference": "https://kubernetes.io/docs/concepts/policy/limit-range/"
    },
    {
      "prompt": [
        "네임스페이스별 할당량은 지켜지는데, 학습 파드가 서빙 파드와 같은 GPU 노드에 놓일 때 서빙 p99가 급증합니다. 빠진 경계는?",
        "Per-namespace quotas hold, yet serving p99 spikes whenever training pods land on the same GPU nodes as serving. Which boundary is missing?"
      ],
      "choices": [
        [
          "서빙 노드에 taint를 두고 서빙 파드에만 toleration과 노드 어피니티를 준다",
          "Taint serving nodes and give only serving pods the toleration plus node affinity"
        ],
        [
          "학습 네임스페이스의 할당량을 더 늘린다",
          "Increase the training namespace quota further"
        ],
        [
          "서빙 네임스페이스 할당량을 높여 노드를 예약한다",
          "Raise the serving namespace quota to reserve nodes"
        ],
        [
          "학습 Deployment의 복제본 수를 늘린다",
          "Increase the replica count of the training Deployment"
        ]
      ],
      "explanation": [
        "할당량은 총 소비량만 제한하고 파드를 어느 노드에 둘지는 정하지 않으며 용량을 예약하지도 않습니다. taint는 다른 파드를 밀어내고 어피니티는 서빙 파드를 끌어오므로 둘을 함께 써야 노드 풀이 분리됩니다.",
        "Quota caps aggregate consumption; it neither places pods nor reserves capacity. A taint repels other pods and affinity attracts serving pods—both are needed to dedicate a node pool."
      ],
      "concept": "node-pool-isolation",
      "reference": "https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/"
    },
    {
      "prompt": [
        "클러스터가 학습 파드로 가득 차서 트래픽 피크에 새 서빙 파드가 Pending에 머뭅니다. 서빙이 먼저 자원을 얻게 하려면?",
        "The cluster is full of training pods, and new serving pods stay Pending during a traffic peak. Which design lets serving obtain capacity first?"
      ],
      "choices": [
        [
          "서빙에 더 높은 PriorityClass를 주고 학습은 체크포인트로 선점에 대비한다",
          "Give serving a higher PriorityClass and make training checkpoint so it tolerates preemption"
        ],
        [
          "학습 파드의 PriorityClass를 서빙보다 높인다",
          "Give training a higher PriorityClass than serving"
        ],
        [
          "서빙 파드를 BestEffort QoS로 바꾼다",
          "Switch serving pods to BestEffort QoS"
        ],
        [
          "스케줄러를 재시작해 Pending 파드를 다시 평가한다",
          "Restart the scheduler to re-evaluate Pending pods"
        ]
      ],
      "explanation": [
        "스케줄러는 배치할 곳이 없을 때 더 낮은 우선순위 파드를 선점할 수 있습니다. QoS는 노드 압박 시 축출 순서에 관여할 뿐 스케줄링 우선권을 주지 않고, 재시작은 용량을 만들지 않습니다.",
        "The scheduler can preempt lower-priority pods when a pending pod cannot fit. QoS affects node-pressure eviction, not scheduling precedence, and restarting creates no capacity."
      ],
      "concept": "priority-preemption",
      "reference": "https://kubernetes.io/docs/concepts/scheduling-eviction/pod-priority-preemption/"
    },
    {
      "prompt": [
        "서빙이 s3://models/ranker/latest/ 경로를 읽는데 야간 학습이 그 경로를 덮어써 장애가 났습니다. 재발을 막는 연결 방식은?",
        "Serving reads s3://models/ranker/latest/, and a nightly training run overwrote it, causing an incident. Which connection prevents recurrence?"
      ],
      "choices": [
        [
          "배포를 등록된 모델 버전 번호에 고정하고 그 번호를 배포 기록에 남긴다",
          "Pin deployment to a registered model version number and record it in the deployment"
        ],
        [
          "야간 학습 시각을 트래픽이 적은 시간으로 옮긴다",
          "Move the nightly run to a low-traffic hour"
        ],
        [
          "latest 경로를 두 번째 버킷에도 복사한다",
          "Also copy the latest path into a second bucket"
        ],
        [
          "서빙 복제본을 늘려 일부만 영향을 받게 한다",
          "Add serving replicas so only some are affected"
        ]
      ],
      "explanation": [
        "가변 경로는 어떤 결과물이 배포됐는지 보장하지 못합니다. 시간을 옮기거나 복사해도 덮어쓰기 위험은 그대로이고, 버전에 고정해야 재현과 감사가 가능합니다.",
        "A mutable path cannot guarantee which artifact is deployed. Rescheduling or copying keeps the overwrite risk; pinning to a version makes the deployment reproducible and auditable."
      ],
      "concept": "immutable-model-version",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "서빙 매니페스트가 image: ranker:v3를 쓰는데, 같은 태그가 새 빌드로 다시 푸시되어 나중에 이미지를 받은 노드는 다른 코드를 실행합니다. 결과물을 불변으로 만드는 변경은?",
        "The serving manifest uses image: ranker:v3. The tag was re-pushed with a new build, so nodes pulling later run different code. Which change makes the artifact immutable?"
      ],
      "choices": [
        [
          "이미지를 @sha256 다이제스트로 참조한다",
          "Reference the image by its @sha256 digest"
        ],
        [
          "imagePullPolicy를 Always로 설정한다",
          "Set imagePullPolicy to Always"
        ],
        [
          "태그 이름을 v3-final로 바꾼다",
          "Rename the tag to v3-final"
        ],
        [
          "태그를 latest로 고정한다",
          "Pin the tag to latest"
        ]
      ],
      "explanation": [
        "태그는 다시 가리킬 수 있어 불변이 아닙니다. Always는 매번 그 시점의 태그 내용을 받아올 뿐이고, 다이제스트만이 특정 내용을 고정합니다.",
        "Tags can be repointed, so they are not immutable. Always merely pulls whatever the tag currently names; only a digest fixes exact content."
      ],
      "concept": "image-digest-pinning",
      "reference": "https://kubernetes.io/docs/concepts/containers/images/"
    },
    {
      "prompt": [
        "후보 모델에 입력 시그니처 {age: long, country: string}가 기록되어 있지만 실제 서빙 요청에는 country가 없습니다. 이 불일치를 어디서 잡아야 하나?",
        "A candidate model is logged with input signature {age: long, country: string}, but real serving payloads lack country. Where should this mismatch be caught?"
      ],
      "choices": [
        [
          "승격 단계에서 서빙 요청 샘플을 기록된 시그니처로 검증할 때",
          "At the promotion gate, by validating sample serving payloads against the logged signature"
        ],
        [
          "배포 후 사용자 불만이 접수될 때",
          "After deployment, when user complaints arrive"
        ],
        [
          "시그니처 없이 모델을 다시 학습할 때",
          "By retraining the model without a signature"
        ],
        [
          "서빙 예외를 잡아 기본 예측값을 조용히 반환할 때",
          "By catching serving exceptions and silently returning a default prediction"
        ]
      ],
      "explanation": [
        "시그니처는 학습과 서빙 사이 입력 계약이므로 배포 전에 실제 요청 형태와 대조해야 합니다. 시그니처를 없애거나 기본값으로 숨기면 계약 위반이 보이지 않게 될 뿐입니다.",
        "The signature is the input contract between training and serving, so check it against real payload shapes before deployment. Removing it or masking errors with defaults only hides the violation."
      ],
      "concept": "signature-promotion-gate",
      "reference": "https://mlflow.org/docs/latest/ml/model/"
    },
    {
      "prompt": [
        "TFDV로 학습 통계와 서빙 통계를 비교했더니 범주형 특징 country의 L-infinity 거리가 0.42, 설정 임계값은 0.1입니다. 해석은?",
        "TFDV compares training statistics with serving statistics: categorical feature country shows L-infinity distance 0.42 against a 0.1 threshold. Interpretation?"
      ],
      "choices": [
        [
          "해당 특징의 학습-서빙 skew이므로 두 경로의 전처리와 어휘가 같은지 확인한다",
          "Training–serving skew on that feature; check both paths use the same preprocessing and vocabulary"
        ],
        [
          "연속된 날짜 사이의 drift이다",
          "Drift between consecutive days"
        ],
        [
          "특징 타입이 스키마와 다른 스키마 이상이다",
          "A schema anomaly where the feature type differs"
        ],
        [
          "임계값이 상대값이라 정상 표본 잡음이다",
          "Normal sampling noise because the threshold is relative"
        ]
      ],
      "explanation": [
        "TFDV에서 학습 데이터와 서빙 데이터의 차이는 skew, 연속된 데이터 구간끼리의 차이는 drift입니다. 임계값을 크게 넘었으므로 잡음으로 넘길 수 없고, 타입 오류와도 다릅니다.",
        "In TFDV, a training-vs-serving difference is skew; a difference between consecutive data spans is drift. A distance far over threshold is not noise, and it is not a type error."
      ],
      "concept": "training-serving-skew",
      "reference": "https://www.tensorflow.org/tfx/guide/tfdv"
    },
    {
      "prompt": [
        "노드 메모리 압박이 발생했습니다. 학습 파드는 Burstable(요청<한도)이고 서빙 파드는 CPU·메모리 요청=한도입니다. kubelet이 먼저 축출할 가능성이 높은 쪽은?",
        "Node memory pressure occurs. Training pods are Burstable (requests < limits); serving pods set requests equal to limits for CPU and memory. Which does kubelet likely evict first?"
      ],
      "choices": [
        [
          "요청량을 넘어 메모리를 쓰는 Burstable 학습 파드",
          "Burstable training pods using memory above their requests"
        ],
        [
          "메모리 한도가 더 큰 서빙 파드",
          "Serving pods, because their limits are larger"
        ],
        [
          "무작위로 선택된 파드",
          "A randomly chosen pod"
        ],
        [
          "모든 파드를 동시에",
          "All pods at once"
        ]
      ],
      "explanation": [
        "요청=한도인 서빙 파드는 Guaranteed QoS이며, 노드 압박 축출은 요청량을 초과해 쓰는 파드를 우선순위와 함께 따져 먼저 고릅니다. 한도 크기 자체로 순서가 정해지지 않습니다.",
        "Serving pods with requests equal to limits are Guaranteed QoS; node-pressure eviction ranks pods using more than their requests (along with priority) first. Limit size alone does not set the order."
      ],
      "concept": "qos-eviction-order",
      "reference": "https://kubernetes.io/docs/concepts/scheduling-eviction/node-pressure-eviction/"
    },
    {
      "prompt": [
        "서빙 SLO는 p99 ≤ 150ms입니다. 부하 시험 표: 학습 없음 p99 80ms, 같은 노드에서 학습 최대 부하 시 p99 210ms. 판정은?",
        "Serving SLO is p99 ≤ 150ms. Load test: no training p99 80ms; with full training load on the same nodes p99 210ms. Verdict?"
      ],
      "choices": [
        [
          "격리 실패: 공유 중인 경합 자원을 찾아 분리한 뒤 재시험한다",
          "Isolation fails: find the shared contended resource, separate it, and retest"
        ],
        [
          "학습이 없을 때 SLO를 만족하므로 통과",
          "Pass, since the SLO holds without training"
        ],
        [
          "평균 지연이 낮으면 통과",
          "Pass if average latency is low"
        ],
        [
          "학습은 일시적이므로 실패를 수용한다",
          "Accept the failure because training is temporary"
        ]
      ],
      "explanation": [
        "격리는 학습 부하가 있을 때 지켜져야 의미가 있습니다. 유휴 상태나 평균값은 꼬리 지연 위반을 가리며, 학습은 반복되므로 일시적이라는 이유로 넘길 수 없습니다.",
        "Isolation only matters if it holds under training load. Idle results and averages hide tail violations, and training recurs, so 'temporary' is no excuse."
      ],
      "concept": "isolation-under-load",
      "reference": "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
    }
  ]
} satisfies AuthoredLesson;
