import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "필터·드릴·비율 분모·보안 경계를 검증합니다.",
    "Verify filters, drill operations, ratio denominators and security boundaries."
  ],
  "example": "report filter + page filter + visual filter -> effective context; drill keeps stated context",
  "questions": [
    {
      "prompt": [
        "페이지가 2025년, 시각화가 2026년만 필터한다. 결과 검증은?",
        "A page selects only 2025 and its visual only 2026. What should be expected?"
      ],
      "choices": [
        [
          "교집합이 없어 빈 결과",
          "An empty result from disjoint intersection"
        ],
        [
          "두 연도 합계",
          "The total for both years"
        ],
        [
          "항상 2026년 우선",
          "2026 always overrides"
        ],
        [
          "항상 전체 기간",
          "Always the full time range"
        ]
      ],
      "explanation": [
        "동시에 적용되는 범위의 교집합을 검사합니다.",
        "Check the intersection of simultaneously applied scopes."
      ],
      "concept": "bi-filter-intersection",
      "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-add-filter"
    },
    {
      "prompt": [
        "매출 100 중 East 30이다. East 선택 후 전체 대비 비중이 100%가 됐다. 검증할 것은?",
        "East is 30 of total sales 100; selecting East changes its overall share to 100%. What needs checking?"
      ],
      "choices": [
        [
          "분모가 의도와 달리 East로 필터됐는지",
          "Whether the denominator was unintentionally filtered to East"
        ],
        [
          "차트 색이 바뀌었는지",
          "Whether chart colors changed"
        ],
        [
          "분자가 반드시 100인지",
          "Whether the numerator must be 100"
        ],
        [
          "목표 테이블 크기만",
          "Only target table size"
        ]
      ],
      "explanation": [
        "전체 대비 비중은 분자와 분모의 필터 범위가 달라야 할 수 있습니다.",
        "An overall-share measure may require different filter scopes for numerator and denominator."
      ],
      "concept": "bi-filter-denominator",
      "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-add-filter"
    },
    {
      "prompt": [
        "국가에서 도시로 drill-down한다. 같은 범위 보존 검증은?",
        "A report drills from country to city. How should scope preservation be checked?"
      ],
      "choices": [
        [
          "선택 국가·기간·집계 규칙을 유지하고 합계 대사",
          "Keep country, period and aggregation rules, then reconcile totals"
        ],
        [
          "모든 국가로 범위를 초기화",
          "Reset scope to all countries"
        ],
        [
          "시간 필터를 무조건 삭제",
          "Always delete time filters"
        ],
        [
          "첫 도시 값만 비교",
          "Compare only the first city"
        ]
      ],
      "explanation": [
        "세부 수준 변화가 의도치 않은 범위 변화를 만들면 안 됩니다.",
        "A detail-level change must not unintentionally change scope."
      ],
      "concept": "bi-drill-scope",
      "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-add-filter"
    },
    {
      "prompt": [
        "고객 drill-through 페이지에서 원본 기간 필터가 사라졌다. 검증할 수정은?",
        "A customer drill-through page loses the source period filter. What should be fixed and tested?"
      ],
      "choices": [
        [
          "필요한 필터 전달과 상세 행 범위",
          "Required filter transfer and resulting detail-row scope"
        ],
        [
          "상세 페이지 숫자만 반올림",
          "Only round detail-page numbers"
        ],
        [
          "모든 고객을 표시",
          "Show all customers"
        ],
        [
          "원본 시각화를 삭제",
          "Delete the source visual"
        ]
      ],
      "explanation": [
        "드릴 대상의 문맥도 명시된 탐색 계약에 포함됩니다.",
        "The target context is part of the navigation contract."
      ],
      "concept": "bi-drillthrough-context",
      "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-add-filter"
    },
    {
      "prompt": [
        "숨긴 slicer가 여전히 보고서를 제한한다. 검증할 것은?",
        "A hidden slicer still restricts the report. What needs checking?"
      ],
      "choices": [
        [
          "활성 필터 상태 표시·초기화·동기화",
          "Active filter visibility, reset and synchronization"
        ],
        [
          "slicer 색상만",
          "Only slicer color"
        ],
        [
          "축 소수점만",
          "Only axis decimals"
        ],
        [
          "숫자가 작으면 정상으로 단정",
          "Assume any smaller value is correct"
        ]
      ],
      "explanation": [
        "보이지 않는 필터도 유효 문맥에 영향을 줄 수 있습니다.",
        "Invisible filters can still affect effective context."
      ],
      "concept": "bi-filter-hidden",
      "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-add-filter"
    },
    {
      "prompt": [
        "지역 접근 제한을 단순 화면 필터로 만들었다. 우회 경계 검증은?",
        "A region-access restriction uses only a report UI filter. What boundary must be verified?"
      ],
      "choices": [
        [
          "모델·데이터 계층 인가와 직접 조회·내보내기",
          "Model/data authorization, direct queries and export"
        ],
        [
          "필터 패널 숨기기만",
          "Only hide the filter pane"
        ],
        [
          "기본 선택값만 고정",
          "Only fix the default selection"
        ],
        [
          "차트 탭 이름만 변경",
          "Only rename chart tabs"
        ]
      ],
      "explanation": [
        "화면 선택은 보안 경계를 대체하지 않습니다.",
        "A UI selection does not replace an authorization boundary."
      ],
      "concept": "bi-filter-security",
      "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-add-filter"
    },
    {
      "prompt": [
        "선택 시 다른 차트가 일부만 강조된다. 필터와 강조를 구별하는 검증은?",
        "Selecting a category only highlights part of another chart. How should filtering versus highlighting be tested?"
      ],
      "choices": [
        [
          "남은 전체·강조 부분과 상호작용 설정 확인",
          "Inspect retained totals, highlighted portions and interaction settings"
        ],
        [
          "둘은 항상 동일하다고 가정",
          "Assume both always behave identically"
        ],
        [
          "차트 크기만 비교",
          "Compare only chart size"
        ],
        [
          "전체 합계 무조건 삭제",
          "Always remove overall totals"
        ]
      ],
      "explanation": [
        "강조는 전체 문맥을 남긴 채 부분을 구별할 수 있습니다.",
        "Highlighting can retain the whole context while marking a subset."
      ],
      "concept": "bi-filter-highlight",
      "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-add-filter"
    },
    {
      "prompt": [
        "빈 선택이 '모두'인지 '없음'인지 불명확하다. 필요한 검증은?",
        "An empty selection ambiguously means all or none. What should be verified?"
      ],
      "choices": [
        [
          "명시적 기본 의미와 초기화·빈 결과 동작",
          "Explicit default semantics, reset and empty-result behavior"
        ],
        [
          "아무 의미나 임의 선택",
          "Choose any meaning arbitrarily"
        ],
        [
          "항상 첫 항목 선택",
          "Always select the first item"
        ],
        [
          "데이터 없음을 성공값 0으로 숨김",
          "Hide missing data as a successful zero"
        ]
      ],
      "explanation": [
        "빈 상태의 계약도 사용자가 예측할 수 있어야 합니다.",
        "Empty-state semantics must be predictable to users."
      ],
      "concept": "bi-filter-empty",
      "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-add-filter"
    },
    {
      "prompt": [
        "Top 5가 페이지 필터 전후 다르게 계산될 수 있다. 검증할 정의는?",
        "Top 5 can differ depending on page-filter context. What definition must be tested?"
      ],
      "choices": [
        [
          "선정 범위·순위 측정값·동률 처리",
          "Ranking scope, ranking measure and tie behavior"
        ],
        [
          "색상 팔레트만",
          "Only the color palette"
        ],
        [
          "모든 순위를 고정 1로",
          "Fix every rank to one"
        ],
        [
          "데이터 로딩 순서만",
          "Only data-loading order"
        ]
      ],
      "explanation": [
        "상위 항목은 어떤 문맥에서 순위를 매기는지에 달려 있습니다.",
        "Top items depend on the ranking context."
      ],
      "concept": "bi-filter-topn",
      "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-add-filter"
    },
    {
      "prompt": [
        "기간 필터에서 1월 31일 23:59 데이터가 누락된다. 경계 검증은?",
        "A date filter omits Jan 31 at 23:59. What boundary should be tested?"
      ],
      "choices": [
        [
          "날짜·시각·시간대와 끝 경계 포함 규칙",
          "Date, time, time zone and end-boundary inclusion"
        ],
        [
          "날짜 레이블 색만",
          "Only date-label color"
        ],
        [
          "행 수만 0인지",
          "Only whether row count is zero"
        ],
        [
          "월 이름 번역만",
          "Only month-name translation"
        ]
      ],
      "explanation": [
        "날짜 선택과 타임스탬프 범위의 변환을 명확히 해야 합니다.",
        "Make the conversion from date selection to timestamp range explicit."
      ],
      "concept": "bi-filter-date-boundary",
      "reference": "https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-add-filter"
    }
  ]
} satisfies AuthoredLesson;
