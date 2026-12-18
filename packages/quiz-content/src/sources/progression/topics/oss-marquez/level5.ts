import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "수집 범위, 신뢰도, 환경 분리, 거버넌스 같은 여러 제약을 함께 고려해 Marquez 활용 계획을 고르고 검증 방법까지 정한다.",
    "Weigh constraints such as coverage, trust, environment isolation and governance to choose an actionable Marquez plan, including how to verify it."
  ],
  "example": "Constraint: 40 pipelines, 2 teams, prod + staging\nGoal: trustworthy change-impact checks before schema changes\nCheck: shared dataset resolves to ONE node; impact query reaches all known consumers",
  "questions": [
    {
      "prompt": [
        "파이프라인 40개에 계보 수집을 도입하고, 변경 영향 판단에 쓸 만큼 신뢰할 수 있어야 한다. 가장 실행 가능한 계획은?",
        "You are adding lineage to 40 pipelines and must trust it for impact decisions. Which plan is most actionable?"
      ],
      "choices": [
        [
          "핵심 사슬 하나부터 연동해 이름 규칙을 맞추고, 그래프 연결을 검증한 뒤 확장한다",
          "Instrument one critical chain, align naming, verify its graph links, then expand"
        ],
        [
          "40개를 한 번에 켜고 그래프를 그대로 믿는다",
          "Enable all 40 at once and trust the graph as-is"
        ],
        [
          "UI에서 계보를 손으로 그려 보완한다",
          "Fill gaps by drawing lineage by hand in the UI"
        ],
        [
          "최종 결과 테이블의 이벤트만 수집한다",
          "Collect events only for final output tables"
        ]
      ],
      "explanation": [
        "이름이 맞지 않으면 그래프가 조용히 끊긴다. 작은 범위에서 연결을 검증한 뒤 넓혀야 신뢰를 얻는다. 최종 테이블만으로는 상류가 남지 않는다.",
        "Naming mismatches silently break graphs, so verify links on a small scope before widening. Final tables alone leave no upstream."
      ],
      "concept": "incremental-rollout",
      "reference": "https://openlineage.io/docs/spec/naming"
    },
    {
      "prompt": [
        "orders.amount 열 이름을 바꾸려 한다. 영향 받는 결과를 빠짐없이 알려야 하고, 일부 소비자는 연동되지 않았다. 계획은?",
        "You will rename column orders.amount. You must notify every affected output, but some consumers are uninstrumented. What is the plan?"
      ],
      "choices": [
        [
          "충분한 depth로 하류를 조회하고 가능한 곳은 열 계보를 확인하며, 연동되지 않은 소비자는 '미확인'으로 따로 담당자에게 알린다",
          "Query downstream with enough depth, check column lineage where present, and flag uninstrumented consumers as unknown to owners"
        ],
        [
          "depth=1 하류만 보고 알린다",
          "Notify based only on depth=1 downstream"
        ],
        [
          "그래프에 하류가 없으면 영향이 없다고 결론 낸다",
          "Conclude no impact wherever the graph shows none"
        ],
        [
          "orders의 상류를 조회해 영향 범위를 정한다",
          "Use orders' upstream to define the impact"
        ]
      ],
      "explanation": [
        "영향은 하류 방향이고 여러 단계일 수 있다. 그래프가 비어 있다고 안전한 것은 아니므로, 미연동 영역은 따로 관리해야 한다.",
        "Impact flows downstream across many hops. An empty graph is not proof of safety, so uninstrumented areas need separate handling."
      ],
      "concept": "change-impact-plan",
      "reference": "https://openlineage.io/docs/spec/facets/dataset-facets/column_lineage_facet"
    },
    {
      "prompt": [
        "mart.daily 값이 오늘부터 틀렸다. 근본 원인을 찾으려 Marquez로 조사 순서를 정한다면?",
        "mart.daily has been wrong since today. Using Marquez, what investigation order finds the root cause?"
      ],
      "choices": [
        [
          "현재 버전을 만든 실행을 찾고, 그 입력 버전을 어제 실행과 비교하며 실행 패싯의 오류를 본다",
          "Find the run that made the current version, compare its input versions with yesterday's run, and check run facets for errors"
        ],
        [
          "mart.daily의 태그부터 바꾼다",
          "Start by changing mart.daily's tags"
        ],
        [
          "하류 대시보드 목록만 확인한다",
          "Review only the list of downstream dashboards"
        ],
        [
          "작업 이름을 바꿔 새 기록을 시작한다",
          "Rename the job to start a fresh history"
        ]
      ],
      "explanation": [
        "버전과 생성 실행이 '무엇이 바뀌었나'를 좁혀 준다. 하류 목록은 영향 범위일 뿐 원인이 아니며, 이름을 바꾸면 기록이 끊긴다.",
        "Versions and their creating runs narrow down what changed. Downstream lists show impact, not cause, and renaming breaks history."
      ],
      "concept": "incident-triage",
      "reference": "https://marquezproject.github.io/marquez/openapi.html"
    },
    {
      "prompt": [
        "prod와 staging 이벤트를 한 Marquez로 보낸다. prod 영향 분석은 깨끗해야 하고 staging 테스트도 남겨야 한다. 어떤 설계와 검증을 고를까?",
        "prod and staging both send events to one Marquez. prod impact analysis must stay clean and staging tests must remain. Which design and check?"
      ],
      "choices": [
        [
          "환경별 작업 네임스페이스와 실제 데이터 원천 네임스페이스로 분리하고, prod 노드에서 staging 노드로 가는 연결이 없는지 확인한다",
          "Separate job namespaces per environment and keep real source namespaces, then verify no edge links prod nodes to staging nodes"
        ],
        [
          "같은 네임스페이스에 두고 태그로만 구분한다",
          "Keep one namespace and distinguish only by tags"
        ],
        [
          "staging 계보 수집을 꺼 버린다",
          "Turn off staging lineage entirely"
        ],
        [
          "이벤트 시각대로 prod와 staging을 구분한다",
          "Distinguish prod from staging by event time"
        ]
      ],
      "explanation": [
        "식별자는 네임스페이스로 분리되므로 그래프가 섞이지 않는다. 태그는 연결을 나누지 못하고, 수집을 끄면 staging 테스트가 사라진다.",
        "Identity is separated by namespace, so graphs do not mix. Tags do not split edges, and turning staging off loses its tests."
      ],
      "concept": "multi-environment-design",
      "reference": "https://openlineage.io/docs/spec/naming"
    },
    {
      "prompt": [
        "개인정보가 든 customers에서 파생된 데이터셋을 모두 찾아 관리해야 한다. Marquez 기능을 조합한 계획은?",
        "You must find and govern every dataset derived from customers, which holds personal data. Which plan combines Marquez features?"
      ],
      "choices": [
        [
          "customers에 PII 태그를 달고 하류 계보로 파생 데이터셋을 찾은 뒤, 열 계보로 실제 개인정보 열이 이어지는지 확인한다",
          "Tag customers as PII, find derived datasets via downstream lineage, and confirm with column lineage whether personal fields flow through"
        ],
        [
          "태그가 하류에 자동 전파된다고 보고 customers에만 태그를 단다",
          "Tag only customers and assume the tag propagates downstream"
        ],
        [
          "customers의 상류만 검사한다",
          "Inspect only customers' upstream"
        ],
        [
          "이름에 customer가 들어간 데이터셋만 검색한다",
          "Search only datasets whose names contain customer"
        ]
      ],
      "explanation": [
        "태그 자동 전파에 의존하지 말고, 하류 계보로 대상을 찾은 뒤 열 단위로 확인해야 한다. 이름 검색은 파생 테이블을 놓친다.",
        "Do not rely on automatic tag propagation; use downstream lineage to find candidates and column lineage to confirm. Name searches miss derived tables."
      ],
      "concept": "pii-governance",
      "reference": "https://marquezproject.github.io/marquez/openapi.html"
    },
    {
      "prompt": [
        "Marquez가 잠시 멈춰도 데이터 작업은 계속 돌아야 하고, 계보 누락은 알아차려야 한다. 어떤 운영 방침이 맞을까?",
        "Data jobs must keep running if Marquez is briefly down, and lineage gaps must still be noticed. Which operating policy fits?"
      ],
      "choices": [
        [
          "계보 전송 실패로 작업을 실패시키지 않고, 실패를 기록·알림하며, 예정된 실행 수와 Marquez의 실행 수를 대조한다",
          "Do not fail jobs on emit errors; log and alert them, and reconcile scheduled runs against runs in Marquez"
        ],
        [
          "Marquez에 닿지 못하면 데이터 작업도 실패시킨다",
          "Fail the data job whenever Marquez is unreachable"
        ],
        [
          "전송 실패를 조용히 무시한다",
          "Silently ignore emit failures"
        ],
        [
          "Marquez가 복구될 때까지 모든 작업을 멈춘다",
          "Pause all jobs until Marquez recovers"
        ]
      ],
      "explanation": [
        "계보는 관측 정보라 업무 데이터를 막으면 안 된다. 그렇다고 무시하면 누락을 모르므로, 알림과 대조로 빈틈을 찾아야 한다.",
        "Lineage is observability and should not block business data. Ignoring failures hides gaps, so alerting and reconciliation catch them."
      ],
      "concept": "emit-failure-policy",
      "reference": "https://openlineage.io/docs/client/python"
    },
    {
      "prompt": [
        "지난 30일을 백필하면서 날짜별로 어떤 실행이 어느 논리 날짜를 처리했는지 남겨야 한다. 계획과 검증은?",
        "You backfill 30 days and must record which run handled which logical date. What is the plan and check?"
      ],
      "choices": [
        [
          "날짜마다 새 runId와 nominalTime 패싯을 보내고, 작업의 실행 목록에서 30개 실행과 각 논리 날짜를 확인한다",
          "Send a new runId and a nominalTime facet per date, then confirm 30 runs with their logical dates in the job's run list"
        ],
        [
          "30일을 runId 하나로 묶어 보낸다",
          "Send all 30 days under a single runId"
        ],
        [
          "eventTime을 과거 날짜로 바꿔 논리 날짜를 표시한다",
          "Fake eventTime as past dates to show the logical date"
        ],
        [
          "날짜마다 작업 이름을 다르게 만든다",
          "Create a differently named job per date"
        ]
      ],
      "explanation": [
        "실행마다 runId가 달라야 구분되고, 논리 날짜는 nominalTime 패싯이 담당한다. eventTime은 실제로 일어난 시각이며, 작업 이름을 바꾸면 기록이 흩어진다.",
        "Each run needs its own runId, and nominalTime carries the logical date. eventTime is when things happened, and renaming jobs scatters history."
      ],
      "concept": "backfill-nominal-time",
      "reference": "https://openlineage.io/docs/spec/facets/run-facets/nominal_time"
    },
    {
      "prompt": [
        "mart.daily가 평소보다 2시간 늦게 준비된다. 상류 작업 6개 중 어느 단계가 느려졌는지 Marquez로 찾는 계획은?",
        "mart.daily is ready 2 hours later than usual. How do you use Marquez to find which of 6 upstream jobs slowed down?"
      ],
      "choices": [
        [
          "상류 계보로 6개 작업을 확인하고 각 작업의 최근 실행 시간을 평소 실행과 비교한다",
          "Use upstream lineage to list the 6 jobs and compare each job's recent run durations with its usual runs"
        ],
        [
          "mart.daily를 쓰는 마지막 작업만 본다",
          "Look only at the final job writing mart.daily"
        ],
        [
          "하류 소비자 수가 늘었는지 본다",
          "Check whether downstream consumers increased"
        ],
        [
          "데이터셋 스키마의 열 수를 비교한다",
          "Compare the column counts in dataset schemas"
        ]
      ],
      "explanation": [
        "지연은 사슬의 어느 단계에서든 생길 수 있다. 상류 작업들의 실행 기록을 각각 비교해야 원인 단계를 증거로 찾는다.",
        "Delay can start at any step in the chain. Comparing each upstream job's run history locates the slow step with evidence."
      ],
      "concept": "latency-root-cause",
      "reference": "https://marquezproject.github.io/marquez/openapi.html"
    },
    {
      "prompt": [
        "어떤 코드 변경 뒤부터 결과가 달라졌는지 알고 싶다. 아직 이벤트에는 코드 정보가 없다. 무엇을 추가하고 어떻게 확인할까?",
        "You need to know which code change altered an output. Events carry no code details yet. What do you add, and how do you check?"
      ],
      "choices": [
        [
          "sql·sourceCodeLocation 작업 패싯을 보내고, 결과가 바뀐 시점의 작업 버전과 실행을 비교한다",
          "Emit sql and sourceCodeLocation job facets, then compare job versions and runs around when the output changed"
        ],
        [
          "작업 설명란에 변경 내용을 손으로 적는다",
          "Write change notes into the job description by hand"
        ],
        [
          "매 배포마다 네임스페이스를 새로 만든다",
          "Create a new namespace for every deploy"
        ],
        [
          "출력 데이터셋에 날짜 태그를 단다",
          "Tag the output dataset with dates"
        ]
      ],
      "explanation": [
        "코드 관련 패싯이 있어야 실행이 어떤 코드로 돌았는지 기록되고 버전으로 비교할 수 있다. 네임스페이스를 새로 만들면 계보가 끊긴다.",
        "Code facets record what code each run used, so versions can be compared. New namespaces per deploy would break lineage."
      ],
      "concept": "code-change-correlation",
      "reference": "https://openlineage.io/docs/spec/facets/"
    },
    {
      "prompt": [
        "가정: 이 Marquez 배포에는 인증 계층이 없다. 다른 팀 대시보드에서 계보를 보여 주고 싶다. 안전한 노출 계획은?",
        "Assume this Marquez deployment has no authentication layer. You want other teams to see lineage. What is a safe exposure plan?"
      ],
      "choices": [
        [
          "API·UI를 내부망에 두거나 인증 프록시 뒤에 두고, 외부에서 POST /api/v1/lineage가 막히는지 확인한다",
          "Keep the API and UI on a private network or behind an authenticating proxy, and verify external POST /api/v1/lineage is blocked"
        ],
        [
          "API를 공개 인터넷에 열고 URL을 비밀로 한다",
          "Expose the API publicly and keep the URL secret"
        ],
        [
          "UI만 공개하면 API 쓰기는 자동으로 막힌다",
          "Publish only the UI; API writes are then blocked automatically"
        ],
        [
          "읽기만 하므로 보호가 필요 없다",
          "No protection needed, since others only read"
        ]
      ],
      "explanation": [
        "인증이 없으면 누구나 이벤트를 써서 계보를 오염시킬 수 있다. 외부에서 쓰기 경로가 막혔는지 직접 확인해야 한다.",
        "Without authentication, anyone can write events and pollute lineage. Directly verify that the write path is blocked from outside."
      ],
      "concept": "secure-exposure",
      "reference": "https://github.com/MarquezProject/marquez"
    }
  ]
} satisfies AuthoredLesson;
