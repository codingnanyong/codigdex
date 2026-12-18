import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "ConfigMap·Secret의 갱신·노출·권한을 검증합니다.",
    "Verify ConfigMap and Secret updates, exposure and access."
  ],
  "example": "ConfigMap: non-secret config; Secret: sensitive config with access controls",
  "questions": [
    {
      "prompt": [
        "Secret의 base64 값을 읽을 수 있다. 보안 검증 판단은?",
        "A Secret's base64 value can be decoded. What is the security assessment?"
      ],
      "choices": [
        [
          "base64는 암호화가 아니므로 별도 보호가 필요하다",
          "Base64 is not encryption; separate protection is required"
        ],
        [
          "base64만으로 기밀성이 보장된다",
          "Base64 alone guarantees confidentiality"
        ],
        [
          "디코딩은 관리자만 가능하다",
          "Only admins can decode it"
        ],
        [
          "Secret에는 평문을 저장할 수 없다",
          "Secrets cannot contain plaintext values"
        ]
      ],
      "explanation": [
        "인코딩과 암호화는 서로 다른 기능입니다.",
        "Encoding and encryption serve different purposes."
      ],
      "concept": "secret-base64",
      "reference": "https://kubernetes.io/docs/concepts/configuration/secret/"
    },
    {
      "prompt": [
        "ConfigMap을 환경 변수로 주입하고 내용을 수정했다. 기존 Pod 검증은?",
        "A ConfigMap used as environment variables changes. What should be verified for existing Pods?"
      ],
      "choices": [
        [
          "재생성 없이는 기존 환경 값이 바뀌지 않는다",
          "Existing environment values do not update without recreation"
        ],
        [
          "모든 프로세스 값이 즉시 바뀐다",
          "All process values change immediately"
        ],
        [
          "컨테이너 이미지가 다시 빌드된다",
          "The container image is rebuilt"
        ],
        [
          "Service가 환경을 덮어쓴다",
          "The Service overwrites the environment"
        ]
      ],
      "explanation": [
        "환경 변수는 프로세스 시작 때 설정됩니다.",
        "Environment variables are set at process startup."
      ],
      "concept": "config-env-refresh",
      "reference": "https://kubernetes.io/docs/concepts/configuration/secret/"
    },
    {
      "prompt": [
        "Secret을 일반 볼륨으로 마운트했다. 갱신 검증에 필요한 것은?",
        "A Secret is mounted as a normal volume. What must update verification include?"
      ],
      "choices": [
        [
          "반영 지연과 앱의 파일 재읽기 여부",
          "Propagation delay and whether the app rereads files"
        ],
        [
          "즉시 무조건 재시작된다는 가정",
          "Assuming an immediate automatic restart"
        ],
        [
          "이미지 태그만 비교",
          "Compare only image tags"
        ],
        [
          "로그 크기만 확인",
          "Check only log size"
        ]
      ],
      "explanation": [
        "파일 반영과 애플리케이션 재로딩은 별개입니다.",
        "File propagation and application reload are separate concerns."
      ],
      "concept": "secret-file-reload",
      "reference": "https://kubernetes.io/docs/concepts/configuration/secret/"
    },
    {
      "prompt": [
        "Secret을 subPath로 마운트했다. 자동 갱신을 기대해도 되는가?",
        "A Secret is mounted with subPath. Can automatic updates be assumed?"
      ],
      "choices": [
        [
          "아니다. subPath 마운트는 자동 갱신을 받지 않는다",
          "No; subPath mounts do not receive automatic updates"
        ],
        [
          "그렇다. 항상 즉시 갱신된다",
          "Yes; they always update immediately"
        ],
        [
          "그렇다. 매 요청마다 다시 읽는다",
          "Yes; they are remounted on each request"
        ],
        [
          "그렇다. 이미지 레이어가 갱신된다",
          "Yes; image layers update"
        ]
      ],
      "explanation": [
        "이 마운트 방식의 갱신 제한을 따로 확인해야 합니다.",
        "This mount mode has a specific update limitation."
      ],
      "concept": "secret-subpath",
      "reference": "https://kubernetes.io/docs/concepts/configuration/secret/"
    },
    {
      "prompt": [
        "앱에는 Secret 한 개 읽기만 필요하다. RBAC 검증은?",
        "An app needs read access to one Secret. What RBAC check is appropriate?"
      ],
      "choices": [
        [
          "필요한 접근 허용과 다른 Secret 접근 거부",
          "Allow required access and deny access to other Secrets"
        ],
        [
          "모든 Namespace 관리자 허용",
          "Grant admin in every namespace"
        ],
        [
          "리소스 종류와 무관하게 write 허용",
          "Allow write to every resource type"
        ],
        [
          "Service 포트만 검사",
          "Check only the Service port"
        ]
      ],
      "explanation": [
        "최소 권한은 허용과 거부 양쪽으로 검증합니다.",
        "Verify least privilege through both allowed and denied operations."
      ],
      "concept": "secret-rbac",
      "reference": "https://kubernetes.io/docs/concepts/configuration/secret/"
    },
    {
      "prompt": [
        "필수 Secret 키가 빠졌다. 배포 전 검사할 것은?",
        "A required Secret key is missing. What should be checked before rollout?"
      ],
      "choices": [
        [
          "키 존재와 참조 이름의 일치",
          "Key existence and matching references"
        ],
        [
          "인코딩 문자열 길이만",
          "Only encoded string length"
        ],
        [
          "Pod 이름 정렬",
          "Pod-name sorting"
        ],
        [
          "CPU 사용률",
          "CPU utilization"
        ]
      ],
      "explanation": [
        "올바른 키 참조가 있어야 설정 주입이 가능합니다.",
        "Configuration injection requires valid key references."
      ],
      "concept": "secret-missing-key",
      "reference": "https://kubernetes.io/docs/concepts/configuration/secret/"
    },
    {
      "prompt": [
        "민감한 토큰을 ConfigMap에 넣었다. 검증상 필요한 수정은?",
        "A sensitive token is stored in a ConfigMap. What correction is needed?"
      ],
      "choices": [
        [
          "Secret 등으로 옮기고 접근·로그 노출 검증",
          "Move it to a Secret or equivalent and verify access and log exposure"
        ],
        [
          "이름에 secret만 추가",
          "Only add secret to its name"
        ],
        [
          "값을 대문자로 바꾸기",
          "Uppercase the value"
        ],
        [
          "Service 유형 변경",
          "Change the Service type"
        ]
      ],
      "explanation": [
        "객체 이름 변경만으로 민감 정보 보호가 생기지 않습니다.",
        "Renaming an object does not create secret protection."
      ],
      "concept": "config-sensitive",
      "reference": "https://kubernetes.io/docs/concepts/configuration/secret/"
    },
    {
      "prompt": [
        "암호화된 etcd 저장을 켰다. 이것만으로 방지되지 않는 것은?",
        "Encryption at rest is enabled for etcd. What does this alone not prevent?"
      ],
      "choices": [
        [
          "권한 있는 API 사용자의 Secret 조회",
          "An authorized API user's Secret reads"
        ],
        [
          "원시 저장 장치에서 평문 읽기",
          "Reading plaintext directly from raw storage"
        ],
        [
          "저장 파일의 평문 노출",
          "Plaintext exposure in stored files"
        ],
        [
          "저장 데이터의 비암호화 상태",
          "Data remaining unencrypted at rest"
        ]
      ],
      "explanation": [
        "저장 암호화는 API 인가를 대체하지 않습니다.",
        "Encryption at rest does not replace API authorization."
      ],
      "concept": "secret-at-rest-boundary",
      "reference": "https://kubernetes.io/docs/concepts/configuration/secret/"
    },
    {
      "prompt": [
        "토큰 회전 중 구토큰을 즉시 폐기하면 앱이 실패한다. 검증할 전환은?",
        "Immediate revocation during token rotation breaks the app. What transition should be verified?"
      ],
      "choices": [
        [
          "새 값 반영·앱 재로딩 후 구토큰 폐기",
          "Propagate the new value, reload apps, then revoke the old token"
        ],
        [
          "먼저 모든 Secret 삭제",
          "Delete every Secret first"
        ],
        [
          "태그 이름 변경만",
          "Only rename tags"
        ],
        [
          "실패를 무시하고 계속",
          "Ignore failures and continue"
        ]
      ],
      "explanation": [
        "회전 순서는 실제 소비자의 사용 전환과 맞아야 합니다.",
        "Rotation ordering must match actual consumer cutover."
      ],
      "concept": "secret-rotation-order",
      "reference": "https://kubernetes.io/docs/concepts/configuration/secret/"
    },
    {
      "prompt": [
        "immutable ConfigMap의 값을 수정하려 한다. 안전한 변경 검증은?",
        "An immutable ConfigMap must change. Which update should be verified?"
      ],
      "choices": [
        [
          "새 객체 생성·Pod 참조 전환·롤아웃 확인",
          "Create a new object, switch Pod references and verify rollout"
        ],
        [
          "기존 값을 강제로 덮어쓰기",
          "Force an in-place overwrite"
        ],
        [
          "Service만 재시작",
          "Restart only the Service"
        ],
        [
          "네트워크 정책 삭제",
          "Delete NetworkPolicies"
        ]
      ],
      "explanation": [
        "불변 객체는 새 버전 객체로 교체해야 합니다.",
        "Immutable objects need replacement with a new version."
      ],
      "concept": "config-immutable",
      "reference": "https://kubernetes.io/docs/concepts/configuration/secret/"
    }
  ]
} satisfies AuthoredLesson;
