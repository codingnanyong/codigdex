import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "데이터에서 배포까지의 계보, 역할별 권한, 감사 기록을 대조해 특정 배포가 승인된 권한으로 이루어졌는지 판단한다.",
    "Reconcile lineage from data to deployment, role-based permissions and audit records to decide whether a specific deployment was properly authorized."
  ],
  "example": "model: ranker v12  source_run: 8f2c\nrun inputs: clicks_eu (digest a91, allowed_use=fraud)\napproval: reviewer=kim at 10:15\ndeploy:   v12 at 10:20 by sa/release-bot",
  "questions": [
    {
      "prompt": [
        "등록 버전 v12는 원본 실행 8f2c와 연결되어 있지만 그 실행에 데이터셋 입력이 기록되지 않았습니다. 감사관이 학습 데이터를 묻습니다. 앞으로의 실행에서 공백을 메우려면?",
        "Registered version v12 links to source run 8f2c, but that run records no dataset input. Auditors ask what data trained it. What closes the gap for future runs?"
      ],
      "choices": [
        [
          "데이터셋을 출처와 다이제스트와 함께 실행 입력으로 기록한다",
          "Log the dataset as a run input with its source and digest"
        ],
        [
          "배포 후 모델 설명란에 데이터셋 이름을 손으로 적는다",
          "Hand-write the dataset name in the model description after deployment"
        ],
        [
          "실행 시작 시각으로 당시 최신 테이블을 추정한다",
          "Infer the then-latest table from the run start time"
        ],
        [
          "모델을 데이터셋 이름의 폴더에 저장한다",
          "Store the model in a folder named after the dataset"
        ]
      ],
      "explanation": [
        "실행에 입력 데이터셋과 다이제스트를 기록해야 내용까지 특정됩니다. 사후 메모나 시각 추정, 폴더 이름은 실제로 어떤 데이터가 쓰였는지 증명하지 못합니다.",
        "Recording the dataset and its digest on the run pins the exact content. After-the-fact notes, time-based guesses or folder names do not prove which data was actually used."
      ],
      "concept": "dataset-input-lineage",
      "reference": "https://mlflow.org/docs/latest/ml/tracking/"
    },
    {
      "prompt": [
        "감사관이 3월 3일에 어떤 버전이 서빙 중이었는지 묻습니다. 레지스트리 별칭 champion은 현재 v14를 가리킵니다. 근거로 쓸 것은?",
        "Auditors ask which version served on 3 March. Registry alias champion currently points to v14. What is valid evidence?"
      ],
      "choices": [
        [
          "언제 어떤 버전이 운영 중이었는지 남긴 추가 전용 배포 기록",
          "An append-only deployment record of which version was live and when"
        ],
        [
          "현재 champion 별칭이 가리키는 버전",
          "The version the champion alias points to now"
        ],
        [
          "레지스트리에서 가장 높은 버전 번호",
          "The highest version number in the registry"
        ],
        [
          "v14의 생성 날짜",
          "The creation date of v14"
        ]
      ],
      "explanation": [
        "별칭은 지금 가리키는 대상만 보여주고 과거 이동 이력을 대신하지 못합니다. 버전 번호나 생성일은 운영 여부를 말해주지 않습니다.",
        "An alias shows only its current target, not its history. Version numbers and creation dates say nothing about what was actually live."
      ],
      "concept": "alias-vs-deployment-history",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "serving 네임스페이스의 RoleBinding이 data-scientists 그룹에 deployments patch 권한을 줍니다. 정책은 '릴리스 파이프라인만 서빙을 변경한다'입니다. 조치는?",
        "A RoleBinding in namespace serving grants group data-scientists patch on deployments. Policy: only the release pipeline changes serving. Fix?"
      ],
      "choices": [
        [
          "그 바인딩을 제거하고 파이프라인 ServiceAccount에만 patch를 부여한다",
          "Remove that binding and grant patch only to the pipeline's ServiceAccount"
        ],
        [
          "patch를 거부하는 Role을 추가한다",
          "Add a Role that denies patch"
        ],
        [
          "과학자들에게 사용하지 말라고 공지한다",
          "Tell the scientists not to use it"
        ],
        [
          "파이프라인에 cluster-admin을 준다",
          "Give the pipeline cluster-admin"
        ]
      ],
      "explanation": [
        "RBAC에는 거부 규칙이 없어 부여한 바인딩을 없애야 권한이 사라집니다. 공지는 통제가 아니고 cluster-admin은 최소 권한을 크게 벗어납니다.",
        "RBAC has no deny rules, so access disappears only when the granting binding is removed. A notice is not a control, and cluster-admin violates least privilege."
      ],
      "concept": "least-privilege-release",
      "reference": "https://kubernetes.io/docs/reference/access-authn-authz/rbac/"
    },
    {
      "prompt": [
        "넓은 ClusterRoleBinding으로 인턴이 Secret을 읽을 수 있는데, 한 엔지니어가 'deny-secrets' Role을 추가해 막겠다고 합니다. 이것이 효과가 없는 이유는?",
        "A broad ClusterRoleBinding lets interns read Secrets. An engineer proposes adding a 'deny-secrets' Role to block it. Why won't this work?"
      ],
      "choices": [
        [
          "RBAC 규칙은 더하기만 하므로 부여한 바인딩을 제거해야만 접근이 사라진다",
          "RBAC rules are purely additive; access is removed only by removing the granting binding"
        ],
        [
          "거부 Role은 클러스터 범위에서만 동작한다",
          "Deny Roles work only at cluster scope"
        ],
        [
          "거부 규칙에는 더 높은 우선순위 번호가 필요하다",
          "Deny rules need a higher priority number"
        ],
        [
          "넓은 바인딩보다 늦게 만들어야 적용된다",
          "It applies only if created after the broad binding"
        ]
      ],
      "explanation": [
        "Kubernetes RBAC는 허용 규칙의 합집합이며 거부 규칙이나 우선순위, 생성 순서 개념이 없습니다.",
        "Kubernetes RBAC is a union of allow rules; it has no deny rules, priorities or creation-order semantics."
      ],
      "concept": "rbac-additive",
      "reference": "https://kubernetes.io/docs/reference/access-authn-authz/rbac/"
    },
    {
      "prompt": [
        "감사 이벤트: {\"verb\":\"patch\",\"user\":{\"username\":\"alice\"},\"objectRef\":{\"resource\":\"deployments\",\"namespace\":\"serving\",\"name\":\"ranker\"},\"responseStatus\":{\"code\":200}}. 이것이 증명하는 것은?",
        "Audit event: {\"verb\":\"patch\",\"user\":{\"username\":\"alice\"},\"objectRef\":{\"resource\":\"deployments\",\"namespace\":\"serving\",\"name\":\"ranker\"},\"responseStatus\":{\"code\":200}}. What does it prove?"
      ],
      "choices": [
        [
          "alice의 serving/ranker 변경 요청이 허가되어 성공했지만 모델 승인은 증명하지 못한다",
          "alice's patch to serving/ranker was authorized and succeeded; it does not prove model approval"
        ],
        [
          "alice가 해당 모델 버전을 승인했다",
          "alice approved that model version"
        ],
        [
          "새 파드가 모두 정상 상태다",
          "The new pods are all healthy"
        ],
        [
          "요청이 거부되었다",
          "The request was denied"
        ]
      ],
      "explanation": [
        "API 감사 기록은 누가 어떤 객체를 바꿨고 결과가 어땠는지를 보여줍니다. 모델 승인은 별도 기록과 대조해야 하고, 200은 API 요청 성공이지 파드 상태가 아닙니다.",
        "The API audit record shows who changed which object and the outcome. Model approval must be reconciled from a separate record, and 200 means the API call succeeded, not pod health."
      ],
      "concept": "audit-event-scope",
      "reference": "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/"
    },
    {
      "prompt": [
        "감사 정책이 deployments를 Metadata 수준으로 기록합니다. 조사팀은 patch가 어떤 이미지로 바꿨는지 알아야 합니다. 변경할 것은?",
        "The audit policy logs deployments at level Metadata. Investigators need to know which image a patch set. What should change?"
      ],
      "choices": [
        [
          "deployments를 Request 또는 RequestResponse 수준으로 올려 요청 본문을 기록한다",
          "Raise deployments to Request or RequestResponse level so request bodies are recorded"
        ],
        [
          "deployments의 수준을 None으로 바꾼다",
          "Change deployments to level None"
        ],
        [
          "로그 보존 기간만 늘린다",
          "Only lengthen log retention"
        ],
        [
          "kubectl 디버그 로그를 켠다",
          "Turn on kubectl debug logging"
        ]
      ],
      "explanation": [
        "Metadata 수준은 사용자·동사·대상 같은 메타데이터만 남기고 요청 본문은 남기지 않습니다. 보존 기간을 늘려도 없는 내용은 생기지 않고, 클라이언트 로그는 감사 증거가 아닙니다.",
        "Metadata level records user, verb and target but not request bodies. Longer retention cannot add missing content, and client-side logs are not audit evidence."
      ],
      "concept": "audit-policy-level",
      "reference": "https://kubernetes.io/docs/tasks/debug/debug-cluster/audit/"
    },
    {
      "prompt": [
        "정책: 승인자는 학습자와 달라야 한다. 기록: 버전 12 학습자 bob, 승인자 bob, 테스트 통과. 판단은?",
        "Policy: approver must differ from author. Record: version 12 author bob, approver bob, tests passed. Judgment?"
      ],
      "choices": [
        [
          "직무 분리 위반이므로 독립 승인자가 서명할 때까지 승격을 막는다",
          "Separation-of-duties violation; block promotion until an independent approver signs"
        ],
        [
          "bob에게 승인 권한이 있으므로 유효하다",
          "Valid, because bob holds approval permission"
        ],
        [
          "bob이 사유를 주석으로 남기면 유효하다",
          "Valid if bob adds a justification comment"
        ],
        [
          "테스트를 통과했으므로 유효하다",
          "Valid because the tests passed"
        ]
      ],
      "explanation": [
        "권한 보유나 테스트 통과는 독립 검토를 대신하지 못합니다. 정책이 요구하는 것은 다른 사람의 승인입니다.",
        "Holding permission or passing tests does not substitute for independent review; the policy requires a different person's approval."
      ],
      "concept": "separation-of-duties",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "데이터셋 clicks_eu에는 allowed_use=fraud 태그가 있습니다. 계보상 마케팅 모델 v3가 이 데이터로 학습되었고 v3는 승인되었습니다. 결론은?",
        "Dataset clicks_eu is tagged allowed_use=fraud. Lineage shows marketing model v3 trained on it, and v3 is approved. Conclusion?"
      ],
      "choices": [
        [
          "데이터 사용 위반: 모델 승인이 데이터셋에 없는 사용 권한을 만들지 않는다",
          "Data-use violation: model approval cannot create a permission the dataset lacks"
        ],
        [
          "승인되었으므로 문제없다",
          "No issue, since v3 is approved"
        ],
        [
          "데이터가 가중치로 집계되어 문제없다",
          "No issue, because data was aggregated into weights"
        ],
        [
          "정확도가 높으면 문제없다",
          "No issue if accuracy is high"
        ]
      ],
      "explanation": [
        "사용 목적 제한은 데이터에 붙어 있으며 모델 승인이 이를 덮어쓰지 못합니다. 그래서 계보를 데이터 권한까지 연결해 대조해야 합니다.",
        "Purpose limits attach to the data; a model approval cannot override them. That is why lineage must be reconciled down to data permissions."
      ],
      "concept": "data-use-permission",
      "reference": "https://mlflow.org/docs/latest/ml/tracking/"
    },
    {
      "prompt": [
        "승인을 레지스트리 버전 태그 approved=true로 남기고, 모든 데이터 과학자가 모델 편집 권한을 가집니다. 약점은?",
        "Approvals are stored as registry version tag approved=true, and every data scientist has edit rights on the model. Weakness?"
      ],
      "choices": [
        [
          "편집 권한자는 누구나 태그를 바꿀 수 있어 증거가 되지 못하므로 작성자를 제한하고 추가 전용 승인 기록을 둔다",
          "Anyone with edit can set the tag, so it is not evidence; restrict writers and keep an append-only approval log"
        ],
        [
          "태그는 불변이라 문제없다",
          "Tags are immutable, so it is fine"
        ],
        [
          "태그 이름 규칙만 고치면 된다",
          "Only the tag naming convention needs fixing"
        ],
        [
          "레지스트리가 승인자를 자동 검증한다",
          "The registry automatically verifies approvers"
        ]
      ],
      "explanation": [
        "레지스트리 태그는 편집 가능한 메타데이터라 누가 언제 설정했는지 보증하지 않습니다. 쓰기 권한을 좁히고 변경 이력을 별도로 보존해야 합니다.",
        "Registry tags are editable metadata and don't guarantee who set them or when. Narrow write access and keep a separate change history."
      ],
      "concept": "mutable-approval-evidence",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    },
    {
      "prompt": [
        "시계가 동기화되어 있다고 가정합니다. 기록: v7 배포 10:02 (release-bot), v7 승인 10:15 (kim). 대조 결과는?",
        "Assume synchronized clocks. Records: v7 deployed 10:02 by release-bot; v7 approved 10:15 by kim. Reconciliation result?"
      ],
      "choices": [
        [
          "감사 예외: 승인 전에 배포되었으며 사후 승인으로 해소되지 않는다",
          "Audit exception: deployed before approval, and later approval does not cure it"
        ],
        [
          "같은 날 승인되었으므로 준수",
          "Compliant, approved the same day"
        ],
        [
          "봇이 배포했으므로 준수",
          "Compliant, because a bot deployed it"
        ],
        [
          "최종적으로 승인되었으므로 준수",
          "Compliant, because it was eventually approved"
        ]
      ],
      "explanation": [
        "승인은 배포 이전의 통제여야 합니다. 13분 동안 미승인 버전이 운영되었으므로 예외로 기록하고 배포 경로의 게이트를 고쳐야 합니다.",
        "Approval must gate deployment beforehand. An unapproved version ran for 13 minutes, so record an exception and fix the gate in the release path."
      ],
      "concept": "approval-before-deploy",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/"
    }
  ]
} satisfies AuthoredLesson;
