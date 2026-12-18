import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "추론 계약과 지연: 경계와 실패 조건을 검증한다.",
    "Inference contracts and latency: Verify boundaries and failure conditions."
  ],
  "example": "validate → model + matching transform → prediction\ndeadline budget = queue + features + inference + response\non unsafe input or timeout: explicit safe outcome",
  "questions": [
    {
      "prompt": [
        "정상 4열 입력만 시험했다. 빠진 입력 경계 검증은?",
        "Only valid four-column inputs were tested. Which input boundary verification is missing?"
      ],
      "choices": [
        [
          "열 누락·초과·잘못된 자료형에서 명시적 거부를 확인한다",
          "Check explicit rejection of missing, extra and wrongly typed columns"
        ],
        [
          "특징 지연·큐 대기를 넣고 전체 제한 시간과 종료를 확인한다",
          "Inject feature delay and queueing and check the overall deadline and termination"
        ],
        [
          "대표 형상·배치에서 첫 실행 지연과 오류를 확인한다",
          "Check first-execution latency and errors for representative shapes and batches"
        ],
        [
          "혼합 버전 배포에서 각 응답이 실제 실행 결과물과 연결되는지 확인한다",
          "Verify every response identifies its actual executing artifact during mixed-version rollout"
        ]
      ],
      "explanation": [
        "열 누락·초과·잘못된 자료형에서 명시적 거부를 확인한다. 잘못된 형상은 모델 점수가 아니라 요청 계약 문제다",
        "Check explicit rejection of missing, extra and wrongly typed columns. A malformed shape is a request-contract issue rather than a model-quality score"
      ],
      "concept": "ml-serving-gecko/inference-input-contract",
      "reference": "https://mlflow.org/docs/latest/ml/model/signatures/"
    },
    {
      "prompt": [
        "모델 실행 시간만 재봤다. 빠진 제한 시간 검증은?",
        "Only model execution time was measured. Which deadline verification is missing?"
      ],
      "choices": [
        [
          "특징 지연·큐 대기를 넣고 전체 제한 시간과 종료를 확인한다",
          "Inject feature delay and queueing and check the overall deadline and termination"
        ],
        [
          "모델·특징 장애에서 안전 정책과 명시적 상태 표시를 확인한다",
          "Check safety policy and explicit status for model and feature failures"
        ],
        [
          "저트래픽·빈 큐·최대 배치에서 대기 제한과 결과 매핑을 확인한다",
          "Check wait limits and output mapping under low traffic, empty queues and maximum batches"
        ],
        [
          "최솟값·최댓값·바깥값·NaN·무한대를 확인한다",
          "Check minima, maxima, outside values, NaN and infinities"
        ]
      ],
      "explanation": [
        "특징 지연·큐 대기를 넣고 전체 제한 시간과 종료를 확인한다. 한 단계의 제한 시간 준수가 전체 예산 준수를 보장하지 않는다",
        "Inject feature delay and queueing and check the overall deadline and termination. Meeting one stage's timeout does not ensure meeting the overall budget"
      ],
      "concept": "ml-serving-gecko/end-to-end-deadline-budget",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "성공 응답만 시험했다. 빠진 대체 동작 검증은?",
        "Only successful predictions were tested. Which fallback verification is missing?"
      ],
      "choices": [
        [
          "모델·특징 장애에서 안전 정책과 명시적 상태 표시를 확인한다",
          "Check safety policy and explicit status for model and feature failures"
        ],
        [
          "대표 형상·배치에서 첫 실행 지연과 오류를 확인한다",
          "Check first-execution latency and errors for representative shapes and batches"
        ],
        [
          "구분 가능한 입력을 병렬·재정렬·부분 실패시켜 결과 소유자를 대조한다",
          "Use distinguishable inputs under concurrency, reordering and partial failure and reconcile output ownership"
        ],
        [
          "버스트·지속 초과 부하에서 큐 상한·거절·회복 시간을 확인한다",
          "Check queue caps, rejection and recovery under bursts and sustained overload"
        ]
      ],
      "explanation": [
        "모델·특징 장애에서 안전 정책과 명시적 상태 표시를 확인한다. 대체 결과도 모델 예측과 구분돼야 조사와 품질 평가가 가능하다",
        "Check safety policy and explicit status for model and feature failures. Fallback results must be distinguishable from model predictions for investigation and quality evaluation"
      ],
      "concept": "ml-serving-gecko/safe-fallback",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "워밍업은 한 입력만 썼다. 빠진 경계 검증은?",
        "Warmup used only one input. Which boundary verification is missing?"
      ],
      "choices": [
        [
          "대표 형상·배치에서 첫 실행 지연과 오류를 확인한다",
          "Check first-execution latency and errors for representative shapes and batches"
        ],
        [
          "저트래픽·빈 큐·최대 배치에서 대기 제한과 결과 매핑을 확인한다",
          "Check wait limits and output mapping under low traffic, empty queues and maximum batches"
        ],
        [
          "혼합 버전 배포에서 각 응답이 실제 실행 결과물과 연결되는지 확인한다",
          "Verify every response identifies its actual executing artifact during mixed-version rollout"
        ],
        [
          "예측 ID로 성숙 결과를 결합하고 미성숙 라벨 제외·집단별 지표를 확인한다",
          "Join mature outcomes by prediction ID and check immature-label exclusion and cohort metrics"
        ]
      ],
      "explanation": [
        "대표 형상·배치에서 첫 실행 지연과 오류를 확인한다. 프로세스 실행과 모델 준비 완료는 다른 조건이다",
        "Check first-execution latency and errors for representative shapes and batches. A running process and a ready model are different conditions"
      ],
      "concept": "ml-serving-gecko/model-warmup",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "가득 찬 배치만 시험했다. 빠진 경계 검증은?",
        "Only full batches were tested. Which boundary verification is missing?"
      ],
      "choices": [
        [
          "저트래픽·빈 큐·최대 배치에서 대기 제한과 결과 매핑을 확인한다",
          "Check wait limits and output mapping under low traffic, empty queues and maximum batches"
        ],
        [
          "구분 가능한 입력을 병렬·재정렬·부분 실패시켜 결과 소유자를 대조한다",
          "Use distinguishable inputs under concurrency, reordering and partial failure and reconcile output ownership"
        ],
        [
          "최솟값·최댓값·바깥값·NaN·무한대를 확인한다",
          "Check minima, maxima, outside values, NaN and infinities"
        ],
        [
          "열 누락·초과·잘못된 자료형에서 명시적 거부를 확인한다",
          "Check explicit rejection of missing, extra and wrongly typed columns"
        ]
      ],
      "explanation": [
        "저트래픽·빈 큐·최대 배치에서 대기 제한과 결과 매핑을 확인한다. 배치는 효율과 대기 시간 사이의 거래를 만든다",
        "Check wait limits and output mapping under low traffic, empty queues and maximum batches. Batching trades efficiency against waiting time"
      ],
      "concept": "ml-serving-gecko/batched-inference",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "순차 요청만 시험했다. 빠진 매핑 검증은?",
        "Only serial requests were tested. Which mapping verification is missing?"
      ],
      "choices": [
        [
          "구분 가능한 입력을 병렬·재정렬·부분 실패시켜 결과 소유자를 대조한다",
          "Use distinguishable inputs under concurrency, reordering and partial failure and reconcile output ownership"
        ],
        [
          "혼합 버전 배포에서 각 응답이 실제 실행 결과물과 연결되는지 확인한다",
          "Verify every response identifies its actual executing artifact during mixed-version rollout"
        ],
        [
          "버스트·지속 초과 부하에서 큐 상한·거절·회복 시간을 확인한다",
          "Check queue caps, rejection and recovery under bursts and sustained overload"
        ],
        [
          "특징 지연·큐 대기를 넣고 전체 제한 시간과 종료를 확인한다",
          "Inject feature delay and queueing and check the overall deadline and termination"
        ]
      ],
      "explanation": [
        "구분 가능한 입력을 병렬·재정렬·부분 실패시켜 결과 소유자를 대조한다. 정확한 점수도 다른 요청에 붙으면 잘못된 서비스 결과다",
        "Use distinguishable inputs under concurrency, reordering and partial failure and reconcile output ownership. Even a correct score becomes an incorrect service outcome if attached to another request"
      ],
      "concept": "ml-serving-gecko/request-output-mapping",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "단일 버전만 시험했다. 빠진 식별 검증은?",
        "Only one version was tested. Which identity verification is missing?"
      ],
      "choices": [
        [
          "혼합 버전 배포에서 각 응답이 실제 실행 결과물과 연결되는지 확인한다",
          "Verify every response identifies its actual executing artifact during mixed-version rollout"
        ],
        [
          "최솟값·최댓값·바깥값·NaN·무한대를 확인한다",
          "Check minima, maxima, outside values, NaN and infinities"
        ],
        [
          "예측 ID로 성숙 결과를 결합하고 미성숙 라벨 제외·집단별 지표를 확인한다",
          "Join mature outcomes by prediction ID and check immature-label exclusion and cohort metrics"
        ],
        [
          "모델·특징 장애에서 안전 정책과 명시적 상태 표시를 확인한다",
          "Check safety policy and explicit status for model and feature failures"
        ]
      ],
      "explanation": [
        "혼합 버전 배포에서 각 응답이 실제 실행 결과물과 연결되는지 확인한다. 전역 별칭은 요청 당시 실행한 버전을 항상 설명하지 못한다",
        "Verify every response identifies its actual executing artifact during mixed-version rollout. A global alias does not always identify the version that handled a past request"
      ],
      "concept": "ml-serving-gecko/response-version-identity",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "중간 범위 숫자만 시험했다. 빠진 검증은?",
        "Only mid-range numbers were tested. Which verification is missing?"
      ],
      "choices": [
        [
          "최솟값·최댓값·바깥값·NaN·무한대를 확인한다",
          "Check minima, maxima, outside values, NaN and infinities"
        ],
        [
          "버스트·지속 초과 부하에서 큐 상한·거절·회복 시간을 확인한다",
          "Check queue caps, rejection and recovery under bursts and sustained overload"
        ],
        [
          "열 누락·초과·잘못된 자료형에서 명시적 거부를 확인한다",
          "Check explicit rejection of missing, extra and wrongly typed columns"
        ],
        [
          "대표 형상·배치에서 첫 실행 지연과 오류를 확인한다",
          "Check first-execution latency and errors for representative shapes and batches"
        ]
      ],
      "explanation": [
        "최솟값·최댓값·바깥값·NaN·무한대를 확인한다. 모든 숫자 형식이 유효한 모델 입력은 아니다",
        "Check minima, maxima, outside values, NaN and infinities. Not every numeric representation is a valid model input"
      ],
      "concept": "ml-serving-gecko/input-range-validation",
      "reference": "https://mlflow.org/docs/latest/ml/model/signatures/"
    },
    {
      "prompt": [
        "평균 부하만 시험했다. 빠진 과부하 검증은?",
        "Only average load was tested. Which overload verification is missing?"
      ],
      "choices": [
        [
          "버스트·지속 초과 부하에서 큐 상한·거절·회복 시간을 확인한다",
          "Check queue caps, rejection and recovery under bursts and sustained overload"
        ],
        [
          "예측 ID로 성숙 결과를 결합하고 미성숙 라벨 제외·집단별 지표를 확인한다",
          "Join mature outcomes by prediction ID and check immature-label exclusion and cohort metrics"
        ],
        [
          "특징 지연·큐 대기를 넣고 전체 제한 시간과 종료를 확인한다",
          "Inject feature delay and queueing and check the overall deadline and termination"
        ],
        [
          "저트래픽·빈 큐·최대 배치에서 대기 제한과 결과 매핑을 확인한다",
          "Check wait limits and output mapping under low traffic, empty queues and maximum batches"
        ]
      ],
      "explanation": [
        "버스트·지속 초과 부하에서 큐 상한·거절·회복 시간을 확인한다. 대기열은 처리 용량을 생성하지 않으며 시간 예산을 소비한다",
        "Check queue caps, rejection and recovery under bursts and sustained overload. A queue does not create processing capacity and consumes the time budget"
      ],
      "concept": "ml-serving-gecko/overload-control",
      "reference": "https://sre.google/sre-book/handling-overload/"
    },
    {
      "prompt": [
        "지연 라벨 품질 감시의 검증은?",
        "Which test verifies delayed-label quality monitoring?"
      ],
      "choices": [
        [
          "예측 ID로 성숙 결과를 결합하고 미성숙 라벨 제외·집단별 지표를 확인한다",
          "Join mature outcomes by prediction ID and check immature-label exclusion and cohort metrics"
        ],
        [
          "열 누락·초과·잘못된 자료형에서 명시적 거부를 확인한다",
          "Check explicit rejection of missing, extra and wrongly typed columns"
        ],
        [
          "모델·특징 장애에서 안전 정책과 명시적 상태 표시를 확인한다",
          "Check safety policy and explicit status for model and feature failures"
        ],
        [
          "구분 가능한 입력을 병렬·재정렬·부분 실패시켜 결과 소유자를 대조한다",
          "Use distinguishable inputs under concurrency, reordering and partial failure and reconcile output ownership"
        ]
      ],
      "explanation": [
        "예측 ID로 성숙 결과를 결합하고 미성숙 라벨 제외·집단별 지표를 확인한다. 대리 신호는 빠르지만 실제 결과의 품질을 자동 증명하지 않는다",
        "Join mature outcomes by prediction ID and check immature-label exclusion and cohort metrics. Proxies are fast but do not automatically prove real-outcome quality"
      ],
      "concept": "ml-serving-gecko/separating-service-and-model-metrics",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    }
  ]
} satisfies AuthoredLesson;
