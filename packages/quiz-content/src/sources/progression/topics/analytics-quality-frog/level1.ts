import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "데이터 검사와 신선도: 기본 역할을 구분한다.",
    "Data tests and freshness: Distinguish basic roles."
  ],
  "example": "unique + not_null + relationships + accepted_values\nfreshness: now - loaded_at <= agreed threshold\ninspect failing rows and affected partitions",
  "questions": [
    {
      "prompt": [
        "유일성 검사의 역할은?",
        "What is the role of a uniqueness test?"
      ],
      "choices": [
        [
          "키 중복을 찾아낸다",
          "Detect duplicate keys"
        ],
        [
          "필수 열의 null을 찾아낸다",
          "Detect nulls in required columns"
        ],
        [
          "열의 값이 정한 범주에 속하는지 검사한다",
          "Check that values belong to defined categories"
        ],
        [
          "예상 범위의 레코드가 모두 도착했는지 본다",
          "Check whether the expected scope of records arrived"
        ]
      ],
      "explanation": [
        "키 중복을 찾아낸다. 유일성은 열 자료형이나 전체 행 수와 다른 조건이다",
        "Detect duplicate keys. Uniqueness differs from column type or total row count"
      ],
      "concept": "analytics-quality-frog/uniqueness-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "필수값 검사의 역할은?",
        "What is the role of a not-null test?"
      ],
      "choices": [
        [
          "필수 열의 null을 찾아낸다",
          "Detect nulls in required columns"
        ],
        [
          "참조 키가 대상 집합에 존재하는지 확인한다",
          "Check whether reference keys exist in their target set"
        ],
        [
          "수치가 업무상 허용 구간인지 확인한다",
          "Check numerical values against business bounds"
        ],
        [
          "검사 실패의 범위와 업무 영향을 좁힌다",
          "Narrow a test failure's scope and business impact"
        ]
      ],
      "explanation": [
        "필수 열의 null을 찾아낸다. not-null은 빈 문자열까지 자동 금지하는 규칙은 아니다",
        "Detect nulls in required columns. Not-null does not automatically prohibit empty strings"
      ],
      "concept": "analytics-quality-frog/not-null-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "참조 관계 검사의 역할은?",
        "What is the role of a relationship test?"
      ],
      "choices": [
        [
          "참조 키가 대상 집합에 존재하는지 확인한다",
          "Check whether reference keys exist in their target set"
        ],
        [
          "열의 값이 정한 범주에 속하는지 검사한다",
          "Check that values belong to defined categories"
        ],
        [
          "원천 갱신 시각이 허용 지연 안인지 본다",
          "Check whether source updates fall within allowed delay"
        ],
        [
          "필수 검사 실패가 후속 발행을 막게 한다",
          "Block downstream publication when required checks fail"
        ]
      ],
      "explanation": [
        "참조 키가 대상 집합에 존재하는지 확인한다. 관계 실패는 대상 누락을 보여 주지만 원인이 삭제인지 지연인지는 따로 조사한다",
        "Check whether reference keys exist in their target set. Relationship failure shows a missing target; deletion versus delay needs separate investigation"
      ],
      "concept": "analytics-quality-frog/relationship-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "허용값 검사의 역할은?",
        "What is the role of an accepted-values test?"
      ],
      "choices": [
        [
          "열의 값이 정한 범주에 속하는지 검사한다",
          "Check that values belong to defined categories"
        ],
        [
          "수치가 업무상 허용 구간인지 확인한다",
          "Check numerical values against business bounds"
        ],
        [
          "예상 범위의 레코드가 모두 도착했는지 본다",
          "Check whether the expected scope of records arrived"
        ],
        [
          "새 업무 의미에 맞춰 검사와 근거를 함께 바꾼다",
          "Update checks and evidence to match new business meaning"
        ]
      ],
      "explanation": [
        "열의 값이 정한 범주에 속하는지 검사한다. 검사 목록을 늘리는 것만으로 새 범주의 업무 의미가 정의되지는 않는다",
        "Check that values belong to defined categories. Extending an accepted-values list does not define the new category's business meaning"
      ],
      "concept": "analytics-quality-frog/accepted-values-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "수치 범위 검사의 역할은?",
        "What is the role of a range test?"
      ],
      "choices": [
        [
          "수치가 업무상 허용 구간인지 확인한다",
          "Check numerical values against business bounds"
        ],
        [
          "원천 갱신 시각이 허용 지연 안인지 본다",
          "Check whether source updates fall within allowed delay"
        ],
        [
          "검사 실패의 범위와 업무 영향을 좁힌다",
          "Narrow a test failure's scope and business impact"
        ],
        [
          "키 중복을 찾아낸다",
          "Detect duplicate keys"
        ]
      ],
      "explanation": [
        "수치가 업무상 허용 구간인지 확인한다. 범위 규칙은 업무 조건을 반영해야 정상 반품을 오류로 보지 않는다",
        "Check numerical values against business bounds. Ranges must reflect business conditions to avoid treating valid returns as errors"
      ],
      "concept": "analytics-quality-frog/range-test",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "원천 신선도의 역할은?",
        "What is the role of source freshness?"
      ],
      "choices": [
        [
          "원천 갱신 시각이 허용 지연 안인지 본다",
          "Check whether source updates fall within allowed delay"
        ],
        [
          "예상 범위의 레코드가 모두 도착했는지 본다",
          "Check whether the expected scope of records arrived"
        ],
        [
          "필수 검사 실패가 후속 발행을 막게 한다",
          "Block downstream publication when required checks fail"
        ],
        [
          "필수 열의 null을 찾아낸다",
          "Detect nulls in required columns"
        ]
      ],
      "explanation": [
        "원천 갱신 시각이 허용 지연 안인지 본다. 신선도 임계값은 합의된 적재 일정에 맞춰야 한다",
        "Check whether source updates fall within allowed delay. Freshness thresholds should match the agreed loading schedule"
      ],
      "concept": "analytics-quality-frog/source-freshness",
      "reference": "https://docs.getdbt.com/docs/deploy/source-freshness"
    },
    {
      "prompt": [
        "완전성 대조의 역할은?",
        "What is the role of completeness reconciliation?"
      ],
      "choices": [
        [
          "예상 범위의 레코드가 모두 도착했는지 본다",
          "Check whether the expected scope of records arrived"
        ],
        [
          "검사 실패의 범위와 업무 영향을 좁힌다",
          "Narrow a test failure's scope and business impact"
        ],
        [
          "새 업무 의미에 맞춰 검사와 근거를 함께 바꾼다",
          "Update checks and evidence to match new business meaning"
        ],
        [
          "참조 키가 대상 집합에 존재하는지 확인한다",
          "Check whether reference keys exist in their target set"
        ]
      ],
      "explanation": [
        "예상 범위의 레코드가 모두 도착했는지 본다. 건수 차이는 필터·중복·누락을 나눠 조사해야 한다",
        "Check whether the expected scope of records arrived. Count differences need investigation of filters, duplicates and omissions separately"
      ],
      "concept": "analytics-quality-frog/completeness-reconciliation",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "실패 행 조사의 역할은?",
        "What is the role of investigating failing rows?"
      ],
      "choices": [
        [
          "검사 실패의 범위와 업무 영향을 좁힌다",
          "Narrow a test failure's scope and business impact"
        ],
        [
          "필수 검사 실패가 후속 발행을 막게 한다",
          "Block downstream publication when required checks fail"
        ],
        [
          "키 중복을 찾아낸다",
          "Detect duplicate keys"
        ],
        [
          "열의 값이 정한 범주에 속하는지 검사한다",
          "Check that values belong to defined categories"
        ]
      ],
      "explanation": [
        "검사 실패의 범위와 업무 영향을 좁힌다. 작은 실패 건수도 업무 영향이 작다는 뜻은 아니다",
        "Narrow a test failure's scope and business impact. Few failing rows do not imply little business impact"
      ],
      "concept": "analytics-quality-frog/investigating-failing-rows",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "품질 관문의 역할은?",
        "What is the role of a data-quality gate?"
      ],
      "choices": [
        [
          "필수 검사 실패가 후속 발행을 막게 한다",
          "Block downstream publication when required checks fail"
        ],
        [
          "새 업무 의미에 맞춰 검사와 근거를 함께 바꾼다",
          "Update checks and evidence to match new business meaning"
        ],
        [
          "필수 열의 null을 찾아낸다",
          "Detect nulls in required columns"
        ],
        [
          "수치가 업무상 허용 구간인지 확인한다",
          "Check numerical values against business bounds"
        ]
      ],
      "explanation": [
        "필수 검사 실패가 후속 발행을 막게 한다. 검사 존재 자체가 관문의 집행을 뜻하지 않는다",
        "Block downstream publication when required checks fail. Having a test does not mean its gate is enforced"
      ],
      "concept": "analytics-quality-frog/data-quality-gate",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    },
    {
      "prompt": [
        "품질 기준 변경의 역할은?",
        "What is the role of changing a quality rule?"
      ],
      "choices": [
        [
          "새 업무 의미에 맞춰 검사와 근거를 함께 바꾼다",
          "Update checks and evidence to match new business meaning"
        ],
        [
          "키 중복을 찾아낸다",
          "Detect duplicate keys"
        ],
        [
          "참조 키가 대상 집합에 존재하는지 확인한다",
          "Check whether reference keys exist in their target set"
        ],
        [
          "원천 갱신 시각이 허용 지연 안인지 본다",
          "Check whether source updates fall within allowed delay"
        ]
      ],
      "explanation": [
        "새 업무 의미에 맞춰 검사와 근거를 함께 바꾼다. 검사 완화는 검증할 요구 변경이지 품질 해결 그 자체가 아니다",
        "Update checks and evidence to match new business meaning. Relaxing a check is a requirement change to verify, not inherently a quality fix"
      ],
      "concept": "analytics-quality-frog/changing-a-quality-rule",
      "reference": "https://docs.getdbt.com/docs/build/data-tests"
    }
  ]
} satisfies AuthoredLesson;
