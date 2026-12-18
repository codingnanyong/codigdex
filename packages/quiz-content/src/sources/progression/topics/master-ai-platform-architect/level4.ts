import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "실제 병목 자원을 근거로 확장을 설계하고, 테넌트 한도·역압·공정 대기열로 시끄러운 이웃을 통제한 뒤 부하 시험 결과로 판정한다.",
    "Scale on the real bottleneck, contain noisy neighbors with tenant limits, backpressure and fair queuing, and judge the design from load-test evidence."
  ],
  "example": "hpa metric: cpu 20% (target 70%)\ngpu util: 100%   queue depth: 4,800 ↑\nevent: 0/6 nodes are available: Insufficient nvidia.com/gpu\ntenant B p99: 80ms → 900ms during tenant A burst",
  "questions": [
    {
      "prompt": [
        "GPU 추론 서비스의 HPA가 CPU 70%를 목표로 합니다. CPU 20%, GPU 사용률 100%, 대기열은 계속 증가합니다. 문제는?",
        "An HPA for a GPU inference service targets 70% CPU. CPU is 20%, GPU utilization 100%, queue depth rising. What's wrong?"
      ],
      "choices": [
        [
          "병목이 아닌 CPU로 확장하므로 대기열 길이 등 병목을 반영한 사용자 지표로 확장한다",
          "It scales on CPU, not the bottleneck; scale on a custom metric such as queue depth"
        ],
        [
          "CPU 목표를 90%로 올린다",
          "Raise the CPU target to 90%"
        ],
        [
          "HPA 최소 복제본을 0으로 둔다",
          "Set HPA minReplicas to 0"
        ],
        [
          "대기열이 차면 자동으로 해소된다",
          "The queue will drain by itself"
        ]
      ],
      "explanation": [
        "HPA는 지정한 지표만 봅니다. CPU가 낮으니 목표를 올려도 확장되지 않으며, 병목을 반영하는 지표를 써야 합니다.",
        "The HPA reacts only to its configured metric. With CPU low, raising the target never triggers scaling; use a metric that reflects the bottleneck."
      ],
      "concept": "scale-on-bottleneck",
      "reference": "https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/"
    },
    {
      "prompt": [
        "추론 파드 두 개를 GPU 하나에 넣으려고 매니페스트에 nvidia.com/gpu: 0.5를 지정했습니다. 표준 장치 플러그인 모델에서 결과는?",
        "To pack two inference pods per GPU, a manifest sets nvidia.com/gpu: 0.5. Under the standard device-plugin model, what happens?"
      ],
      "choices": [
        [
          "GPU 같은 확장 자원은 정수여야 하고 과할당할 수 없어 거부된다",
          "Rejected: extended resources like GPUs must be whole integers and cannot be overcommitted"
        ],
        [
          "두 파드가 GPU 하나를 반씩 나눠 쓴다",
          "Two pods share one GPU half each"
        ],
        [
          "0.5가 1로 올림되어 스케줄된다",
          "0.5 is rounded up to 1 and scheduled"
        ],
        [
          "CPU 요청으로 자동 변환된다",
          "It is converted to a CPU request automatically"
        ]
      ],
      "explanation": [
        "Kubernetes의 GPU 할당은 정수 단위이며 기본적으로 컨테이너 간 공유나 과할당이 없습니다. 공유가 필요하면 별도 공유 메커니즘을 명시적으로 도입해야 합니다.",
        "Kubernetes GPU allocation is in whole units with no default sharing or overcommit. Sharing requires an explicitly introduced sharing mechanism."
      ],
      "concept": "gpu-integer-allocation",
      "reference": "https://kubernetes.io/docs/tasks/manage-gpus/scheduling-gpus/"
    },
    {
      "prompt": [
        "복제본을 6개에서 12개로 늘렸지만 새 파드가 전부 Pending이고 이벤트는 '0/6 nodes are available: Insufficient nvidia.com/gpu'입니다. 해석은?",
        "Replicas went from 6 to 12, but all new pods are Pending with event '0/6 nodes are available: Insufficient nvidia.com/gpu'. Interpretation?"
      ],
      "choices": [
        [
          "노드의 GPU 용량이 병목이라 복제본을 늘려도 소용없고 노드 용량이나 파드당 사용량을 바꿔야 한다",
          "Node GPU capacity is the bottleneck; more replicas can't help—change node capacity or per-pod usage"
        ],
        [
          "스케줄러 버그이므로 재시작한다",
          "A scheduler bug; restart it"
        ],
        [
          "복제본을 더 늘리면 일부가 배치된다",
          "Adding more replicas will place some"
        ],
        [
          "CPU 요청을 늘리면 해결된다",
          "Raising CPU requests fixes it"
        ]
      ],
      "explanation": [
        "이벤트는 남은 GPU가 없다는 뜻입니다. 복제본 증가는 요구량만 늘리며, 용량을 늘리거나 모델 크기·배치를 줄여야 합니다.",
        "The event says no GPUs remain. More replicas only add demand; increase capacity or reduce per-pod GPU need."
      ],
      "concept": "capacity-bound-scaling",
      "reference": "https://kubernetes.io/docs/tasks/manage-gpus/scheduling-gpus/"
    },
    {
      "prompt": [
        "테넌트 네임스페이스 할당량은 총 메모리 256Gi입니다. 한 테넌트가 256Gi를 요청하는 파드 하나로 전부 써버려 자기 서빙이 막혔습니다. 파드당 상한을 두려면?",
        "A tenant namespace quota allows 256Gi memory total. One pod requesting all 256Gi blocks that tenant's own serving. How do you cap per-pod size?"
      ],
      "choices": [
        [
          "LimitRange의 max로 컨테이너·파드당 상한을 둔다",
          "Set a per-container/pod max with a LimitRange"
        ],
        [
          "ResourceQuota를 512Gi로 늘린다",
          "Raise the ResourceQuota to 512Gi"
        ],
        [
          "파드 수 할당량만 추가한다",
          "Add only a pod-count quota"
        ],
        [
          "HPA 최대 복제본을 1로 둔다",
          "Set HPA maxReplicas to 1"
        ]
      ],
      "explanation": [
        "ResourceQuota는 네임스페이스 총합만 제한하고 개별 파드 크기는 막지 않습니다. 파드 수 제한도 크기 문제를 해결하지 못합니다.",
        "ResourceQuota bounds the namespace total, not individual pod size. A pod-count limit doesn't address size either."
      ],
      "concept": "per-pod-limitrange",
      "reference": "https://kubernetes.io/docs/concepts/policy/limit-range/"
    },
    {
      "prompt": [
        "추론 서버의 내부 대기열이 무제한이라 급증 시 지연이 30초까지 늘고 결국 메모리 부족으로 죽습니다. 역압 설계는?",
        "An inference server's internal queue is unbounded; during bursts latency reaches 30s and it finally runs out of memory. Backpressure design?"
      ],
      "choices": [
        [
          "대기열에 상한을 두고 넘치면 429와 Retry-After로 거절해 클라이언트가 물러나게 한다",
          "Bound the queue and reject overflow with 429 plus Retry-After so clients back off"
        ],
        [
          "대기열 메모리를 두 배로 늘린다",
          "Double the queue's memory"
        ],
        [
          "타임아웃을 없애 모든 요청을 처리한다",
          "Remove timeouts so every request completes"
        ],
        [
          "요청을 디스크 대기열로 무한히 넘긴다",
          "Spill requests to an unbounded disk queue"
        ]
      ],
      "explanation": [
        "처리량보다 빨리 들어오는 요청을 무한히 쌓으면 지연과 메모리만 늘어납니다. 상한과 명시적 거절이 과부하를 호출자에게 알리는 역압입니다.",
        "Queuing faster than you can serve only grows latency and memory. A bound plus explicit rejection is backpressure that signals overload to callers."
      ],
      "concept": "bounded-queue-backpressure",
      "reference": "https://www.rfc-editor.org/rfc/rfc6585#section-4"
    },
    {
      "prompt": [
        "모든 테넌트가 하나의 FIFO 대기열을 공유합니다. 테넌트 A의 대량 배치 요청이 앞에 쌓여 B의 실시간 요청이 굶습니다. 어떤 제어가 맞나?",
        "All tenants share one FIFO queue. Tenant A's bulk batch requests pile up in front and starve B's real-time requests. Which control fits?"
      ],
      "choices": [
        [
          "테넌트별 대기열과 동시 처리 한도를 두고 공정하게 번갈아 처리한다",
          "Per-tenant queues with concurrency limits, served fairly in turn"
        ],
        [
          "FIFO 대기열을 더 길게 만든다",
          "Make the FIFO queue longer"
        ],
        [
          "복제본을 늘리면 순서 문제가 사라진다",
          "Adding replicas removes the ordering problem"
        ],
        [
          "B에게 요청을 일찍 보내라고 안내한다",
          "Ask B to send requests earlier"
        ]
      ],
      "explanation": [
        "단일 FIFO는 먼저 쌓인 테넌트가 모두를 막습니다. Kubernetes API 서버의 Priority and Fairness도 흐름별 공정 대기열로 같은 문제를 해결합니다.",
        "A single FIFO lets whoever queues first block everyone. Kubernetes' own API Priority and Fairness uses per-flow fair queuing for the same reason."
      ],
      "concept": "fair-queuing",
      "reference": "https://kubernetes.io/docs/concepts/cluster-administration/flow-control/"
    },
    {
      "prompt": [
        "시끄러운 이웃 시험: 테넌트 A가 할당량 안에서 10배 급증하자 테넌트 B의 p99가 80ms에서 900ms로 올랐습니다(목표 150ms). 판정은?",
        "Noisy-neighbor test: tenant A bursts 10x while staying within quota; tenant B p99 goes 80ms → 900ms (target 150ms). Verdict?"
      ],
      "choices": [
        [
          "불합격: 총량 할당량이 공유 병목을 격리하지 못하므로 공유 경로에 테넌트별 동시성 한도를 추가한다",
          "Fail: aggregate quota doesn't isolate the shared bottleneck; add per-tenant concurrency limits on that path"
        ],
        [
          "A가 할당량을 지켰으니 합격",
          "Pass, since A stayed within quota"
        ],
        [
          "B의 평균 지연이 괜찮으면 합격",
          "Pass if B's mean latency is fine"
        ],
        [
          "급증은 드물어 무시한다",
          "Ignore it because bursts are rare"
        ]
      ],
      "explanation": [
        "할당량 준수와 이웃 보호는 별개입니다. 시험 목적은 급증 조건에서 다른 테넌트의 목표가 지켜지는지 확인하는 것입니다.",
        "Staying within quota is not the same as protecting neighbors. The test exists to show other tenants keep their targets under bursts."
      ],
      "concept": "noisy-neighbor-verdict",
      "reference": "https://kubernetes.io/docs/concepts/policy/resource-quotas/"
    },
    {
      "prompt": [
        "HPA가 몇 분마다 복제본을 늘렸다 줄이기를 반복하고, 줄일 때마다 모델 재로딩으로 지연이 튑니다. 조정할 설정은?",
        "The HPA scales up and down every few minutes, and each scale-down causes latency spikes from model reloading. Which setting should change?"
      ],
      "choices": [
        [
          "behavior.scaleDown의 stabilizationWindowSeconds를 늘린다",
          "Increase behavior.scaleDown stabilizationWindowSeconds"
        ],
        [
          "maxReplicas를 줄인다",
          "Lower maxReplicas"
        ],
        [
          "지표 목표를 매번 수동으로 바꾼다",
          "Manually change the metric target each time"
        ],
        [
          "HPA를 지우고 복제본을 1로 둔다",
          "Delete the HPA and run 1 replica"
        ]
      ],
      "explanation": [
        "축소 안정화 창은 최근 기간 권고치 중 가장 높은 값을 따라 성급한 축소를 막습니다. 최대 복제본을 줄이면 급증 대응 능력만 떨어집니다.",
        "The scale-down stabilization window uses the highest recent recommendation, preventing hasty scale-down. Lowering maxReplicas only weakens burst handling."
      ],
      "concept": "hpa-stabilization",
      "reference": "https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/"
    },
    {
      "prompt": [
        "새 복제본은 객체 저장소에서 20GB 모델을 받느라 준비까지 90초가 걸립니다. 30초짜리 급증에는 확장이 늦습니다. 설계 판단은?",
        "New replicas need 90s to become ready because they download a 20GB model from object storage. Scaling is too slow for 30s bursts. Design judgment?"
      ],
      "choices": [
        [
          "확장 지연에 모델 적재 시간이 포함되므로 최소 복제본 여유나 사전 적재로 급증을 흡수한다",
          "Scale-out latency includes model load; absorb bursts with min-replica headroom or pre-loading"
        ],
        [
          "HPA 동기화 주기만 줄이면 해결된다",
          "Just shorten the HPA sync period"
        ],
        [
          "준비 검사를 없애 즉시 트래픽을 받는다",
          "Remove readiness checks so pods take traffic immediately"
        ],
        [
          "복제본 목표를 두 배로 늘린다",
          "Double the replica target"
        ]
      ],
      "explanation": [
        "결정을 빨리 내려도 적재 90초는 그대로입니다. 준비 검사를 없애면 모델이 없는 파드가 요청을 받아 실패합니다.",
        "Faster decisions don't remove the 90s load. Removing readiness sends traffic to pods without a loaded model."
      ],
      "concept": "scale-out-latency",
      "reference": "https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/"
    },
    {
      "prompt": [
        "선점을 피하려고 모든 테넌트가 자기 배치 작업을 최고 PriorityClass로 표시합니다. 이를 통제하는 방법은?",
        "To avoid preemption, every tenant marks batch jobs with the highest PriorityClass. How can this be controlled?"
      ],
      "choices": [
        [
          "scopeSelector로 PriorityClass별 할당량을 두어 테넌트의 고우선순위 사용량을 제한한다",
          "Use a ResourceQuota with scopeSelector per PriorityClass to cap each tenant's high-priority usage"
        ],
        [
          "PriorityClass를 모두 삭제한다",
          "Delete all PriorityClasses"
        ],
        [
          "스케줄러 선점을 끈다",
          "Disable scheduler preemption"
        ],
        [
          "배치 작업은 우선순위를 쓰지 말라고 공지한다",
          "Announce that batch jobs must not use priority"
        ]
      ],
      "explanation": [
        "ResourceQuota는 PriorityClass 범위로 소비를 제한할 수 있어 우선순위 남용을 막습니다. 공지는 통제가 아니고 선점을 끄면 서빙 보호도 사라집니다.",
        "ResourceQuota can be scoped to a PriorityClass, limiting abuse. A notice is not a control, and disabling preemption also removes serving protection."
      ],
      "concept": "quota-per-priorityclass",
      "reference": "https://kubernetes.io/docs/concepts/policy/resource-quotas/"
    }
  ]
} satisfies AuthoredLesson;
