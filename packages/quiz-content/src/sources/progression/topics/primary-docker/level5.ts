import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "레지스트리 배포에서 재현성·권한·복구를 함께 설계합니다.",
    "Combine reproducibility, access and recovery in registry delivery."
  ],
  "example": "build -> scan -> push -> record digest -> deploy that digest",
  "questions": [
    {
      "prompt": [
        "승인 이미지와 운영 이미지를 같게 하고 태그 재푸시도 허용한다. 배포 방식은?",
        "Tags may be repushed, but production must run exactly the approved image. Which approach fits?"
      ],
      "choices": [
        [
          "승인 다이제스트 기록·배포·실행값 대조",
          "Record and deploy the approved digest, then compare the running digest"
        ],
        [
          "latest만 기록",
          "Record only latest"
        ],
        [
          "태그 이름 길이 고정",
          "Fix tag-name length"
        ],
        [
          "매번 운영에서 다시 빌드",
          "Rebuild in production each time"
        ]
      ],
      "explanation": [
        "다이제스트로 내용 식별과 실행 확인을 연결합니다.",
        "Connect content identity to runtime verification using a digest."
      ],
      "concept": "registry-approved-digest",
      "reference": "https://docs.docker.com/reference/cli/docker/image/pull/"
    },
    {
      "prompt": [
        "개발 CI는 push, 운영 노드는 pull만 필요하다. 자격 증명 설계는?",
        "CI needs push; production nodes only need pull. How should credentials be arranged?"
      ],
      "choices": [
        [
          "역할별 최소 권한 계정과 실패·성공 접근 검사",
          "Separate least-privilege identities and test allowed and denied access"
        ],
        [
          "공용 관리자 토큰 하나",
          "One shared admin token"
        ],
        [
          "모든 노드에 push 허용",
          "Allow every node to push"
        ],
        [
          "비공개 저장소를 공개로 전환",
          "Make the private repository public"
        ]
      ],
      "explanation": [
        "배포에 필요한 권한만 부여하고 경계를 검사합니다.",
        "Grant only required privileges and verify boundaries."
      ],
      "concept": "registry-role-access",
      "reference": "https://docs.docker.com/reference/cli/docker/image/pull/"
    },
    {
      "prompt": [
        "정리 정책을 도입하지만 최근 3개 릴리스로 복구해야 한다. 계획은?",
        "Retention cleanup is needed, but rollback must support the last three releases. What is the plan?"
      ],
      "choices": [
        [
          "해당 다이제스트 보존·정리 후 실제 pull 시험",
          "Retain their digests and test actual pulls after cleanup"
        ],
        [
          "오래된 태그를 무조건 전부 삭제",
          "Delete all old tags unconditionally"
        ],
        [
          "로컬 캐시만 믿기",
          "Rely only on local caches"
        ],
        [
          "태그 목록 스크린샷만 저장",
          "Store only a screenshot of tags"
        ]
      ],
      "explanation": [
        "보존 정책은 실제 복구 아티팩트 가용성으로 검증합니다.",
        "Validate retention by availability of real recovery artifacts."
      ],
      "concept": "registry-retention-rollback",
      "reference": "https://docs.docker.com/reference/cli/docker/image/pull/"
    },
    {
      "prompt": [
        "서명은 유효하지만 중대한 취약점이 발견됐다. 배포 결정은?",
        "An image signature is valid, but a critical vulnerability is found. What should gate deployment?"
      ],
      "choices": [
        [
          "출처 검증과 별도로 취약점 정책을 적용",
          "Apply vulnerability policy separately from provenance verification"
        ],
        [
          "서명만으로 무조건 승인",
          "Approve unconditionally based on signature"
        ],
        [
          "다이제스트를 태그로 바꾸기",
          "Replace the digest with a tag"
        ],
        [
          "이미지 이름만 바꾸기",
          "Rename the image only"
        ]
      ],
      "explanation": [
        "출처 확인은 취약점 부재를 보장하지 않습니다.",
        "Provenance verification does not establish absence of vulnerabilities."
      ],
      "concept": "registry-signature-vulnerability",
      "reference": "https://docs.docker.com/reference/cli/docker/image/pull/"
    },
    {
      "prompt": [
        "amd64와 arm64 노드가 있다. 동일 릴리스를 안전하게 제공하려면?",
        "A fleet has amd64 and arm64 nodes. How should one release be delivered safely?"
      ],
      "choices": [
        [
          "플랫폼별 빌드·시험 후 멀티 플랫폼 인덱스 배포",
          "Build and test each platform, then deploy a multi-platform index"
        ],
        [
          "amd64 이미지만 이름 변경",
          "Only rename the amd64 image"
        ],
        [
          "노드에서 임의 태그 선택",
          "Let each node choose any tag"
        ],
        [
          "arm64 검사를 생략",
          "Skip arm64 testing"
        ]
      ],
      "explanation": [
        "각 플랫폼 변형의 동작과 선택을 확인해야 합니다.",
        "Verify behavior and selection for each platform variant."
      ],
      "concept": "registry-platform-release",
      "reference": "https://docs.docker.com/reference/cli/docker/image/pull/"
    },
    {
      "prompt": [
        "푸시 직후 배포가 manifest unknown으로 실패한다. 대응은?",
        "Deployment reports manifest unknown immediately after push. What is the appropriate response?"
      ],
      "choices": [
        [
          "정확한 저장소·참조와 원격 존재를 확인 후 재배포",
          "Verify repository, reference and remote availability before redeploying"
        ],
        [
          "같은 이름의 빈 볼륨 생성",
          "Create an empty volume with the same name"
        ],
        [
          "인증 오류로 단정하고 관리자 권한 부여",
          "Assume authentication failure and grant admin"
        ],
        [
          "검증 없이 latest로 전환",
          "Switch to latest without validation"
        ]
      ],
      "explanation": [
        "배포 참조와 업로드된 아티팩트의 일치를 먼저 확인합니다.",
        "First establish that the deployment reference matches an uploaded artifact."
      ],
      "concept": "registry-manifest-missing",
      "reference": "https://docs.docker.com/reference/cli/docker/image/pull/"
    },
    {
      "prompt": [
        "CI 토큰이 로그에 노출됐다. 이미지 배포를 지속하려면?",
        "A CI registry token leaked in logs. How should delivery continue safely?"
      ],
      "choices": [
        [
          "토큰 폐기·교체, 노출 범위 조사, 새 권한 검증",
          "Revoke and replace it, investigate exposure and verify new access"
        ],
        [
          "로그에서 지우고 토큰 재사용",
          "Erase the log and reuse the token"
        ],
        [
          "태그만 바꾸기",
          "Only change tags"
        ],
        [
          "이미지를 압축해 재푸시",
          "Compress and repush the image"
        ]
      ],
      "explanation": [
        "문자열 삭제만으로 유출된 자격 증명의 권한은 사라지지 않습니다.",
        "Deleting text does not revoke leaked credentials."
      ],
      "concept": "registry-token-incident",
      "reference": "https://docs.docker.com/reference/cli/docker/image/pull/"
    },
    {
      "prompt": [
        "네트워크 제한 환경에 승인 이미지를 옮겨야 한다. 검증은?",
        "An approved image must reach a restricted network. How should transfer be verified?"
      ],
      "choices": [
        [
          "정확한 아티팩트를 내보내고 가져온 뒤 내용 식별자 대조",
          "Export the exact artifact, import it and compare content identifiers"
        ],
        [
          "새 환경에서 최신 소스로 재빌드",
          "Rebuild from newest source in the target environment"
        ],
        [
          "태그 문자열만 같게 만들기",
          "Make only the tag string match"
        ],
        [
          "실행 중 컨테이너만 복사했다고 가정",
          "Assume a running container was copied"
        ]
      ],
      "explanation": [
        "이전 과정에서도 승인 내용과의 동일성을 확인해야 합니다.",
        "Content identity with the approved artifact must survive transfer."
      ],
      "concept": "registry-offline-transfer",
      "reference": "https://docs.docker.com/reference/cli/docker/image/pull/"
    },
    {
      "prompt": [
        "취약한 베이스를 고쳤는데 기존 앱 다이제스트는 그대로다. 필요한 절차는?",
        "The base image was patched, but the app digest is unchanged. What is required?"
      ],
      "choices": [
        [
          "새 베이스로 앱 재빌드·검사·새 다이제스트 배포",
          "Rebuild against the patched base, test and deploy the new digest"
        ],
        [
          "기존 다이제스트의 내용 자동 갱신 대기",
          "Wait for the existing digest's contents to update"
        ],
        [
          "태그 설명만 수정",
          "Edit only the tag description"
        ],
        [
          "운영 컨테이너 이름 변경",
          "Rename the production container"
        ]
      ],
      "explanation": [
        "기존 이미지 내용은 베이스 업데이트로 자동 변하지 않습니다.",
        "Existing image content does not automatically change when its base updates."
      ],
      "concept": "registry-base-patch",
      "reference": "https://docs.docker.com/reference/cli/docker/image/pull/"
    },
    {
      "prompt": [
        "레지스트리 장애 중 새 노드의 pull이 실패한다. 복구 계획은?",
        "New nodes cannot pull during a registry outage. What recovery plan is sound?"
      ],
      "choices": [
        [
          "승인 아티팩트의 신뢰 가능한 복제본과 실제 복구 시험",
          "Maintain a trusted replica of approved artifacts and test recovery"
        ],
        [
          "모든 노드의 캐시가 같다고 가정",
          "Assume every node has the same cache"
        ],
        [
          "승인 없이 임의 공개 이미지 사용",
          "Use any public image without approval"
        ],
        [
          "태그 이름만 로컬에 저장",
          "Store only tag names locally"
        ]
      ],
      "explanation": [
        "복구에는 이미지 내용의 접근성과 신뢰 검증이 모두 필요합니다.",
        "Recovery requires both artifact availability and trust verification."
      ],
      "concept": "registry-outage-recovery",
      "reference": "https://docs.docker.com/reference/cli/docker/image/pull/"
    }
  ]
} satisfies AuthoredLesson;
