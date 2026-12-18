import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "데이터 흐름 전반에서 개인정보의 식별성·목적·접근·삭제가 실제로 지켜지는지 진단하고 통제를 고른다",
    "Diagnose whether identifiability, purpose, access and deletion of personal data hold across the data flow, and choose controls"
  ],
  "example": "column        class          purpose    retention\nemail         PII-direct     support    365d\nuser_hash     pseudonymous   analytics  730d\nzip, age      quasi-ident.   analytics  730d\norder_total   internal       finance    7y",
  "questions": [
    {
      "prompt": [
        "분석 팀이 email을 해시한 user_hash만 쓰니 '익명 데이터라서 개인정보 규칙이 적용되지 않는다'고 주장한다. 올바른 판단은?",
        "Analytics uses only user_hash (hashed email) and claims it is 'anonymous, so personal-data rules do not apply'. What is the correct judgement?"
      ],
      "choices": [
        [
          "추가 정보로 다시 식별할 수 있는 가명 데이터는 여전히 개인정보로 통제한다",
          "Pseudonymous data that can be re-identified with additional information remains personal data and stays controlled"
        ],
        [
          "해시를 거쳤으면 익명이므로 통제를 해제한다",
          "Hashing makes it anonymous, so controls can be lifted"
        ],
        [
          "해시 알고리즘만 더 강하게 바꾸면 익명이 된다",
          "Switching to a stronger hash makes it anonymous"
        ],
        [
          "보존 기간만 지키면 다른 통제는 필요 없다",
          "Only retention matters; other controls are unnecessary"
        ]
      ],
      "explanation": [
        "email 같은 입력값은 해시해 대조하면 다시 연결될 수 있습니다. 알고리즘을 바꿔도 같은 입력은 같은 해시가 되므로 가명 상태는 그대로입니다.",
        "Inputs such as emails can be hashed and matched to relink records. A stronger algorithm still maps the same input to the same hash, so the data remains pseudonymous."
      ],
      "concept": "pseudonymous-still-personal",
      "reference": "https://eur-lex.europa.eu/eli/reg/2016/679/oj"
    },
    {
      "prompt": [
        "우편번호×나이별 집계 보고서에 count=1인 칸이 여럿 있다. 이름이 없어도 생기는 위험과 조치는?",
        "An aggregate by zip code × age has several cells with count=1. What is the risk even without names, and what is the fix?"
      ],
      "choices": [
        [
          "준식별자 조합으로 개인이 드러나므로 작은 칸을 억제하거나 범주를 넓힌다",
          "Quasi-identifier combinations can single out people, so suppress small cells or coarsen the categories"
        ],
        [
          "이름이 없으므로 그대로 공개해도 된다",
          "No names are present, so publishing as-is is fine"
        ],
        [
          "값을 소수점 둘째 자리로 반올림한다",
          "Round values to two decimal places"
        ],
        [
          "보고서 파일에 비밀번호를 건다",
          "Password-protect the report file"
        ]
      ],
      "explanation": [
        "집계도 칸이 작으면 다른 정보와 결합해 특정인을 찾을 수 있습니다. 개수 값을 반올림해도 1명이라는 사실은 그대로 드러납니다.",
        "Aggregates with small cells can be linked with other data to find a specific person. Rounding the count still reveals that the cell holds one person."
      ],
      "concept": "small-cell-suppression",
      "reference": "https://csrc.nist.gov/pubs/sp/800/188/final"
    },
    {
      "prompt": [
        "Delta 테이블에서 삭제 요청 사용자 행을 DELETE했지만, 이전 버전으로 시간 여행하면 여전히 조회된다. 남은 단계는?",
        "A requested user's rows were DELETEd from a Delta table, yet time travel to an older version still returns them. What step remains?"
      ],
      "choices": [
        [
          "보존 기간이 지난 뒤 VACUUM으로 더는 참조되지 않는 데이터 파일을 물리적으로 제거한다",
          "After the retention period passes, VACUUM to physically remove data files no longer referenced"
        ],
        [
          "DELETE가 실행됐으므로 이미 완전히 삭제됐다",
          "DELETE already removed it completely"
        ],
        [
          "_delta_log 폴더를 직접 지운다",
          "Manually delete the _delta_log folder"
        ],
        [
          "테이블 전체를 DROP하고 다시 만든다",
          "DROP the whole table and recreate it"
        ]
      ],
      "explanation": [
        "DELETE는 새 버전을 만들 뿐이고 옛 파일은 시간 여행용으로 남습니다. _delta_log를 직접 지우면 테이블이 망가집니다.",
        "DELETE writes a new version while old files remain for time travel. Deleting _delta_log by hand corrupts the table."
      ],
      "concept": "delta-vacuum-erasure",
      "reference": "https://docs.delta.io/latest/delta-utility.html#remove-files-no-longer-referenced-by-a-delta-table-vacuum"
    },
    {
      "prompt": [
        "고객지원 목적으로 받은 email 목록으로 마케팅 캠페인을 보내려 한다. 공유 전에 할 결정은?",
        "Marketing wants to send a campaign to emails collected for support. What decision precedes sharing?"
      ],
      "choices": [
        [
          "새 목적이 원래 목적과 양립하는지, 또는 별도 법적 근거나 동의가 있는지 확인한다",
          "Check whether the new purpose is compatible with the original or has its own legal basis or consent"
        ],
        [
          "이미 회사 데이터이므로 바로 공유한다",
          "Share directly, since it is already company data"
        ],
        [
          "email을 소문자로 정규화한 뒤 공유한다",
          "Normalize emails to lowercase, then share"
        ],
        [
          "마케팅 팀 인원이 적으면 공유한다",
          "Share if the marketing team is small"
        ]
      ],
      "explanation": [
        "수집 목적은 이후 사용을 제한합니다. 데이터를 보유하고 있다고 해서 새 목적으로 쓸 권한이 생기지는 않습니다.",
        "The collection purpose limits later use. Holding the data does not grant permission to use it for a new purpose."
      ],
      "concept": "purpose-limitation",
      "reference": "https://eur-lex.europa.eu/eli/reg/2016/679/oj"
    },
    {
      "prompt": [
        "지역 관리자는 자기 지역 행만 봐야 한다. 지금은 대시보드 필터로만 제한해서, SQL 접근 권한이 있으면 전체가 보인다. 적절한 통제는?",
        "Regional managers must see only their region's rows. Today only a dashboard filter restricts them, and SQL access shows everything. Which control fits?"
      ],
      "choices": [
        [
          "데이터베이스에 사용자 속성 기반 행 수준 보안 정책을 건다",
          "Apply a row-level security policy in the database based on user attributes"
        ],
        [
          "대시보드 필터를 숨김 처리한다",
          "Hide the dashboard filter"
        ],
        [
          "지역별 전체 사본 테이블을 수동으로 만든다",
          "Manually create a full copy table per region"
        ],
        [
          "관리자에게 다른 지역은 보지 말라고 공지한다",
          "Tell managers not to look at other regions"
        ]
      ],
      "explanation": [
        "표현 계층 필터는 다른 접근 경로로 우회됩니다. 행 수준 보안은 쿼리 경로와 무관하게 적용되며, 지역별 사본보다 관리 지점이 적습니다.",
        "Presentation-layer filters are bypassed by other access paths. Row-level security applies on every query path and needs less upkeep than per-region copies."
      ],
      "concept": "row-level-security",
      "reference": "https://www.postgresql.org/docs/current/ddl-rowsecurity.html"
    },
    {
      "prompt": [
        "분석가가 email로 두 데이터셋을 조인해야 하지만 원문 email을 볼 필요는 없다. 알맞은 설계는?",
        "Analysts must join two datasets on email but never need to see the raw email. Which design fits?"
      ],
      "choices": [
        [
          "관리되는 비밀키로 만든 결정적 토큰 열을 제공하고 원문 email은 마스킹한다",
          "Provide a deterministic token column made with a managed secret key, and mask the raw email"
        ],
        [
          "행마다 무작위 값으로 바꿔 제공한다",
          "Replace each value with a random one"
        ],
        [
          "email 앞 세 글자만 남긴다",
          "Keep only the first three characters of the email"
        ],
        [
          "원문 email을 그대로 주고 조인 후 지우게 한다",
          "Give the raw email and ask analysts to delete it after joining"
        ]
      ],
      "explanation": [
        "조인하려면 같은 입력이 같은 값이 되어야 하므로 결정적 토큰이 필요합니다. 무작위 값은 조인이 안 되고, 앞 세 글자는 충돌이 잦고 정보도 노출됩니다.",
        "Joining needs the same input to map to the same value, so a deterministic token is required. Random values cannot join, and a three-character prefix collides often and still leaks data."
      ],
      "concept": "deterministic-tokenization-masking",
      "reference": "https://docs.snowflake.com/en/user-guide/security-column-ddm-intro"
    },
    {
      "prompt": [
        "운영 DB에서는 삭제 요청을 처리했지만, 90일 보존 백업에는 그 사용자 데이터가 남아 있다. 설계에서 챙길 것은?",
        "An erasure request was applied to the live DB, but 90-day backups still hold the user's data. What must the design cover?"
      ],
      "choices": [
        [
          "백업을 사용하지 않는 상태로 두고, 복원 시 삭제 기록을 다시 적용하는 절차를 둔다",
          "Keep backups out of use and have a procedure to reapply logged deletions on restore"
        ],
        [
          "모든 백업을 즉시 폐기한다",
          "Destroy all backups immediately"
        ],
        [
          "백업이므로 삭제 요청과 무관하다",
          "Backups are exempt from erasure requests"
        ],
        [
          "백업에서 해당 행만 직접 편집한다",
          "Edit that user's rows directly inside the backup files"
        ]
      ],
      "explanation": [
        "백업에서 즉시 지우기 어렵다면 사용하지 않는 상태로 두고, 복원 시 데이터가 되살아나지 않게 해야 합니다. 백업을 모두 폐기하면 복구 능력을 잃습니다.",
        "If backups cannot be purged immediately, they must stay out of use, and a restore must not resurrect erased data. Destroying all backups sacrifices recoverability."
      ],
      "concept": "erasure-backups-replay",
      "reference": "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-erasure/"
    },
    {
      "prompt": [
        "PII-direct로 분류된 테이블에서 CREATE TABLE AS로 만든 파생 테이블에 분류 표시가 없어 일반 권한으로 열린다. 해결은?",
        "A table derived with CREATE TABLE AS from a PII-direct table has no classification, so it is open under general access. What is the fix?"
      ],
      "choices": [
        [
          "계보를 따라 파생 테이블에 분류를 전파하고, 자동 스캔으로 누락을 찾는다",
          "Propagate classification to derived tables via lineage and use automated scanning to catch gaps"
        ],
        [
          "원본 테이블의 분류를 제거해 일관성을 맞춘다",
          "Remove the source classification to make them consistent"
        ],
        [
          "파생 테이블 이름에 _safe를 붙인다",
          "Append _safe to the derived table's name"
        ],
        [
          "파생 테이블 생성 자체를 금지한다",
          "Forbid creating any derived tables"
        ]
      ],
      "explanation": [
        "분류는 데이터를 따라가야 합니다. 이름 규칙으로는 접근 통제가 생기지 않고, 파생 테이블을 전면 금지하면 정당한 분석도 막힙니다.",
        "Classification must follow the data. A naming convention enforces nothing, and banning all derived tables blocks legitimate analysis."
      ],
      "concept": "classification-propagation",
      "reference": "https://learn.microsoft.com/en-us/purview/data-governance-overview"
    },
    {
      "prompt": [
        "감사인이 '지난 분기 PII 테이블에 실제로 접근한 사람'을 요청했다. 근거로 제출할 것은?",
        "An auditor asks who actually accessed the PII table last quarter. What should be submitted as evidence?"
      ],
      "choices": [
        [
          "보존된 접근 감사 로그에서 기간 내 조회 주체를 추출한다",
          "Extract principals who queried it in that period from retained access audit logs"
        ],
        [
          "현재 부여된 권한 목록을 제출한다",
          "Submit the current list of grants"
        ],
        [
          "팀장에게 기억나는 사용자를 묻는다",
          "Ask team leads which users they remember"
        ],
        [
          "쿼리 비용 보고서를 제출한다",
          "Submit the query cost report"
        ]
      ],
      "explanation": [
        "권한은 접근할 수 있었던 사람이지 실제로 접근한 사람이 아니며, 그 사이 바뀌었을 수도 있습니다. 실제 접근은 감사 로그로만 입증됩니다.",
        "Grants show who could access, not who did, and they may have changed since. Only audit logs prove actual access."
      ],
      "concept": "access-audit-evidence",
      "reference": "https://learn.microsoft.com/en-us/purview/audit-solutions-overview"
    },
    {
      "prompt": [
        "개발자가 버그 재현을 위해 운영 고객 테이블 전체를 개발 환경에 복사했다. 개발 환경에는 운영 접근 통제가 없다. 대안은?",
        "A developer copied the full production customer table into dev to reproduce a bug. Dev lacks production access controls. What is the alternative?"
      ],
      "choices": [
        [
          "재현에 필요한 범위만 마스킹하거나 합성한 데이터로 제공한다",
          "Provide only the needed scope as masked or synthetic data"
        ],
        [
          "개발 환경 접근자를 줄이면 그대로 써도 된다",
          "Keep using it as long as fewer people access dev"
        ],
        [
          "복사본을 압축해 용량을 줄인다",
          "Compress the copy to save space"
        ],
        [
          "작업이 끝나면 지우겠다는 약속을 받는다",
          "Get a promise to delete it after the work"
        ]
      ],
      "explanation": [
        "운영 개인정보가 통제가 약한 환경으로 옮겨진 것 자체가 위험입니다. 최소화하거나 비식별 처리한 데이터라야 재현과 보호를 함께 만족합니다.",
        "Moving production personal data into a weaker environment is itself the risk. Minimized or de-identified data serves reproduction and protection together."
      ],
      "concept": "nonprod-data-minimization",
      "reference": "https://csrc.nist.gov/pubs/sp/800/188/final"
    }
  ]
} satisfies AuthoredLesson;
