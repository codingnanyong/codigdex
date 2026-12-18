import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "추론 계약과 지연: 기본 역할을 구분한다.",
    "Inference contracts and latency: Distinguish basic roles."
  ],
  "example": "validate → model + matching transform → prediction\ndeadline budget = queue + features + inference + response\non unsafe input or timeout: explicit safe outcome",
  "questions": [
    {
      "prompt": [
        "추론 입력 계약의 역할은?",
        "What is the role of an inference input contract?"
      ],
      "choices": [
        [
          "필드·자료형·형상 등 허용 입력을 정의한다",
          "Define accepted fields, types and shapes"
        ],
        [
          "큐·특징·추론 등 전체 경로의 시간을 제한한다",
          "Limit time across queueing, feature retrieval and inference"
        ],
        [
          "로딩과 초기 실행 비용을 준비 단계에서 처리한다",
          "Handle loading and initial-execution costs during preparation"
        ],
        [
          "결과를 만든 모델과 전처리를 식별한다",
          "Identify the model and preprocessing that produced an output"
        ]
      ],
      "explanation": [
        "필드·자료형·형상 등 허용 입력을 정의한다. 잘못된 형상은 모델 점수가 아니라 요청 계약 문제다",
        "Define accepted fields, types and shapes. A malformed shape is a request-contract issue rather than a model-quality score"
      ],
      "concept": "ml-serving-gecko/inference-input-contract",
      "reference": "https://mlflow.org/docs/latest/ml/model/signatures/"
    },
    {
      "prompt": [
        "전체 시간 예산의 역할은?",
        "What is the role of an end-to-end deadline budget?"
      ],
      "choices": [
        [
          "큐·특징·추론 등 전체 경로의 시간을 제한한다",
          "Limit time across queueing, feature retrieval and inference"
        ],
        [
          "모델 응답 불가 시 정한 안전한 결과를 준다",
          "Provide a predefined safe outcome when model output is unavailable"
        ],
        [
          "여러 입력을 묶어 처리 효율을 높인다",
          "Process multiple inputs together to improve efficiency"
        ],
        [
          "정의된 수치 범위와 비정상 값을 검사한다",
          "Check specified numerical bounds and nonfinite values"
        ]
      ],
      "explanation": [
        "큐·특징·추론 등 전체 경로의 시간을 제한한다. 한 단계의 제한 시간 준수가 전체 예산 준수를 보장하지 않는다",
        "Limit time across queueing, feature retrieval and inference. Meeting one stage's timeout does not ensure meeting the overall budget"
      ],
      "concept": "ml-serving-gecko/end-to-end-deadline-budget",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "안전한 대체 동작의 역할은?",
        "What is the role of a safe fallback?"
      ],
      "choices": [
        [
          "모델 응답 불가 시 정한 안전한 결과를 준다",
          "Provide a predefined safe outcome when model output is unavailable"
        ],
        [
          "로딩과 초기 실행 비용을 준비 단계에서 처리한다",
          "Handle loading and initial-execution costs during preparation"
        ],
        [
          "배치나 비동기 처리의 결과를 원래 요청에 연결한다",
          "Associate batch or asynchronous outputs with their original requests"
        ],
        [
          "용량을 넘는 요청의 대기와 거절을 제한한다",
          "Bound waiting and rejection when requests exceed capacity"
        ]
      ],
      "explanation": [
        "모델 응답 불가 시 정한 안전한 결과를 준다. 대체 결과도 모델 예측과 구분돼야 조사와 품질 평가가 가능하다",
        "Provide a predefined safe outcome when model output is unavailable. Fallback results must be distinguishable from model predictions for investigation and quality evaluation"
      ],
      "concept": "ml-serving-gecko/safe-fallback",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "워밍업의 역할은?",
        "What is the role of model warmup?"
      ],
      "choices": [
        [
          "로딩과 초기 실행 비용을 준비 단계에서 처리한다",
          "Handle loading and initial-execution costs during preparation"
        ],
        [
          "여러 입력을 묶어 처리 효율을 높인다",
          "Process multiple inputs together to improve efficiency"
        ],
        [
          "결과를 만든 모델과 전처리를 식별한다",
          "Identify the model and preprocessing that produced an output"
        ],
        [
          "응답 건강과 예측 품질을 따로 평가한다",
          "Assess response health separately from prediction quality"
        ]
      ],
      "explanation": [
        "로딩과 초기 실행 비용을 준비 단계에서 처리한다. 프로세스 실행과 모델 준비 완료는 다른 조건이다",
        "Handle loading and initial-execution costs during preparation. A running process and a ready model are different conditions"
      ],
      "concept": "ml-serving-gecko/model-warmup",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "배치 추론의 역할은?",
        "What is the role of batched inference?"
      ],
      "choices": [
        [
          "여러 입력을 묶어 처리 효율을 높인다",
          "Process multiple inputs together to improve efficiency"
        ],
        [
          "배치나 비동기 처리의 결과를 원래 요청에 연결한다",
          "Associate batch or asynchronous outputs with their original requests"
        ],
        [
          "정의된 수치 범위와 비정상 값을 검사한다",
          "Check specified numerical bounds and nonfinite values"
        ],
        [
          "필드·자료형·형상 등 허용 입력을 정의한다",
          "Define accepted fields, types and shapes"
        ]
      ],
      "explanation": [
        "여러 입력을 묶어 처리 효율을 높인다. 배치는 효율과 대기 시간 사이의 거래를 만든다",
        "Process multiple inputs together to improve efficiency. Batching trades efficiency against waiting time"
      ],
      "concept": "ml-serving-gecko/batched-inference",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "요청·결과 매핑의 역할은?",
        "What is the role of request-output mapping?"
      ],
      "choices": [
        [
          "배치나 비동기 처리의 결과를 원래 요청에 연결한다",
          "Associate batch or asynchronous outputs with their original requests"
        ],
        [
          "결과를 만든 모델과 전처리를 식별한다",
          "Identify the model and preprocessing that produced an output"
        ],
        [
          "용량을 넘는 요청의 대기와 거절을 제한한다",
          "Bound waiting and rejection when requests exceed capacity"
        ],
        [
          "큐·특징·추론 등 전체 경로의 시간을 제한한다",
          "Limit time across queueing, feature retrieval and inference"
        ]
      ],
      "explanation": [
        "배치나 비동기 처리의 결과를 원래 요청에 연결한다. 정확한 점수도 다른 요청에 붙으면 잘못된 서비스 결과다",
        "Associate batch or asynchronous outputs with their original requests. Even a correct score becomes an incorrect service outcome if attached to another request"
      ],
      "concept": "ml-serving-gecko/request-output-mapping",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "응답 버전 식별의 역할은?",
        "What is the role of response version identity?"
      ],
      "choices": [
        [
          "결과를 만든 모델과 전처리를 식별한다",
          "Identify the model and preprocessing that produced an output"
        ],
        [
          "정의된 수치 범위와 비정상 값을 검사한다",
          "Check specified numerical bounds and nonfinite values"
        ],
        [
          "응답 건강과 예측 품질을 따로 평가한다",
          "Assess response health separately from prediction quality"
        ],
        [
          "모델 응답 불가 시 정한 안전한 결과를 준다",
          "Provide a predefined safe outcome when model output is unavailable"
        ]
      ],
      "explanation": [
        "결과를 만든 모델과 전처리를 식별한다. 전역 별칭은 요청 당시 실행한 버전을 항상 설명하지 못한다",
        "Identify the model and preprocessing that produced an output. A global alias does not always identify the version that handled a past request"
      ],
      "concept": "ml-serving-gecko/response-version-identity",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "입력 범위 검사의 역할은?",
        "What is the role of input-range validation?"
      ],
      "choices": [
        [
          "정의된 수치 범위와 비정상 값을 검사한다",
          "Check specified numerical bounds and nonfinite values"
        ],
        [
          "용량을 넘는 요청의 대기와 거절을 제한한다",
          "Bound waiting and rejection when requests exceed capacity"
        ],
        [
          "필드·자료형·형상 등 허용 입력을 정의한다",
          "Define accepted fields, types and shapes"
        ],
        [
          "로딩과 초기 실행 비용을 준비 단계에서 처리한다",
          "Handle loading and initial-execution costs during preparation"
        ]
      ],
      "explanation": [
        "정의된 수치 범위와 비정상 값을 검사한다. 모든 숫자 형식이 유효한 모델 입력은 아니다",
        "Check specified numerical bounds and nonfinite values. Not every numeric representation is a valid model input"
      ],
      "concept": "ml-serving-gecko/input-range-validation",
      "reference": "https://mlflow.org/docs/latest/ml/model/signatures/"
    },
    {
      "prompt": [
        "과부하 제어의 역할은?",
        "What is the role of overload control?"
      ],
      "choices": [
        [
          "용량을 넘는 요청의 대기와 거절을 제한한다",
          "Bound waiting and rejection when requests exceed capacity"
        ],
        [
          "응답 건강과 예측 품질을 따로 평가한다",
          "Assess response health separately from prediction quality"
        ],
        [
          "큐·특징·추론 등 전체 경로의 시간을 제한한다",
          "Limit time across queueing, feature retrieval and inference"
        ],
        [
          "여러 입력을 묶어 처리 효율을 높인다",
          "Process multiple inputs together to improve efficiency"
        ]
      ],
      "explanation": [
        "용량을 넘는 요청의 대기와 거절을 제한한다. 대기열은 처리 용량을 생성하지 않으며 시간 예산을 소비한다",
        "Bound waiting and rejection when requests exceed capacity. A queue does not create processing capacity and consumes the time budget"
      ],
      "concept": "ml-serving-gecko/overload-control",
      "reference": "https://sre.google/sre-book/handling-overload/"
    },
    {
      "prompt": [
        "서비스·모델 지표 분리의 역할은?",
        "What is the role of separating service and model metrics?"
      ],
      "choices": [
        [
          "응답 건강과 예측 품질을 따로 평가한다",
          "Assess response health separately from prediction quality"
        ],
        [
          "필드·자료형·형상 등 허용 입력을 정의한다",
          "Define accepted fields, types and shapes"
        ],
        [
          "모델 응답 불가 시 정한 안전한 결과를 준다",
          "Provide a predefined safe outcome when model output is unavailable"
        ],
        [
          "배치나 비동기 처리의 결과를 원래 요청에 연결한다",
          "Associate batch or asynchronous outputs with their original requests"
        ]
      ],
      "explanation": [
        "응답 건강과 예측 품질을 따로 평가한다. 대리 신호는 빠르지만 실제 결과의 품질을 자동 증명하지 않는다",
        "Assess response health separately from prediction quality. Proxies are fast but do not automatically prove real-outcome quality"
      ],
      "concept": "ml-serving-gecko/separating-service-and-model-metrics",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    }
  ]
} satisfies AuthoredLesson;
