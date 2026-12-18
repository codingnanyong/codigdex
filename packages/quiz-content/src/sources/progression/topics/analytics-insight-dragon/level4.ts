import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "통합 분석 검증과 복구: 경계와 실패 조건을 검증한다.",
    "Integrated analytics verification and recovery: Verify boundaries and failure conditions."
  ],
  "example": "fixed window + frozen source → build + tests\nreconcile keys, totals and metric definitions\nbackfill safely → compare → publish with recovery path",
  "questions": [
    {
      "prompt": [
        "최신 결과끼리만 비교했다. 빠진 대조 검증은?",
        "Only latest results were compared. Which reconciliation verification is missing?"
      ],
      "choices": [
        [
          "동일 스냅샷·기간·필터에서 구·신 변환 결과를 대조한다",
          "Compare old and new transforms on identical snapshots, windows and filters"
        ],
        [
          "늦은 수정·삭제·경계 시각·재실행의 반영을 확인한다",
          "Check late updates, deletes, boundary times and rerun behavior"
        ],
        [
          "일대다·다대다·불일치 키에서 행 수와 업무 합계를 대조한다",
          "Reconcile row counts and business totals for one-to-many, many-to-many and unmatched keys"
        ],
        [
          "유효일 직전·직후와 비대상 기간의 불변을 확인한다",
          "Check before and after the effective date and invariance of unaffected windows"
        ]
      ],
      "explanation": [
        "동일 스냅샷·기간·필터에서 구·신 변환 결과를 대조한다. 범위가 다르면 숫자 차이를 코드 결함으로 바로 볼 수 없다",
        "Compare old and new transforms on identical snapshots, windows and filters. Different scopes prevent immediately treating a numerical difference as a code defect"
      ],
      "concept": "analytics-insight-dragon/fixed-scope-reconciliation",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "신규 행만 시험했다. 빠진 증분 경계는?",
        "Only new rows were tested. Which incremental boundary is missing?"
      ],
      "choices": [
        [
          "늦은 수정·삭제·경계 시각·재실행의 반영을 확인한다",
          "Check late updates, deletes, boundary times and rerun behavior"
        ],
        [
          "동일 기간 재실행·중간 중단·겹치는 범위에서 키와 합계를 확인한다",
          "Check keys and totals on reruns, interruptions and overlapping windows"
        ],
        [
          "대상 키 집합·분자·분모·시간·필터를 각각 대조한다",
          "Compare eligible key sets, numerators, denominators, times and filters separately"
        ],
        [
          "전이 소비자·주기 보고서·수동 경로를 사용 증거와 대조한다",
          "Compare transitive consumers, periodic reports and manual paths against usage evidence"
        ]
      ],
      "explanation": [
        "늦은 수정·삭제·경계 시각·재실행의 반영을 확인한다. 증분 조건은 성능뿐 아니라 어떤 변경을 반영하는지 결정한다",
        "Check late updates, deletes, boundary times and rerun behavior. Incremental filters determine which changes are reflected as well as performance"
      ],
      "concept": "analytics-insight-dragon/incremental-processing",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "한 번 성공만 시험했다. 빠진 백필 경계는?",
        "Only one successful backfill was tested. Which backfill boundary is missing?"
      ],
      "choices": [
        [
          "동일 기간 재실행·중간 중단·겹치는 범위에서 키와 합계를 확인한다",
          "Check keys and totals on reruns, interruptions and overlapping windows"
        ],
        [
          "일대다·다대다·불일치 키에서 행 수와 업무 합계를 대조한다",
          "Reconcile row counts and business totals for one-to-many, many-to-many and unmatched keys"
        ],
        [
          "작성 중·교체 순간·실패 시점에 소비자가 완전한 버전만 읽는지 확인한다",
          "Read during construction, swap and failure and check consumers see only complete versions"
        ],
        [
          "이전 데이터 버전·지표·소비자 조회가 함께 회복되는지 확인한다",
          "Verify restoration of the old data version, metrics and consumer reads together"
        ]
      ],
      "explanation": [
        "동일 기간 재실행·중간 중단·겹치는 범위에서 키와 합계를 확인한다. 백필 완료는 재실행 때도 같은 업무 결과를 내는지 확인해야 한다",
        "Check keys and totals on reruns, interruptions and overlapping windows. Backfill verification should check that reruns yield the same business outcome"
      ],
      "concept": "analytics-insight-dragon/safe-backfill",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "일대일 자료만 시험했다. 빠진 조인 경계는?",
        "Only one-to-one data were tested. Which join boundary is missing?"
      ],
      "choices": [
        [
          "일대다·다대다·불일치 키에서 행 수와 업무 합계를 대조한다",
          "Reconcile row counts and business totals for one-to-many, many-to-many and unmatched keys"
        ],
        [
          "대상 키 집합·분자·분모·시간·필터를 각각 대조한다",
          "Compare eligible key sets, numerators, denominators, times and filters separately"
        ],
        [
          "유효일 직전·직후와 비대상 기간의 불변을 확인한다",
          "Check before and after the effective date and invariance of unaffected windows"
        ],
        [
          "늦은 수정·중복·빈 기간·재시도·복구의 결과를 확인한다",
          "Check outcomes for late corrections, duplicates, empty windows, retries and recovery"
        ]
      ],
      "explanation": [
        "일대다·다대다·불일치 키에서 행 수와 업무 합계를 대조한다. 맞는 키로 조인해도 집계 단위가 다르면 금액이 반복될 수 있다",
        "Reconcile row counts and business totals for one-to-many, many-to-many and unmatched keys. Even correct join keys can duplicate amounts when grains differ"
      ],
      "concept": "analytics-insight-dragon/join-multiplication-verification",
      "reference": "https://www.postgresql.org/docs/current/tutorial-join.html"
    },
    {
      "prompt": [
        "최종 비율만 시험했다. 빠진 정의 검증은?",
        "Only the final ratio was tested. Which definition verification is missing?"
      ],
      "choices": [
        [
          "대상 키 집합·분자·분모·시간·필터를 각각 대조한다",
          "Compare eligible key sets, numerators, denominators, times and filters separately"
        ],
        [
          "작성 중·교체 순간·실패 시점에 소비자가 완전한 버전만 읽는지 확인한다",
          "Read during construction, swap and failure and check consumers see only complete versions"
        ],
        [
          "전이 소비자·주기 보고서·수동 경로를 사용 증거와 대조한다",
          "Compare transitive consumers, periodic reports and manual paths against usage evidence"
        ],
        [
          "동일 스냅샷·기간·필터에서 구·신 변환 결과를 대조한다",
          "Compare old and new transforms on identical snapshots, windows and filters"
        ]
      ],
      "explanation": [
        "대상 키 집합·분자·분모·시간·필터를 각각 대조한다. 같은 숫자라도 서로 다른 대상과 계산에서 나올 수 있다",
        "Compare eligible key sets, numerators, denominators, times and filters separately. The same number can arise from different populations and calculations"
      ],
      "concept": "analytics-insight-dragon/metric-definition-regression",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "완료 후만 조회했다. 빠진 발행 경계는?",
        "Only post-completion reads were tested. Which publication boundary is missing?"
      ],
      "choices": [
        [
          "작성 중·교체 순간·실패 시점에 소비자가 완전한 버전만 읽는지 확인한다",
          "Read during construction, swap and failure and check consumers see only complete versions"
        ],
        [
          "유효일 직전·직후와 비대상 기간의 불변을 확인한다",
          "Check before and after the effective date and invariance of unaffected windows"
        ],
        [
          "이전 데이터 버전·지표·소비자 조회가 함께 회복되는지 확인한다",
          "Verify restoration of the old data version, metrics and consumer reads together"
        ],
        [
          "늦은 수정·삭제·경계 시각·재실행의 반영을 확인한다",
          "Check late updates, deletes, boundary times and rerun behavior"
        ]
      ],
      "explanation": [
        "작성 중·교체 순간·실패 시점에 소비자가 완전한 버전만 읽는지 확인한다. 작성 성공과 안전한 소비자 공개는 다른 단계다",
        "Read during construction, swap and failure and check consumers see only complete versions. Successful construction and safe publication are separate stages"
      ],
      "concept": "analytics-insight-dragon/atomic-publication",
      "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    },
    {
      "prompt": [
        "변경 월 내부만 시험했다. 빠진 이력 경계는?",
        "Only interior dates of the changed month were tested. Which history boundary is missing?"
      ],
      "choices": [
        [
          "유효일 직전·직후와 비대상 기간의 불변을 확인한다",
          "Check before and after the effective date and invariance of unaffected windows"
        ],
        [
          "전이 소비자·주기 보고서·수동 경로를 사용 증거와 대조한다",
          "Compare transitive consumers, periodic reports and manual paths against usage evidence"
        ],
        [
          "늦은 수정·중복·빈 기간·재시도·복구의 결과를 확인한다",
          "Check outcomes for late corrections, duplicates, empty windows, retries and recovery"
        ],
        [
          "동일 기간 재실행·중간 중단·겹치는 범위에서 키와 합계를 확인한다",
          "Check keys and totals on reruns, interruptions and overlapping windows"
        ]
      ],
      "explanation": [
        "유효일 직전·직후와 비대상 기간의 불변을 확인한다. 이력 변경의 정확성은 바뀌어야 할 값과 유지돼야 할 값을 함께 본다",
        "Check before and after the effective date and invariance of unaffected windows. Historical correctness includes both intended changes and values that must remain unchanged"
      ],
      "concept": "analytics-insight-dragon/historical-correction-verification",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "직접 의존만 시험했다. 빠진 회귀 경계는?",
        "Only direct dependencies were tested. Which regression boundary is missing?"
      ],
      "choices": [
        [
          "전이 소비자·주기 보고서·수동 경로를 사용 증거와 대조한다",
          "Compare transitive consumers, periodic reports and manual paths against usage evidence"
        ],
        [
          "이전 데이터 버전·지표·소비자 조회가 함께 회복되는지 확인한다",
          "Verify restoration of the old data version, metrics and consumer reads together"
        ],
        [
          "동일 스냅샷·기간·필터에서 구·신 변환 결과를 대조한다",
          "Compare old and new transforms on identical snapshots, windows and filters"
        ],
        [
          "일대다·다대다·불일치 키에서 행 수와 업무 합계를 대조한다",
          "Reconcile row counts and business totals for one-to-many, many-to-many and unmatched keys"
        ]
      ],
      "explanation": [
        "전이 소비자·주기 보고서·수동 경로를 사용 증거와 대조한다. 자동 계보의 수집 범위를 모르면 회귀 범위가 누락될 수 있다",
        "Compare transitive consumers, periodic reports and manual paths against usage evidence. Unknown automated-lineage coverage can cause regression-scope omissions"
      ],
      "concept": "analytics-insight-dragon/lineage-based-regression-scope",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "구 코드 시작만 시험했다. 빠진 복구 검증은?",
        "Only old-code startup was tested. Which recovery verification is missing?"
      ],
      "choices": [
        [
          "이전 데이터 버전·지표·소비자 조회가 함께 회복되는지 확인한다",
          "Verify restoration of the old data version, metrics and consumer reads together"
        ],
        [
          "늦은 수정·중복·빈 기간·재시도·복구의 결과를 확인한다",
          "Check outcomes for late corrections, duplicates, empty windows, retries and recovery"
        ],
        [
          "늦은 수정·삭제·경계 시각·재실행의 반영을 확인한다",
          "Check late updates, deletes, boundary times and rerun behavior"
        ],
        [
          "대상 키 집합·분자·분모·시간·필터를 각각 대조한다",
          "Compare eligible key sets, numerators, denominators, times and filters separately"
        ]
      ],
      "explanation": [
        "이전 데이터 버전·지표·소비자 조회가 함께 회복되는지 확인한다. 분석 복구는 코드뿐 아니라 공개된 자료 상태를 다뤄야 한다",
        "Verify restoration of the old data version, metrics and consumer reads together. Analytics recovery must address published data state as well as code"
      ],
      "concept": "analytics-insight-dragon/analytics-recovery-path",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "평소 데이터만 합격했다. 빠진 출시 경계는?",
        "Only ordinary data passed. Which release boundary is missing?"
      ],
      "choices": [
        [
          "늦은 수정·중복·빈 기간·재시도·복구의 결과를 확인한다",
          "Check outcomes for late corrections, duplicates, empty windows, retries and recovery"
        ],
        [
          "동일 스냅샷·기간·필터에서 구·신 변환 결과를 대조한다",
          "Compare old and new transforms on identical snapshots, windows and filters"
        ],
        [
          "동일 기간 재실행·중간 중단·겹치는 범위에서 키와 합계를 확인한다",
          "Check keys and totals on reruns, interruptions and overlapping windows"
        ],
        [
          "작성 중·교체 순간·실패 시점에 소비자가 완전한 버전만 읽는지 확인한다",
          "Read during construction, swap and failure and check consumers see only complete versions"
        ]
      ],
      "explanation": [
        "늦은 수정·중복·빈 기간·재시도·복구의 결과를 확인한다. 일정 압박도 어떤 증거로 합격했는지 추적할 필요를 없애지 않는다",
        "Check outcomes for late corrections, duplicates, empty windows, retries and recovery. Schedule pressure does not remove the need to trace acceptance evidence"
      ],
      "concept": "analytics-insight-dragon/analytics-release-evidence",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    }
  ]
} satisfies AuthoredLesson;
