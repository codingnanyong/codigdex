import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "데이터 검사와 신선도: 경계와 실패 조건을 검증한다.",
    "Data tests and freshness: Verify boundaries and failure conditions."
  ],
  "example": "unique + not_null + relationships + accepted_values\nfreshness: now - loaded_at <= agreed threshold\ninspect failing rows and affected partitions",
  "questions": [
    {
      "prompt": [
        "정상 키만 시험했다. 빠진 유일성 경계는?",
        "Only distinct keys were tested. Which uniqueness boundary is missing?"
      ],
      "choices": [
        [
          "같은 키의 같은 내용·다른 내용 중복을 넣어 실패 행을 확인한다",
          "Insert same-key duplicates with identical and differing payloads and inspect failing rows"
        ],
        [
          "null·빈 문자열·공백을 업무 정의에 맞춰 구분해 검사한다",
          "Distinguish and test null, empty strings and whitespace under business definitions"
        ],
        [
          "미지 값·대소문자·null을 명시한 정책대로 검사한다",
          "Test unknown values, case differences and nulls under explicit policy"
        ],
        [
          "기간별 예상 파티션·건수·업무 키 집합을 대조한다",
          "Reconcile expected partitions, counts and business-key sets per period"
        ]
      ],
      "explanation": [
        "같은 키의 같은 내용·다른 내용 중복을 넣어 실패 행을 확인한다. 유일성은 열 자료형이나 전체 행 수와 다른 조건이다",
        "Insert same-key duplicates with identical and differing payloads and inspect failing rows. Uniqueness differs from column type or total row count"
      ],
      "concept": "analytics-quality-frog/uniqueness-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "숫자 키만 시험했다. 빠진 필수값 경계는?",
        "Only numeric keys were tested. Which required-value boundary is missing?"
      ],
      "choices": [
        [
          "null·빈 문자열·공백을 업무 정의에 맞춰 구분해 검사한다",
          "Distinguish and test null, empty strings and whitespace under business definitions"
        ],
        [
          "늦은 차원·삭제된 대상·null 참조를 계약에 따라 검사한다",
          "Test late dimensions, deleted targets and null references under the contract"
        ],
        [
          "최소·최대·바깥값·null을 경계 포함 규칙과 대조한다",
          "Check minima, maxima, outside values and nulls against inclusive-boundary rules"
        ],
        [
          "실패 키·기간·원인 후보와 하위 영향 집합을 확인한다",
          "Inspect failing keys, windows, candidate causes and downstream impact sets"
        ]
      ],
      "explanation": [
        "null·빈 문자열·공백을 업무 정의에 맞춰 구분해 검사한다. not-null은 빈 문자열까지 자동 금지하는 규칙은 아니다",
        "Distinguish and test null, empty strings and whitespace under business definitions. Not-null does not automatically prohibit empty strings"
      ],
      "concept": "analytics-quality-frog/not-null-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "동시 적재만 시험했다. 빠진 관계 경계는?",
        "Only simultaneous loading was tested. Which relationship boundary is missing?"
      ],
      "choices": [
        [
          "늦은 차원·삭제된 대상·null 참조를 계약에 따라 검사한다",
          "Test late dimensions, deleted targets and null references under the contract"
        ],
        [
          "미지 값·대소문자·null을 명시한 정책대로 검사한다",
          "Test unknown values, case differences and nulls under explicit policy"
        ],
        [
          "주말 일정·갱신 중단·시계 오차와 경보 임계값을 확인한다",
          "Check weekend schedules, halted updates, clock skew and alert thresholds"
        ],
        [
          "실패·시간 초과·검사 미실행에서 발행 차단과 상태를 확인한다",
          "Check blocking and status for failure, timeout and a skipped required check"
        ]
      ],
      "explanation": [
        "늦은 차원·삭제된 대상·null 참조를 계약에 따라 검사한다. 관계 실패는 대상 누락을 보여 주지만 원인이 삭제인지 지연인지는 따로 조사한다",
        "Test late dimensions, deleted targets and null references under the contract. Relationship failure shows a missing target; deletion versus delay needs separate investigation"
      ],
      "concept": "analytics-quality-frog/relationship-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "알려진 값만 시험했다. 빠진 허용값 경계는?",
        "Only known values were tested. Which accepted-value boundary is missing?"
      ],
      "choices": [
        [
          "미지 값·대소문자·null을 명시한 정책대로 검사한다",
          "Test unknown values, case differences and nulls under explicit policy"
        ],
        [
          "최소·최대·바깥값·null을 경계 포함 규칙과 대조한다",
          "Check minima, maxima, outside values and nulls against inclusive-boundary rules"
        ],
        [
          "기간별 예상 파티션·건수·업무 키 집합을 대조한다",
          "Reconcile expected partitions, counts and business-key sets per period"
        ],
        [
          "과거 결함 사례와 새 합법 사례를 함께 넣어 분리되는지 확인한다",
          "Check that the new rule separates historical defect cases from newly valid cases"
        ]
      ],
      "explanation": [
        "미지 값·대소문자·null을 명시한 정책대로 검사한다. 검사 목록을 늘리는 것만으로 새 범주의 업무 의미가 정의되지는 않는다",
        "Test unknown values, case differences and nulls under explicit policy. Extending an accepted-values list does not define the new category's business meaning"
      ],
      "concept": "analytics-quality-frog/accepted-values-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "중간값만 시험했다. 빠진 범위 경계는?",
        "Only mid-range values were tested. Which range boundary is missing?"
      ],
      "choices": [
        [
          "최소·최대·바깥값·null을 경계 포함 규칙과 대조한다",
          "Check minima, maxima, outside values and nulls against inclusive-boundary rules"
        ],
        [
          "주말 일정·갱신 중단·시계 오차와 경보 임계값을 확인한다",
          "Check weekend schedules, halted updates, clock skew and alert thresholds"
        ],
        [
          "실패 키·기간·원인 후보와 하위 영향 집합을 확인한다",
          "Inspect failing keys, windows, candidate causes and downstream impact sets"
        ],
        [
          "같은 키의 같은 내용·다른 내용 중복을 넣어 실패 행을 확인한다",
          "Insert same-key duplicates with identical and differing payloads and inspect failing rows"
        ]
      ],
      "explanation": [
        "최소·최대·바깥값·null을 경계 포함 규칙과 대조한다. 범위 규칙은 업무 조건을 반영해야 정상 반품을 오류로 보지 않는다",
        "Check minima, maxima, outside values and nulls against inclusive-boundary rules. Ranges must reflect business conditions to avoid treating valid returns as errors"
      ],
      "concept": "analytics-quality-frog/range-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "자주 적재되는 평일만 시험했다. 빠진 신선도 경계는?",
        "Only frequently loaded weekdays were tested. Which freshness boundary is missing?"
      ],
      "choices": [
        [
          "주말 일정·갱신 중단·시계 오차와 경보 임계값을 확인한다",
          "Check weekend schedules, halted updates, clock skew and alert thresholds"
        ],
        [
          "기간별 예상 파티션·건수·업무 키 집합을 대조한다",
          "Reconcile expected partitions, counts and business-key sets per period"
        ],
        [
          "실패·시간 초과·검사 미실행에서 발행 차단과 상태를 확인한다",
          "Check blocking and status for failure, timeout and a skipped required check"
        ],
        [
          "null·빈 문자열·공백을 업무 정의에 맞춰 구분해 검사한다",
          "Distinguish and test null, empty strings and whitespace under business definitions"
        ]
      ],
      "explanation": [
        "주말 일정·갱신 중단·시계 오차와 경보 임계값을 확인한다. 신선도 임계값은 합의된 적재 일정에 맞춰야 한다",
        "Check weekend schedules, halted updates, clock skew and alert thresholds. Freshness thresholds should match the agreed loading schedule"
      ],
      "concept": "analytics-quality-frog/source-freshness",
      "reference": "https://docs.getdbt.com/docs/deploy/source-freshness"
    },
    {
      "prompt": [
        "최신 행만 시험했다. 빠진 완전성 경계는?",
        "Only the latest rows were tested. Which completeness boundary is missing?"
      ],
      "choices": [
        [
          "기간별 예상 파티션·건수·업무 키 집합을 대조한다",
          "Reconcile expected partitions, counts and business-key sets per period"
        ],
        [
          "실패 키·기간·원인 후보와 하위 영향 집합을 확인한다",
          "Inspect failing keys, windows, candidate causes and downstream impact sets"
        ],
        [
          "과거 결함 사례와 새 합법 사례를 함께 넣어 분리되는지 확인한다",
          "Check that the new rule separates historical defect cases from newly valid cases"
        ],
        [
          "늦은 차원·삭제된 대상·null 참조를 계약에 따라 검사한다",
          "Test late dimensions, deleted targets and null references under the contract"
        ]
      ],
      "explanation": [
        "기간별 예상 파티션·건수·업무 키 집합을 대조한다. 건수 차이는 필터·중복·누락을 나눠 조사해야 한다",
        "Reconcile expected partitions, counts and business-key sets per period. Count differences need investigation of filters, duplicates and omissions separately"
      ],
      "concept": "analytics-quality-frog/completeness-reconciliation",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "행 수만 기록했다. 빠진 실패 조사 검증은?",
        "Only failure count was recorded. Which investigation verification is missing?"
      ],
      "choices": [
        [
          "실패 키·기간·원인 후보와 하위 영향 집합을 확인한다",
          "Inspect failing keys, windows, candidate causes and downstream impact sets"
        ],
        [
          "실패·시간 초과·검사 미실행에서 발행 차단과 상태를 확인한다",
          "Check blocking and status for failure, timeout and a skipped required check"
        ],
        [
          "같은 키의 같은 내용·다른 내용 중복을 넣어 실패 행을 확인한다",
          "Insert same-key duplicates with identical and differing payloads and inspect failing rows"
        ],
        [
          "미지 값·대소문자·null을 명시한 정책대로 검사한다",
          "Test unknown values, case differences and nulls under explicit policy"
        ]
      ],
      "explanation": [
        "실패 키·기간·원인 후보와 하위 영향 집합을 확인한다. 작은 실패 건수도 업무 영향이 작다는 뜻은 아니다",
        "Inspect failing keys, windows, candidate causes and downstream impact sets. Few failing rows do not imply little business impact"
      ],
      "concept": "analytics-quality-frog/investigating-failing-rows",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "합격 경로만 시험했다. 빠진 관문 경계는?",
        "Only a passing path was tested. Which gate boundary is missing?"
      ],
      "choices": [
        [
          "실패·시간 초과·검사 미실행에서 발행 차단과 상태를 확인한다",
          "Check blocking and status for failure, timeout and a skipped required check"
        ],
        [
          "과거 결함 사례와 새 합법 사례를 함께 넣어 분리되는지 확인한다",
          "Check that the new rule separates historical defect cases from newly valid cases"
        ],
        [
          "null·빈 문자열·공백을 업무 정의에 맞춰 구분해 검사한다",
          "Distinguish and test null, empty strings and whitespace under business definitions"
        ],
        [
          "최소·최대·바깥값·null을 경계 포함 규칙과 대조한다",
          "Check minima, maxima, outside values and nulls against inclusive-boundary rules"
        ]
      ],
      "explanation": [
        "실패·시간 초과·검사 미실행에서 발행 차단과 상태를 확인한다. 검사 존재 자체가 관문의 집행을 뜻하지 않는다",
        "Check blocking and status for failure, timeout and a skipped required check. Having a test does not mean its gate is enforced"
      ],
      "concept": "analytics-quality-frog/data-quality-gate",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "새 규칙은 정상 사례만 시험했다. 빠진 변경 검증은?",
        "The new rule was tested only on valid examples. Which change verification is missing?"
      ],
      "choices": [
        [
          "과거 결함 사례와 새 합법 사례를 함께 넣어 분리되는지 확인한다",
          "Check that the new rule separates historical defect cases from newly valid cases"
        ],
        [
          "같은 키의 같은 내용·다른 내용 중복을 넣어 실패 행을 확인한다",
          "Insert same-key duplicates with identical and differing payloads and inspect failing rows"
        ],
        [
          "늦은 차원·삭제된 대상·null 참조를 계약에 따라 검사한다",
          "Test late dimensions, deleted targets and null references under the contract"
        ],
        [
          "주말 일정·갱신 중단·시계 오차와 경보 임계값을 확인한다",
          "Check weekend schedules, halted updates, clock skew and alert thresholds"
        ]
      ],
      "explanation": [
        "과거 결함 사례와 새 합법 사례를 함께 넣어 분리되는지 확인한다. 검사 완화는 검증할 요구 변경이지 품질 해결 그 자체가 아니다",
        "Check that the new rule separates historical defect cases from newly valid cases. Relaxing a check is a requirement change to verify, not inherently a quality fix"
      ],
      "concept": "analytics-quality-frog/changing-a-quality-rule",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    }
  ]
} satisfies AuthoredLesson;
