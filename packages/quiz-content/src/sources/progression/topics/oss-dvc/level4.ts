import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "DVC 경계 조건과 실패 의미를 판단한다.",
    "Reason about DVC limits and failure semantics."
  ],
  "example": "dvc gc --help",
  "questions": [
    {
      "prompt": [
        "태그 t1의 .dvc 파일은 남았지만 원격의 해당 해시 파일을 삭제했다. 캐시가 빈 새 컴퓨터에서 t1 복원이 실패하는 이유는?\n\nGit metadata=t1 retained; local cache=empty; remote object=missing",
        "Tag t1 retains its .dvc file, but the corresponding hash object was deleted remotely. Why does restoring t1 fail on a machine with an empty cache?\n\nGit metadata=t1 retained; local cache=empty; remote object=missing"
      ],
      "choices": [
        [
          "태그가 바이너리 내용을 내장하지 않기 때문",
          "The tag does not embed the binary contents"
        ],
        [
          "Git 태그 이름이 짧기 때문",
          "The Git tag name is too short"
        ],
        [
          "현재 브랜치가 main이기 때문",
          "The current branch is main"
        ],
        [
          "해시가 데이터 원문이기 때문",
          "The hash is the original data"
        ]
      ],
      "explanation": [
        "메타데이터 보존과 객체 보존은 별개입니다. 해시가 있어도 실제 내용이 없으면 복구할 수 없습니다.",
        "Metadata retention and object retention are separate. A hash cannot restore contents that no longer exist."
      ],
      "concept": "dvc-l4-q1",
      "reference": "https://doc.dvc.org/start/data-management"
    },
    {
      "prompt": [
        "공유 캐시에서 현재 작업공간만 보존해 GC하려 한다. release 태그가 쓰는 객체가 현재 작업공간에는 없다. 안전한 판정은?\n\nRetained release R must remain reproducible; no other object copy exists.",
        "GC would retain only the current workspace in a shared cache. A release tag needs an object absent from that workspace. Which assessment is safe?\n\nRetained release R must remain reproducible; no other object copy exists."
      ],
      "choices": [
        [
          "R이 쓰는 객체를 지울 수 있으므로 보존 범위를 먼저 수정",
          "Correct retention scope first because the object needed by R may be removed"
        ],
        [
          "태그가 있으면 객체는 자동 보호",
          "Any tag automatically protects every object"
        ],
        [
          "현재 모델 정확도만 확인하면 충분",
          "Current model accuracy is sufficient"
        ],
        [
          "객체 이름만 바꾸면 안전",
          "Renaming the object makes GC safe"
        ]
      ],
      "explanation": [
        "GC가 고려하는 참조 범위 밖의 필수 객체는 삭제 위험이 있습니다. 보존할 버전을 포함한 범위를 먼저 확정해야 합니다.",
        "Required objects outside GC's considered reference scope are at risk. Establish retention scope including required versions first."
      ],
      "concept": "dvc-l4-q2",
      "reference": "https://doc.dvc.org/command-reference/gc"
    },
    {
      "prompt": [
        "같은 선언 입력으로 repro가 출력을 재사용했지만 코드는 현재 시각에 따라 학습 행을 고른다. 재사용 검증에서 빠진 것은?\n\nCurrent time is not a declared parameter or dependency.",
        "Repro reused outputs for the same declared inputs, but code selects training rows using the current time. What is missing from reuse validation?\n\nCurrent time is not a declared parameter or dependency."
      ],
      "choices": [
        [
          "숨은 입력인 기준 시각을 고정·선언하는 것",
          "Pinning and declaring the hidden reference time"
        ],
        [
          "출력 파일의 이름을 길게 만드는 것",
          "Making the output filename longer"
        ],
        [
          "Git 로그를 줄이는 것",
          "Shortening Git history"
        ],
        [
          "원격 이름을 바꾸는 것",
          "Renaming the remote"
        ]
      ],
      "explanation": [
        "캐시 일치는 선언된 상태에 대한 것입니다. 실행 결과에 영향을 주는 시각이 숨겨져 있으면 그 보장이 충분하지 않습니다.",
        "A cache match concerns declared state. An undeclared time input that changes results makes that guarantee insufficient."
      ],
      "concept": "dvc-l4-q3",
      "reference": "https://doc.dvc.org/command-reference/repro"
    },
    {
      "prompt": [
        "작업 파일과 캐시 객체가 hardlink이며 같은 inode를 가리킨다. 파일을 직접 덮어쓰면 검증해야 할 것은?\n\nThe write changes existing bytes without replacing the inode.",
        "A workspace file and cache object are hardlinks to one inode. What must be checked after an in-place write?\n\nThe write changes existing bytes without replacing the inode."
      ],
      "choices": [
        [
          "캐시 객체 내용도 바뀌었는지",
          "Whether cache object contents changed too"
        ],
        [
          "Git 태그가 자동 삭제됐는지",
          "Whether Git tags were deleted"
        ],
        [
          "원격 권한이 자동 바뀌었는지",
          "Whether remote permissions changed"
        ],
        [
          "파이프라인 노드 수가 늘었는지",
          "Whether the DAG gained nodes"
        ]
      ],
      "explanation": [
        "hardlink는 내용을 공유합니다. 링크 유형과 수정 방식을 무시하면 불변 캐시라는 전제가 깨질 수 있습니다.",
        "Hardlinks share contents. Ignoring link type and mutation method can violate the assumed immutable cache."
      ],
      "concept": "dvc-l4-q4",
      "reference": "https://doc.dvc.org/user-guide/large-dataset-optimization"
    },
    {
      "prompt": [
        "공유 설정에 자격 증명을 넣고 커밋했지만 뒤에 .gitignore에 추가했다. 필요한 대응은?\n\nAssume the credential was readable by repository users.",
        "Credentials were committed in shared configuration and later added to .gitignore. What response is needed?\n\nAssume the credential was readable by repository users."
      ],
      "choices": [
        [
          "노출된 자격 증명 폐기·교체 후 별도 비밀 구성 사용",
          "Revoke/rotate the exposed credential and use separate secret configuration"
        ],
        [
          "무시 파일 추가만으로 종료",
          "Close the issue after adding ignore rules"
        ],
        [
          "원격 이름 변경만으로 종료",
          "Only rename the remote"
        ],
        [
          "캐시 해시만 다시 계산",
          "Only recompute cache hashes"
        ]
      ],
      "explanation": [
        "무시 규칙은 이미 공개된 비밀을 회수하지 않습니다. 기존 자격 증명의 효력을 끊고 저장 경계를 고쳐야 합니다.",
        "Ignore rules cannot retract exposed secrets. Invalidate the old credential and correct its storage boundary."
      ],
      "concept": "dvc-l4-q5",
      "reference": "https://doc.dvc.org/start/data-management"
    },
    {
      "prompt": [
        "선언 입력·명령·환경 가정이 모두 같은 run-cache 결과를 재사용했다. 이번 실행에서 실제 학습 명령이 수행됐다고 기록해도 되는가?\n\nThe stage command was skipped because cached outputs were reused.",
        "A run-cache result was reused with identical declared inputs, command, and environment assumptions. May the audit record claim that training executed this time?\n\nThe stage command was skipped because cached outputs were reused."
      ],
      "choices": [
        [
          "재사용과 실제 재실행을 구분해 기록",
          "Record reuse separately from actual re-execution"
        ],
        [
          "캐시 적중이면 실행한 것으로 기록",
          "Treat any cache hit as execution"
        ],
        [
          "run-cache면 입력 버전 기록 불필요",
          "Omit input versions on cache hits"
        ],
        [
          "출력이 있으므로 실행 시각을 임의 생성",
          "Invent execution time because outputs exist"
        ]
      ],
      "explanation": [
        "동일 결과의 재사용은 새 실행의 증거가 아닙니다. 감사에서 두 경로를 구분해야 합니다.",
        "Reusing a result is not evidence of a new execution. Audit records must distinguish the paths."
      ],
      "concept": "dvc-l4-q6",
      "reference": "https://doc.dvc.org/command-reference/repro"
    },
    {
      "prompt": [
        "dataset.csv가 Git과 DVC 양쪽에서 추적된다. 바이너리는 DVC가 관리하되 작은 참조만 Git에 남기려면?\n\nThe dataset must remain recoverable; deleting the only data copy is forbidden.",
        "dataset.csv is tracked by both Git and DVC. How can DVC manage the contents while Git retains only its small reference?\n\nThe dataset must remain recoverable; deleting the only data copy is forbidden."
      ],
      "choices": [
        [
          "데이터 보존을 확인하며 Git 내용 추적을 해제하고 DVC 참조를 추적",
          "Preserve data, remove Git content tracking, and track the DVC reference"
        ],
        [
          "데이터와 참조를 모두 삭제",
          "Delete both data and reference"
        ],
        [
          "두 추적을 계속 중복 유지",
          "Keep both content-tracking mechanisms"
        ],
        [
          "이름만 변경하고 검증 생략",
          "Only rename it and skip verification"
        ]
      ],
      "explanation": [
        "내용과 참조의 책임을 분리해야 합니다. 추적 전환 전후에 데이터 보존과 복구 가능성을 확인합니다.",
        "Separate responsibility for contents and references. Verify preservation and restoration through the tracking transition."
      ],
      "concept": "dvc-l4-q7",
      "reference": "https://doc.dvc.org/start/data-management"
    },
    {
      "prompt": [
        "repro가 성공한 노트북을 닫았다. 매일 새벽 원격 서버에서 작업이 자동 실행되도록 하려면 추가로 필요한 것은?\n\nNo scheduler or server execution service exists.",
        "Repro succeeds and the laptop is shut down. What else is required to run the job automatically on a remote server every night?\n\nNo scheduler or server execution service exists."
      ],
      "choices": [
        [
          "스케줄러·실행 환경·자격 증명 및 실패 감시",
          "A scheduler, execution environment, credentials, and failure monitoring"
        ],
        [
          "같은 repro 로그를 보관하는 것만",
          "Only retaining the repro log"
        ],
        [
          ".dvc 파일 이름 변경만",
          "Only renaming the .dvc file"
        ],
        [
          "캐시를 비우는 것만",
          "Only clearing the cache"
        ]
      ],
      "explanation": [
        "재현 명령의 성공은 원격 예약 실행 서비스를 만들지 않습니다. 실행 주체와 운영 조건을 별도로 갖춰야 합니다.",
        "A successful reproduction command does not create a scheduled execution service. Provide the execution and operational machinery separately."
      ],
      "concept": "dvc-l4-q8",
      "reference": "https://doc.dvc.org/command-reference/repro"
    },
    {
      "prompt": [
        "두 후보의 입력 해시가 같고 집단별 recall은 아래와 같다. 데이터 해시만으로 공정성 기준 충족을 확정할 수 없는 이유는?\n\nGate: each group recall >=0.80\nmodel A: group X=0.91, Y=0.62\nmodel B: group X=0.86, Y=0.84",
        "Two candidates share the same input hash but have the subgroup recalls below. Why cannot the data hash establish the fairness gate?\n\nGate: each group recall >=0.80\nmodel A: group X=0.91, Y=0.62\nmodel B: group X=0.86, Y=0.84"
      ],
      "choices": [
        [
          "같은 입력에서도 모델별 집단 결과는 다르기 때문",
          "Model-specific subgroup outcomes differ even on identical inputs"
        ],
        [
          "해시가 같으면 표본이 자동 균형이기 때문",
          "Equal hashes automatically balance the sample"
        ],
        [
          "해시는 확률을 직접 나타내기 때문",
          "Hashes directly represent probabilities"
        ],
        [
          "B는 해시를 무시했기 때문",
          "B ignored the hash"
        ]
      ],
      "explanation": [
        "해시는 입력 식별 근거입니다. 기준 충족은 집단별 실제 성능을 별도로 평가해야 하며 이 자료에서는 B만 통과합니다.",
        "Hashes identify inputs. Gate compliance requires outcome evaluation; only B meets the subgroup floor here."
      ],
      "concept": "dvc-l4-q9",
      "reference": "https://doc.dvc.org/start/data-management"
    },
    {
      "prompt": [
        "공유 원격 GC에 현재 브랜치만 포함하고 보존 태그 R을 빠뜨렸다. 작업공간에서는 R 파일을 열 수 있다. 삭제 안전성의 근거로 충분한가?\n\nThe local cache may hold R's object; disaster recovery requires a clean clone.",
        "Remote GC considers only the current branch and omits retained tag R. R's file can be opened locally. Is that sufficient deletion-safety evidence?\n\nThe local cache may hold R's object; disaster recovery requires a clean clone."
      ],
      "choices": [
        [
          "불충분: 빈 캐시에서 R의 원격 복구와 보존 범위를 검증해야 한다",
          "Insufficient: verify retention scope and R restoration with an empty cache"
        ],
        [
          "충분: 로컬 열기가 원격 보존을 보장",
          "Sufficient: opening locally guarantees remote retention"
        ],
        [
          "충분: 태그 이름이 보이기만 하면 됨",
          "Sufficient: seeing the tag name is enough"
        ],
        [
          "충분: GC 후 현재 버전만 실행",
          "Sufficient: run only the current version after GC"
        ]
      ],
      "explanation": [
        "로컬 캐시가 원격 객체 누락을 가릴 수 있습니다. 재해 복구 경로는 캐시가 없는 상태에서 확인해야 합니다.",
        "A local cache can conceal missing remote objects. Verify the recovery path without that cache."
      ],
      "concept": "dvc-l4-q10",
      "reference": "https://doc.dvc.org/command-reference/gc"
    }
  ]
} satisfies AuthoredLesson;
