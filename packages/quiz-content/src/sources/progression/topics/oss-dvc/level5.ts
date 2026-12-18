import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "DVC 제약을 통합해 계획하고 검증한다.",
    "Plan and verify DVC under combined constraints."
  ],
  "example": "git checkout <revision>\ndvc pull",
  "questions": [
    {
      "prompt": [
        "외부 팀은 Git만 복제할 수 있고 학습 데이터는 권한 있는 원격에 있다. 재현 가능한 인계 순서는?\n\nTarget machine starts without cache; expected data hash=H; model revision=R.",
        "An external team can clone Git while training data lives in an authorized remote. Which handoff sequence proves reproducibility?\n\nTarget machine starts without cache; expected data hash=H; model revision=R."
      ],
      "choices": [
        [
          "원격 객체 업로드·참조 커밋·권한 설정 후 빈 캐시 clone/pull과 해시 H 확인",
          "Upload objects, commit references, authorize access, then verify clean clone/pull and hash H"
        ],
        [
          "코드 커밋만 보내고 완료",
          "Send only the code commit"
        ],
        [
          "모델 점수만 보내기",
          "Send only the model score"
        ],
        [
          "현재 컴퓨터 캐시 경로만 보내기",
          "Send only a local cache path"
        ]
      ],
      "explanation": [
        "코드·참조·실제 객체·읽기 권한이 모두 이어져야 다른 컴퓨터에서 재현됩니다.",
        "Code, references, objects, and read authorization must all connect for reproduction on another machine."
      ],
      "concept": "dvc-l5-q1",
      "reference": "https://doc.dvc.org/start/data-management"
    },
    {
      "prompt": [
        "월별 감사 태그 12개를 보존하면서 저장 비용을 줄여야 한다. GC 승인 근거는?\n\nCurrent workspace contains only the newest month; older tags must restore for one year.",
        "Storage cost must shrink while retaining twelve monthly audit tags. What evidence justifies GC?\n\nCurrent workspace contains only the newest month; older tags must restore for one year."
      ],
      "choices": [
        [
          "보존 태그 범위와 백업을 고정하고 빈 캐시 복구 시험 후 수집",
          "Pin retained tags/backups, test clean-cache restoration, then collect"
        ],
        [
          "최신 월 학습 성공",
          "Successful training for the newest month"
        ],
        [
          "현재 브랜치만으로 GC 실행",
          "Run GC against the current branch only"
        ],
        [
          "해시 목록만 PDF로 저장",
          "Save only the hash list as a PDF"
        ]
      ],
      "explanation": [
        "현재 상태 성공은 과거 감사 버전 보존을 입증하지 못합니다. 복구 시험과 보존 범위가 선행되어야 합니다.",
        "Success on current state does not establish historical retention. Recovery tests and explicit retention scope must precede collection."
      ],
      "concept": "dvc-l5-q2",
      "reference": "https://doc.dvc.org/command-reference/gc"
    },
    {
      "prompt": [
        "매일 바뀌는 API 데이터를 쓰되 두 달 뒤 정확한 학습 입력을 재현해야 한다. 어떤 실행 계약이 필요한가?\n\nThe API does not provide historical queries; code and parameters alone are insufficient.",
        "A mutable daily API feeds training, but exact inputs must be reproduced two months later. Which execution contract fits?\n\nThe API does not provide historical queries; code and parameters alone are insufficient."
      ],
      "choices": [
        [
          "실행 때의 응답 스냅샷·수집 시각·환경·seed를 버전화하고 복구 검사",
          "Version the response snapshot, collection time, environment, and seed; verify restoration"
        ],
        [
          "항상 최신 API를 다시 호출",
          "Always call the latest API again"
        ],
        [
          "URL만 기록",
          "Record only the URL"
        ],
        [
          "정확도가 같으면 입력도 같다고 간주",
          "Infer identical inputs from equal accuracy"
        ]
      ],
      "explanation": [
        "과거 응답을 다시 얻을 수 없으므로 실제 입력 스냅샷을 남겨야 합니다. URL과 seed만으로 외부 가변 입력을 고정할 수 없습니다.",
        "Historical responses cannot be reconstructed from the API, so retain actual input snapshots. A URL and seed do not pin mutable external data."
      ],
      "concept": "dvc-l5-q3",
      "reference": "https://doc.dvc.org/start/data-management"
    },
    {
      "prompt": [
        "CI는 pull만 허용하고 개발자는 데이터 push가 필요하다. 잘못된 쓰기까지 막는 검증은?\n\nCI and developer use different credentials; both access the same data remote.",
        "CI may pull only while developers must push data. Which test verifies protection against unintended writes?\n\nCI and developer use different credentials; both access the same data remote."
      ],
      "choices": [
        [
          "CI pull 성공·push/삭제 거부와 개발자 허용 범위를 각각 시험",
          "Test CI pull success and push/delete denial plus the developer allow scope"
        ],
        [
          "관리자 계정 pull만 시험",
          "Test only administrator pull"
        ],
        [
          "원격 URL 문자열만 비교",
          "Only compare remote URL strings"
        ],
        [
          "읽기 성공이면 삭제 권한도 허용",
          "Allow deletion whenever reads work"
        ]
      ],
      "explanation": [
        "자격 증명 분리 자체가 권한의 근거는 아닙니다. 각 주체의 실제 허용·거부 경로를 시험해야 합니다.",
        "Separate credentials do not prove authorization. Test actual allowed and denied operations for each principal."
      ],
      "concept": "dvc-l5-q4",
      "reference": "https://doc.dvc.org/start/data-management"
    },
    {
      "prompt": [
        "A→B→C에서 B의 추가 입력만 바뀌었다. A는 결정적이며 선언 입력이 그대로다. 최소 재계산과 검증 범위는?\n\nB consumes A output and labels.csv; only labels.csv changes; C consumes B output.",
        "In A→B→C only B's extra input changes. A is deterministic and its declared inputs are unchanged. What is the minimal recomputation and verification scope?\n\nB consumes A output and labels.csv; only labels.csv changes; C consumes B output."
      ],
      "choices": [
        [
          "A를 재사용하고 B·C 재현, 변경 출력과 최종 지표 검증",
          "Reuse A, reproduce B/C, and verify changed outputs and final metrics"
        ],
        [
          "A만 실행",
          "Run only A"
        ],
        [
          "C만 실행하고 B 재사용",
          "Run only C, reuse B"
        ],
        [
          "모든 단계 결과를 무조건 재사용",
          "Always reuse every stage"
        ]
      ],
      "explanation": [
        "변경 입력의 전이 의존 범위는 B와 C입니다. A를 재실행하지 않아도 되지만 B를 건너뛰면 C 입력이 오래된 상태가 됩니다.",
        "The transitive affected scope is B and C. A can be reused, but skipping B leaves C with stale input."
      ],
      "concept": "dvc-l5-q5",
      "reference": "https://doc.dvc.org/command-reference/repro"
    },
    {
      "prompt": [
        "개발자는 비식별 데이터만 읽어야 하고 감사자는 원본 재현 권한이 필요하다. 공유 설계는?\n\nA public repository must not reveal original personal records; audit retention is mandatory.",
        "Developers may read only de-identified data while auditors need authorized source reproduction. Which sharing design fits?\n\nA public repository must not reveal original personal records; audit retention is mandatory."
      ],
      "choices": [
        [
          "개발용 비식별 버전과 제한된 감사 원격을 분리하고 교차 접근 거부·감사 복구 시험",
          "Separate sanitized development versions from restricted audit storage; test cross-access denial and audit restoration"
        ],
        [
          "원본을 하나의 공개 원격에 배치",
          "Put originals in one public remote"
        ],
        [
          "메타데이터가 있으니 원본 삭제",
          "Delete originals because metadata exists"
        ],
        [
          "파일 확장자를 숨겨 공개",
          "Publish after hiding file extensions"
        ]
      ],
      "explanation": [
        "용도별 데이터 버전과 권한 경계를 분리해야 합니다. 두 경로의 허용·거부 및 감사 복구를 모두 검증합니다.",
        "Separate data versions and authorization by purpose. Verify access boundaries and the audit recovery path."
      ],
      "concept": "dvc-l5-q6",
      "reference": "https://doc.dvc.org/start/data-management"
    },
    {
      "prompt": [
        "후보 B의 점수는 높지만 입력 해시와 파라미터가 기록되지 않았다. A와 공정하게 비교해 승격하려면?\n\nA: score=0.84, data=H1, params=P1\nB: score=0.87, data=?, params=?",
        "Candidate B scores higher but lacks input hashes and parameter records. What is needed for a fair promotion comparison with A?\n\nA: score=0.84, data=H1, params=P1\nB: score=0.87, data=?, params=?"
      ],
      "choices": [
        [
          "동일 평가 입력·조건을 고정해 두 후보를 다시 평가하고 코드·데이터·설정 링크 보존",
          "Reevaluate both under fixed matched inputs/conditions and retain code/data/config links"
        ],
        [
          "B의 점수가 크므로 즉시 승격",
          "Promote B immediately for the higher score"
        ],
        [
          "A의 해시를 B 기록에 복사",
          "Copy A's hash into B's record"
        ],
        [
          "모델 파일 이름만 같게 변경",
          "Only rename model files identically"
        ]
      ],
      "explanation": [
        "비교 조건을 알 수 없는 점수 차이는 모델 개선의 근거가 아닙니다. 동일 평가와 추적 가능한 기록이 필요합니다.",
        "A score difference under unknown conditions does not establish model improvement. Matched evaluation and traceable records are required."
      ],
      "concept": "dvc-l5-q7",
      "reference": "https://doc.dvc.org/start/data-management"
    },
    {
      "prompt": [
        "선언 입력이 같은 두 실행의 결과가 달랐는데 세 번째 repro는 캐시 적중이었다. 원인을 가릴 수 있는 캐시 효과를 배제하려면?\n\nInvestigation must keep code, data, parameters, environment and seeds comparable.",
        "Two runs with the same declared inputs differ, but a third repro hits cache. How can cache masking be excluded from the investigation?\n\nInvestigation must keep code, data, parameters, environment and seeds comparable."
      ],
      "choices": [
        [
          "격리 환경에서 고정 입력으로 실제 명령을 재실행하고 결과 변동을 비교",
          "Execute the command with pinned inputs in isolation and compare output variability"
        ],
        [
          "캐시 적중만으로 결정적이라고 확정",
          "Declare determinism from the cache hit"
        ],
        [
          "새 입력으로 바꿔 결과 비교",
          "Change inputs and compare"
        ],
        [
          "결과 해시 기록을 지움",
          "Delete output hash records"
        ]
      ],
      "explanation": [
        "재사용 결과는 재실행의 변동을 드러내지 않습니다. 통제된 조건에서 실제 계산을 수행해야 합니다.",
        "Reused output does not expose execution variability. Run the actual computation under controlled conditions."
      ],
      "concept": "dvc-l5-q8",
      "reference": "https://doc.dvc.org/command-reference/repro"
    },
    {
      "prompt": [
        "스토리지 이관 후 이전 원격을 폐기하려 한다. 현재 버전은 새 원격에서 열리지만 보존 태그 8개는 미검증이다. 결정은?\n\nAudit requires all eight tags; restore tests must start without old-cache objects.",
        "The old remote is to be retired after migration. Current data loads from the new remote, but eight retained tags are untested. What should be decided?\n\nAudit requires all eight tags; restore tests must start without old-cache objects."
      ],
      "choices": [
        [
          "보존 태그의 새 원격 복구·해시를 검증하고 전환 후 복구 여유를 둔 뒤 폐기",
          "Verify retained-tag restoration/hashes from the new remote and allow a recovery window before retirement"
        ],
        [
          "현재 버전만 성공했으므로 즉시 폐기",
          "Retire now because current data loads"
        ],
        [
          "원격 이름이 같으면 폐기",
          "Retire if the remote names match"
        ],
        [
          "태그 목록만 복사한 뒤 폐기",
          "Retire after copying only the tag list"
        ]
      ],
      "explanation": [
        "현재 캐시나 최신 버전의 성공은 보존한 모든 객체의 이관을 입증하지 않습니다. 새 경로만으로 복구해야 합니다.",
        "A warm cache or current-version success does not prove migration of retained objects. Restore using only the new path."
      ],
      "concept": "dvc-l5-q9",
      "reference": "https://doc.dvc.org/start/data-management"
    },
    {
      "prompt": [
        "운영 모델 M의 데이터 출처를 감사하고 같은 모델 입력을 복구해야 한다. 충분한 연결 기록은?\n\nThe model registry stores M; Git and the DVC remote are separate systems.",
        "Model M's data provenance must be audited and the same inputs restored. Which linked record is sufficient?\n\nThe model registry stores M; Git and the DVC remote are separate systems."
      ],
      "choices": [
        [
          "M→Git revision→DVC 참조·데이터 해시와 접근·복구 검증 기록",
          "M→Git revision→DVC references/data hashes plus access/restoration evidence"
        ],
        [
          "M 이름과 최고 점수",
          "M's name and best score"
        ],
        [
          "현재 원격 URL만",
          "Only the current remote URL"
        ],
        [
          "작성자 이름만",
          "Only the author's name"
        ]
      ],
      "explanation": [
        "모델부터 불변 입력까지 식별자가 이어지고 실제 객체가 복원되어야 추적과 재현을 함께 충족합니다.",
        "Identifiers must connect the model to immutable inputs, and actual objects must restore, to satisfy both provenance and reproduction."
      ],
      "concept": "dvc-l5-q10",
      "reference": "https://doc.dvc.org/start/data-management"
    }
  ]
} satisfies AuthoredLesson;
