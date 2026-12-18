import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "볼륨의 영속성·복원·권한 경계를 검증합니다.",
    "Verify volume persistence, recovery and permission boundaries."
  ],
  "example": "docker run --mount source=dbdata,target=/var/lib/db db:1",
  "questions": [
    {
      "prompt": [
        "이름 있는 볼륨의 영속성을 확인할 절차는?",
        "How should named-volume persistence be verified?"
      ],
      "choices": [
        [
          "기록 후 컨테이너 교체·동일 볼륨 재마운트·조회",
          "Write, replace the container, remount the same volume, then read"
        ],
        [
          "같은 컨테이너에서 두 번 읽기",
          "Read twice in the same container"
        ],
        [
          "이미지 목록만 조회",
          "List images only"
        ],
        [
          "태그 이름만 비교",
          "Compare tag names only"
        ]
      ],
      "explanation": [
        "컨테이너 교체 이후에도 데이터가 남는지 확인해야 합니다.",
        "Check survival across container replacement."
      ],
      "concept": "volume-recreate-check",
      "reference": "https://docs.docker.com/engine/storage/volumes/"
    },
    {
      "prompt": [
        "이미지의 /app/config가 마운트 후 사라져 보인다. 확인할 것은?",
        "Image files under /app/config disappear after a mount. What should be checked?"
      ],
      "choices": [
        [
          "마운트가 기존 경로를 가리는지",
          "Whether the mount obscures the existing path"
        ],
        [
          "이미지가 레지스트리에서 삭제됐는지",
          "Whether the registry deleted the image"
        ],
        [
          "컨테이너 ID가 짧은지",
          "Whether the container ID is short"
        ],
        [
          "CMD가 소문자인지",
          "Whether CMD is lowercase"
        ]
      ],
      "explanation": [
        "마운트 내용이 그 경로의 이미지 파일을 가릴 수 있습니다.",
        "A mount can obscure image files at its target path."
      ],
      "concept": "volume-obscure",
      "reference": "https://docs.docker.com/engine/storage/volumes/"
    },
    {
      "prompt": [
        "실행 중인 DB 볼륨을 단순 tar로 복사했다. 복원 검증에 필요한 추가 확인은?",
        "A running DB volume was copied with tar. What else is needed for recovery verification?"
      ],
      "choices": [
        [
          "일관된 DB 백업 방식과 실제 복구 시험",
          "A DB-consistent backup method and an actual restore test"
        ],
        [
          "아카이브 파일명만 확인",
          "Check only the archive filename"
        ],
        [
          "이미지 태그만 확인",
          "Check only the image tag"
        ],
        [
          "압축률만 측정",
          "Measure only compression ratio"
        ]
      ],
      "explanation": [
        "실행 중 파일 복사는 트랜잭션 일관성을 보장하지 않습니다.",
        "Copying live files does not guarantee transaction consistency."
      ],
      "concept": "volume-db-consistency",
      "reference": "https://docs.docker.com/engine/storage/volumes/"
    },
    {
      "prompt": [
        "읽기 전용 마운트 설정을 검증하려면?",
        "How should a read-only mount be verified?"
      ],
      "choices": [
        [
          "읽기는 성공하고 쓰기는 거부되는지 확인",
          "Check that reads succeed and writes are denied"
        ],
        [
          "쓰기 성공만 확인",
          "Check only successful writes"
        ],
        [
          "볼륨 크기만 측정",
          "Measure only volume size"
        ],
        [
          "컨테이너 정지 시간만 측정",
          "Measure only shutdown time"
        ]
      ],
      "explanation": [
        "권한 경계의 허용·거부 양쪽을 검사합니다.",
        "Verify both allowed and denied operations."
      ],
      "concept": "volume-read-only",
      "reference": "https://docs.docker.com/engine/storage/volumes/"
    },
    {
      "prompt": [
        "docker system prune 기본 실행이 이름 있는 DB 볼륨을 지우는가?",
        "Does default docker system prune remove a named DB volume?"
      ],
      "choices": [
        [
          "아니다. 기본으로 볼륨은 제거하지 않는다",
          "No; volumes are not removed by default"
        ],
        [
          "그렇다. 모든 볼륨을 지운다",
          "Yes; it removes every volume"
        ],
        [
          "그렇다. 사용 중인 것만 지운다",
          "Yes; it removes only mounted volumes"
        ],
        [
          "그렇다. DB 볼륨만 지운다",
          "Yes; it removes only database volumes"
        ]
      ],
      "explanation": [
        "볼륨 정리는 별도 옵션과 범위를 확인해야 합니다.",
        "Volume cleanup requires checking separate options and scope."
      ],
      "concept": "volume-prune-default",
      "reference": "https://docs.docker.com/engine/storage/volumes/"
    },
    {
      "prompt": [
        "system prune -a --volumes의 볼륨 범위를 정확히 설명하면?",
        "What accurately describes volume scope for system prune -a --volumes?"
      ],
      "choices": [
        [
          "사용하지 않는 익명 볼륨",
          "Unused anonymous volumes"
        ],
        [
          "사용 중인 모든 볼륨",
          "Every mounted volume"
        ],
        [
          "모든 이름 있는 볼륨",
          "Every named volume"
        ],
        [
          "호스트의 모든 디렉터리",
          "Every host directory"
        ]
      ],
      "explanation": [
        "이 명령의 --volumes는 미사용 익명 볼륨을 대상으로 합니다.",
        "For this command, --volumes targets unused anonymous volumes."
      ],
      "concept": "volume-prune-anonymous",
      "reference": "https://docs.docker.com/engine/storage/volumes/"
    },
    {
      "prompt": [
        "같은 볼륨에 두 앱이 동시에 파일을 덮어쓴다. 무엇을 검증해야 하나?",
        "Two apps overwrite a file on the same volume concurrently. What must be verified?"
      ],
      "choices": [
        [
          "앱의 동시성 제어와 손상 방지",
          "Application concurrency control and corruption prevention"
        ],
        [
          "볼륨이 자동으로 트랜잭션을 제공함",
          "That volumes automatically provide transactions"
        ],
        [
          "이미지 태그가 서로 다름만",
          "Only that image tags differ"
        ],
        [
          "컨테이너 이름 길이가 같음",
          "That container names have equal length"
        ]
      ],
      "explanation": [
        "공유 저장소 자체가 쓰기 조정을 보장하지 않습니다.",
        "Shared storage alone does not coordinate writes."
      ],
      "concept": "volume-concurrent-write",
      "reference": "https://docs.docker.com/engine/storage/volumes/"
    },
    {
      "prompt": [
        "다른 호스트로 옮긴 뒤 같은 볼륨 이름인데 데이터가 없다. local 드라이버에서 확인할 것은?",
        "After moving hosts, the same volume name has no data. With the local driver, what matters?"
      ],
      "choices": [
        [
          "원래 호스트의 데이터 이전 여부",
          "Whether data from the original host was transferred"
        ],
        [
          "태그가 latest인지",
          "Whether the tag is latest"
        ],
        [
          "컨테이너 내부 포트가 같은지",
          "Whether internal ports match"
        ],
        [
          "로그 시간이 UTC인지",
          "Whether log timestamps are UTC"
        ]
      ],
      "explanation": [
        "로컬 볼륨 이름이 호스트 간 데이터 공유를 뜻하지 않습니다.",
        "A local volume name does not imply cross-host data sharing."
      ],
      "concept": "volume-local-host",
      "reference": "https://docs.docker.com/engine/storage/volumes/"
    },
    {
      "prompt": [
        "컨테이너 commit으로 DB 볼륨 백업을 만들었다고 한다. 검증 판단은?",
        "Someone claims docker commit backed up a mounted DB volume. What is the correct assessment?"
      ],
      "choices": [
        [
          "볼륨 내용은 commit에 포함되지 않아 별도 백업 필요",
          "Mounted volume data is excluded; a separate backup is needed"
        ],
        [
          "볼륨 전체가 자동 포함된다",
          "The entire volume is automatically included"
        ],
        [
          "컨테이너 ID로 복원 가능하다",
          "The container ID restores it"
        ],
        [
          "태그가 있으면 데이터가 보존된다",
          "A tag guarantees preservation of data"
        ]
      ],
      "explanation": [
        "이미지 생성과 마운트 데이터 백업은 별개입니다.",
        "Image creation and mounted-data backup are separate operations."
      ],
      "concept": "volume-commit-exclusion",
      "reference": "https://docs.docker.com/engine/storage/volumes/"
    },
    {
      "prompt": [
        "앱 UID를 바꾼 새 버전으로 볼륨을 재사용한다. 전환 전 검증은?",
        "A new app version changes UID and reuses a volume. What should be verified before switching?"
      ],
      "choices": [
        [
          "기존 파일의 읽기·쓰기와 필요한 소유권 조정",
          "Read/write access to existing files and necessary ownership changes"
        ],
        [
          "이미지 파일 수만 비교",
          "Compare only image file counts"
        ],
        [
          "레지스트리 다운로드 수만 확인",
          "Check only registry download counts"
        ],
        [
          "볼륨 이름만 새로 생성",
          "Only create a new volume name"
        ]
      ],
      "explanation": [
        "기존 데이터 권한이 새 실행 사용자와 호환돼야 합니다.",
        "Existing data permissions must match the new runtime user."
      ],
      "concept": "volume-uid-migration",
      "reference": "https://docs.docker.com/engine/storage/volumes/"
    }
  ]
} satisfies AuthoredLesson;
