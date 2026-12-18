import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "통합 분석 검증과 복구: 제약을 통합하고 실행·검증 계획을 고른다.",
    "Integrated analytics verification and recovery: Combine constraints into an action and verification plan."
  ],
  "example": "fixed window + frozen source → build + tests\nreconcile keys, totals and metric definitions\nbackfill safely → compare → publish with recovery path",
  "questions": [
    {
      "prompt": [
        "실시간 원천은 계속 변하고 변경 효과를 알아야 한다. 계획은?",
        "The live source keeps changing and the change's effect must be measured. Which plan fits?"
      ],
      "choices": [
        [
          "비교용 입력을 동결해 병행 계산하고 키·합계·정의 차이를 분리 검증한다",
          "Freeze comparison input, compute in parallel and verify key, total and definition differences separately"
        ],
        [
          "변경 감지나 영향 기간 재처리를 설계하고 전체 기준 계산과 표본 기간을 대조한다",
          "Design change detection or affected-window replay and compare sampled windows with full-reference computation"
        ],
        [
          "공통 단위로 선집계하거나 안전한 연결을 설계하고 다중성·누락·합계를 검증한다",
          "Preaggregate to a shared grain or design a safe link and verify multiplicity, omissions and totals"
        ],
        [
          "정정·조정 정책과 범위를 정하고 마감 전후·비대상 기간을 원장과 대조한다",
          "Define correction and adjustment policy and scope and reconcile open, closed and unaffected periods with the ledger"
        ]
      ],
      "explanation": [
        "비교용 입력을 동결해 병행 계산하고 키·합계·정의 차이를 분리 검증한다. 범위가 다르면 숫자 차이를 코드 결함으로 바로 볼 수 없다",
        "Freeze comparison input, compute in parallel and verify key, total and definition differences separately. Different scopes prevent immediately treating a numerical difference as a code defect"
      ],
      "concept": "analytics-insight-dragon/fixed-scope-reconciliation",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "오래된 수정이 자주 오고 전체 재계산은 비싸다. 계획은?",
        "Old corrections are frequent and full recomputation is expensive. Which plan fits?"
      ],
      "choices": [
        [
          "변경 감지나 영향 기간 재처리를 설계하고 전체 기준 계산과 표본 기간을 대조한다",
          "Design change detection or affected-window replay and compare sampled windows with full-reference computation"
        ],
        [
          "고정 기간과 멱등 대체·병합을 정하고 중단 후 재실행 결과를 기준과 대조한다",
          "Define the fixed window and idempotent replace or merge and compare interrupted-rerun results with a reference"
        ],
        [
          "병행 산출과 정의 버전을 제공하고 같은 기간의 차이를 설명·검증한다",
          "Publish parallel values and definition versions and explain and verify differences over a common period"
        ],
        [
          "사용 로그·담당자 조사로 범위를 보완하고 대표 월말 입력을 재생해 보고서를 대조한다",
          "Supplement scope using usage logs and owners and reconcile reports by replaying representative month-end inputs"
        ]
      ],
      "explanation": [
        "변경 감지나 영향 기간 재처리를 설계하고 전체 기준 계산과 표본 기간을 대조한다. 증분 조건은 성능뿐 아니라 어떤 변경을 반영하는지 결정한다",
        "Design change detection or affected-window replay and compare sampled windows with full-reference computation. Incremental filters determine which changes are reflected as well as performance"
      ],
      "concept": "analytics-insight-dragon/incremental-processing",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "과거 한 달 수정과 재시작 가능성이 필요하다. 계획은?",
        "One historical month must be corrected with restart capability. Which plan fits?"
      ],
      "choices": [
        [
          "고정 기간과 멱등 대체·병합을 정하고 중단 후 재실행 결과를 기준과 대조한다",
          "Define the fixed window and idempotent replace or merge and compare interrupted-rerun results with a reference"
        ],
        [
          "공통 단위로 선집계하거나 안전한 연결을 설계하고 다중성·누락·합계를 검증한다",
          "Preaggregate to a shared grain or design a safe link and verify multiplicity, omissions and totals"
        ],
        [
          "별도 버전에 작성·검증 후 원자적 전환을 적용하고 동시 조회·실패를 시험한다",
          "Build and verify a separate version, switch atomically and test concurrent reads and failures"
        ],
        [
          "원천을 보존하고 검증 스냅샷으로 공개를 복구한 뒤 고정 범위 재처리·합계를 대조한다",
          "Preserve sources, restore publication to a verified snapshot, then reconcile fixed-scope replay and totals"
        ]
      ],
      "explanation": [
        "고정 기간과 멱등 대체·병합을 정하고 중단 후 재실행 결과를 기준과 대조한다. 백필 완료는 재실행 때도 같은 업무 결과를 내는지 확인해야 한다",
        "Define the fixed window and idempotent replace or merge and compare interrupted-rerun results with a reference. Backfill verification should check that reruns yield the same business outcome"
      ],
      "concept": "analytics-insight-dragon/safe-backfill",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "서로 다른 단위의 사실 테이블을 연결해야 한다. 계획은?",
        "Fact tables with different grains must be combined. Which plan fits?"
      ],
      "choices": [
        [
          "공통 단위로 선집계하거나 안전한 연결을 설계하고 다중성·누락·합계를 검증한다",
          "Preaggregate to a shared grain or design a safe link and verify multiplicity, omissions and totals"
        ],
        [
          "병행 산출과 정의 버전을 제공하고 같은 기간의 차이를 설명·검증한다",
          "Publish parallel values and definition versions and explain and verify differences over a common period"
        ],
        [
          "정정·조정 정책과 범위를 정하고 마감 전후·비대상 기간을 원장과 대조한다",
          "Define correction and adjustment policy and scope and reconcile open, closed and unaffected periods with the ledger"
        ],
        [
          "위험 기반 범위를 고정해 필수 관문·대표 대조·복구 리허설을 통과한 뒤 단계 발행한다",
          "Fix risk-based scope, pass required gates, representative reconciliation and recovery rehearsal, then publish in stages"
        ]
      ],
      "explanation": [
        "공통 단위로 선집계하거나 안전한 연결을 설계하고 다중성·누락·합계를 검증한다. 맞는 키로 조인해도 집계 단위가 다르면 금액이 반복될 수 있다",
        "Preaggregate to a shared grain or design a safe link and verify multiplicity, omissions and totals. Even correct join keys can duplicate amounts when grains differ"
      ],
      "concept": "analytics-insight-dragon/join-multiplication-verification",
      "reference": "https://www.postgresql.org/docs/current/tutorial-join.html"
    },
    {
      "prompt": [
        "새 정의를 도입하며 추세 해석도 유지해야 한다. 계획은?",
        "A new definition must launch while trends remain interpretable. Which plan fits?"
      ],
      "choices": [
        [
          "병행 산출과 정의 버전을 제공하고 같은 기간의 차이를 설명·검증한다",
          "Publish parallel values and definition versions and explain and verify differences over a common period"
        ],
        [
          "별도 버전에 작성·검증 후 원자적 전환을 적용하고 동시 조회·실패를 시험한다",
          "Build and verify a separate version, switch atomically and test concurrent reads and failures"
        ],
        [
          "사용 로그·담당자 조사로 범위를 보완하고 대표 월말 입력을 재생해 보고서를 대조한다",
          "Supplement scope using usage logs and owners and reconcile reports by replaying representative month-end inputs"
        ],
        [
          "비교용 입력을 동결해 병행 계산하고 키·합계·정의 차이를 분리 검증한다",
          "Freeze comparison input, compute in parallel and verify key, total and definition differences separately"
        ]
      ],
      "explanation": [
        "병행 산출과 정의 버전을 제공하고 같은 기간의 차이를 설명·검증한다. 같은 숫자라도 서로 다른 대상과 계산에서 나올 수 있다",
        "Publish parallel values and definition versions and explain and verify differences over a common period. The same number can arise from different populations and calculations"
      ],
      "concept": "analytics-insight-dragon/metric-definition-regression",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "큰 모델 작성은 오래 걸리고 보고서는 계속 열려야 한다. 계획은?",
        "A large model builds slowly and reports must stay available. Which plan fits?"
      ],
      "choices": [
        [
          "별도 버전에 작성·검증 후 원자적 전환을 적용하고 동시 조회·실패를 시험한다",
          "Build and verify a separate version, switch atomically and test concurrent reads and failures"
        ],
        [
          "정정·조정 정책과 범위를 정하고 마감 전후·비대상 기간을 원장과 대조한다",
          "Define correction and adjustment policy and scope and reconcile open, closed and unaffected periods with the ledger"
        ],
        [
          "원천을 보존하고 검증 스냅샷으로 공개를 복구한 뒤 고정 범위 재처리·합계를 대조한다",
          "Preserve sources, restore publication to a verified snapshot, then reconcile fixed-scope replay and totals"
        ],
        [
          "변경 감지나 영향 기간 재처리를 설계하고 전체 기준 계산과 표본 기간을 대조한다",
          "Design change detection or affected-window replay and compare sampled windows with full-reference computation"
        ]
      ],
      "explanation": [
        "별도 버전에 작성·검증 후 원자적 전환을 적용하고 동시 조회·실패를 시험한다. 작성 성공과 안전한 소비자 공개는 다른 단계다",
        "Build and verify a separate version, switch atomically and test concurrent reads and failures. Successful construction and safe publication are separate stages"
      ],
      "concept": "analytics-insight-dragon/atomic-publication",
      "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    },
    {
      "prompt": [
        "정정은 필요하지만 마감 기간은 보존해야 한다. 계획은?",
        "Corrections are needed while closed periods must be preserved. Which plan fits?"
      ],
      "choices": [
        [
          "정정·조정 정책과 범위를 정하고 마감 전후·비대상 기간을 원장과 대조한다",
          "Define correction and adjustment policy and scope and reconcile open, closed and unaffected periods with the ledger"
        ],
        [
          "사용 로그·담당자 조사로 범위를 보완하고 대표 월말 입력을 재생해 보고서를 대조한다",
          "Supplement scope using usage logs and owners and reconcile reports by replaying representative month-end inputs"
        ],
        [
          "위험 기반 범위를 고정해 필수 관문·대표 대조·복구 리허설을 통과한 뒤 단계 발행한다",
          "Fix risk-based scope, pass required gates, representative reconciliation and recovery rehearsal, then publish in stages"
        ],
        [
          "고정 기간과 멱등 대체·병합을 정하고 중단 후 재실행 결과를 기준과 대조한다",
          "Define the fixed window and idempotent replace or merge and compare interrupted-rerun results with a reference"
        ]
      ],
      "explanation": [
        "정정·조정 정책과 범위를 정하고 마감 전후·비대상 기간을 원장과 대조한다. 이력 변경의 정확성은 바뀌어야 할 값과 유지돼야 할 값을 함께 본다",
        "Define correction and adjustment policy and scope and reconcile open, closed and unaffected periods with the ledger. Historical correctness includes both intended changes and values that must remain unchanged"
      ],
      "concept": "analytics-insight-dragon/historical-correction-verification",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "계보가 부분적이고 월말 보고서가 중요하다. 계획은?",
        "Lineage is partial and month-end reporting is critical. Which plan fits?"
      ],
      "choices": [
        [
          "사용 로그·담당자 조사로 범위를 보완하고 대표 월말 입력을 재생해 보고서를 대조한다",
          "Supplement scope using usage logs and owners and reconcile reports by replaying representative month-end inputs"
        ],
        [
          "원천을 보존하고 검증 스냅샷으로 공개를 복구한 뒤 고정 범위 재처리·합계를 대조한다",
          "Preserve sources, restore publication to a verified snapshot, then reconcile fixed-scope replay and totals"
        ],
        [
          "비교용 입력을 동결해 병행 계산하고 키·합계·정의 차이를 분리 검증한다",
          "Freeze comparison input, compute in parallel and verify key, total and definition differences separately"
        ],
        [
          "공통 단위로 선집계하거나 안전한 연결을 설계하고 다중성·누락·합계를 검증한다",
          "Preaggregate to a shared grain or design a safe link and verify multiplicity, omissions and totals"
        ]
      ],
      "explanation": [
        "사용 로그·담당자 조사로 범위를 보완하고 대표 월말 입력을 재생해 보고서를 대조한다. 자동 계보의 수집 범위를 모르면 회귀 범위가 누락될 수 있다",
        "Supplement scope using usage logs and owners and reconcile reports by replaying representative month-end inputs. Unknown automated-lineage coverage can cause regression-scope omissions"
      ],
      "concept": "analytics-insight-dragon/lineage-based-regression-scope",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "오류 발행을 되돌리되 이후 정상 입력은 잃으면 안 된다. 계획은?",
        "A faulty publication must roll back without losing later valid inputs. Which plan fits?"
      ],
      "choices": [
        [
          "원천을 보존하고 검증 스냅샷으로 공개를 복구한 뒤 고정 범위 재처리·합계를 대조한다",
          "Preserve sources, restore publication to a verified snapshot, then reconcile fixed-scope replay and totals"
        ],
        [
          "위험 기반 범위를 고정해 필수 관문·대표 대조·복구 리허설을 통과한 뒤 단계 발행한다",
          "Fix risk-based scope, pass required gates, representative reconciliation and recovery rehearsal, then publish in stages"
        ],
        [
          "변경 감지나 영향 기간 재처리를 설계하고 전체 기준 계산과 표본 기간을 대조한다",
          "Design change detection or affected-window replay and compare sampled windows with full-reference computation"
        ],
        [
          "병행 산출과 정의 버전을 제공하고 같은 기간의 차이를 설명·검증한다",
          "Publish parallel values and definition versions and explain and verify differences over a common period"
        ]
      ],
      "explanation": [
        "원천을 보존하고 검증 스냅샷으로 공개를 복구한 뒤 고정 범위 재처리·합계를 대조한다. 분석 복구는 코드뿐 아니라 공개된 자료 상태를 다뤄야 한다",
        "Preserve sources, restore publication to a verified snapshot, then reconcile fixed-scope replay and totals. Analytics recovery must address published data state as well as code"
      ],
      "concept": "analytics-insight-dragon/analytics-recovery-path",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "마감이 가깝고 큰 변경을 출시해야 한다. 계획은?",
        "A large change is due near financial close. Which plan fits?"
      ],
      "choices": [
        [
          "위험 기반 범위를 고정해 필수 관문·대표 대조·복구 리허설을 통과한 뒤 단계 발행한다",
          "Fix risk-based scope, pass required gates, representative reconciliation and recovery rehearsal, then publish in stages"
        ],
        [
          "비교용 입력을 동결해 병행 계산하고 키·합계·정의 차이를 분리 검증한다",
          "Freeze comparison input, compute in parallel and verify key, total and definition differences separately"
        ],
        [
          "고정 기간과 멱등 대체·병합을 정하고 중단 후 재실행 결과를 기준과 대조한다",
          "Define the fixed window and idempotent replace or merge and compare interrupted-rerun results with a reference"
        ],
        [
          "별도 버전에 작성·검증 후 원자적 전환을 적용하고 동시 조회·실패를 시험한다",
          "Build and verify a separate version, switch atomically and test concurrent reads and failures"
        ]
      ],
      "explanation": [
        "위험 기반 범위를 고정해 필수 관문·대표 대조·복구 리허설을 통과한 뒤 단계 발행한다. 일정 압박도 어떤 증거로 합격했는지 추적할 필요를 없애지 않는다",
        "Fix risk-based scope, pass required gates, representative reconciliation and recovery rehearsal, then publish in stages. Schedule pressure does not remove the need to trace acceptance evidence"
      ],
      "concept": "analytics-insight-dragon/analytics-release-evidence",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    }
  ]
} satisfies AuthoredLesson;
