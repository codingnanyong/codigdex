import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "추론 계약과 지연: 관측 증거로 가능한 원인을 좁힌다.",
    "Inference contracts and latency: Narrow explanations using observed evidence."
  ],
  "example": "validate → model + matching transform → prediction\ndeadline budget = queue + features + inference + response\non unsafe input or timeout: explicit safe outcome",
  "questions": [
    {
      "prompt": [
        "shape mismatch가 모델 실행 뒤 반복된다. 무엇이 부족한가?",
        "Shape mismatch repeatedly occurs after model execution starts. What is missing?"
      ],
      "choices": [
        [
          "실행 전 형상 계약 검사가 부족하다",
          "Pre-execution shape validation is insufficient"
        ],
        [
          "모델 점수 품질만 부족하다",
          "Only model-score quality is insufficient"
        ],
        [
          "형상 검증이 실행 전에 완료됐다",
          "Shape validation completed before execution"
        ],
        [
          "입력 계약은 실행 오류와 무관하다",
          "Input contracts are unrelated to execution errors"
        ]
      ],
      "explanation": [
        "실행 전 형상 계약 검사가 부족하다. 잘못된 형상은 모델 점수가 아니라 요청 계약 문제다",
        "Pre-execution shape validation is insufficient. A malformed shape is a request-contract issue rather than a model-quality score"
      ],
      "concept": "ml-serving-gecko/inference-input-contract",
      "reference": "https://mlflow.org/docs/latest/ml/model/signatures/"
    },
    {
      "prompt": [
        "추론 30ms이나 전체 500ms 중 큐가 400ms다. 무엇이 확인되는가?",
        "Inference takes 30 ms but queueing is 400 ms of 500 ms total. What is established?"
      ],
      "choices": [
        [
          "추론 최적화만으로 큰 대기 문제를 해결하기 어렵다",
          "Inference optimization alone cannot resolve the main waiting problem"
        ],
        [
          "추론 30ms가 전체 병목이다",
          "The 30 ms inference is the overall bottleneck"
        ],
        [
          "큐 시간은 사용자 예산에서 제외된다",
          "Queue time is excluded from the user budget"
        ],
        [
          "전체 500ms가 모두 모델 계산이다",
          "All 500 ms are model computation"
        ]
      ],
      "explanation": [
        "추론 최적화만으로 큰 대기 문제를 해결하기 어렵다. 한 단계의 제한 시간 준수가 전체 예산 준수를 보장하지 않는다",
        "Inference optimization alone cannot resolve the main waiting problem. Meeting one stage's timeout does not ensure meeting the overall budget"
      ],
      "concept": "ml-serving-gecko/end-to-end-deadline-budget",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "시간 초과마다 기본 승인되어 위험 거래가 통과했다. 진단은?",
        "Every timeout defaults to approval and risky transactions pass. What is supported?"
      ],
      "choices": [
        [
          "장애 대체 정책이 업무 안전 요구와 맞지 않는다",
          "The failure fallback conflicts with business safety requirements"
        ],
        [
          "시간 초과가 저위험을 증명했다",
          "Timeout proved low risk"
        ],
        [
          "안전 정책과 승인 기본값이 일치했다",
          "Approval defaults matched safety policy"
        ],
        [
          "모델 품질 평가만으로 승인 위험이 사라진다",
          "Model evaluation alone removes approval risk"
        ]
      ],
      "explanation": [
        "장애 대체 정책이 업무 안전 요구와 맞지 않는다. 대체 결과도 모델 예측과 구분돼야 조사와 품질 평가가 가능하다",
        "The failure fallback conflicts with business safety requirements. Fallback results must be distinguishable from model predictions for investigation and quality evaluation"
      ],
      "concept": "ml-serving-gecko/safe-fallback",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "readiness는 정상인데 첫 예측에서 로딩 지연이다. 무엇이 드러나는가?",
        "Readiness is healthy but the first prediction incurs loading delay. What is evident?"
      ],
      "choices": [
        [
          "준비 판정이 예측 가능 상태를 충분히 확인하지 않았다",
          "Readiness did not sufficiently verify prediction readiness"
        ],
        [
          "준비 상태가 모델 예측을 보장했다",
          "Readiness guaranteed prediction capability"
        ],
        [
          "첫 요청 지연은 로딩과 무관하다",
          "First-request delay is unrelated to loading"
        ],
        [
          "모든 요청이 같은 지연이다",
          "Every request has identical latency"
        ]
      ],
      "explanation": [
        "준비 판정이 예측 가능 상태를 충분히 확인하지 않았다. 프로세스 실행과 모델 준비 완료는 다른 조건이다",
        "Readiness did not sufficiently verify prediction readiness. A running process and a ready model are different conditions"
      ],
      "concept": "ml-serving-gecko/model-warmup",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "처리량은 늘었지만 낮은 트래픽에서 지연이 커졌다. 가능한 설명은?",
        "Throughput increased but latency rose at low traffic. What could explain this?"
      ],
      "choices": [
        [
          "배치를 채우는 대기가 사용자 시간을 늘렸을 수 있다",
          "Waiting to fill batches may have increased user latency"
        ],
        [
          "처리량 증가가 모든 지연을 개선했다",
          "Higher throughput improved all latencies"
        ],
        [
          "저트래픽에서는 배치 대기가 없다",
          "Batch waiting does not exist at low traffic"
        ],
        [
          "실행 시간만이 전체 대기다",
          "Execution time is the entire wait"
        ]
      ],
      "explanation": [
        "배치를 채우는 대기가 사용자 시간을 늘렸을 수 있다. 배치는 효율과 대기 시간 사이의 거래를 만든다",
        "Waiting to fill batches may have increased user latency. Batching trades efficiency against waiting time"
      ],
      "concept": "ml-serving-gecko/batched-inference",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "고객 A가 B의 예측을 받았고 배치 재정렬이 있었다. 무엇을 조사할까?",
        "Customer A receives B's prediction after batch reordering. What should be investigated?"
      ],
      "choices": [
        [
          "재정렬 후 요청·결과 매핑을 확인한다",
          "Check request-output mapping after reordering"
        ],
        [
          "점수 정확도만 문제다",
          "Only score accuracy is at issue"
        ],
        [
          "배치 재정렬은 요청 연결과 무관하다",
          "Batch reordering is unrelated to request mapping"
        ],
        [
          "두 사용자가 같은 입력이었다고 확정됐다",
          "The users are proven to have identical inputs"
        ]
      ],
      "explanation": [
        "재정렬 후 요청·결과 매핑을 확인한다. 정확한 점수도 다른 요청에 붙으면 잘못된 서비스 결과다",
        "Check request-output mapping after reordering. Even a correct score becomes an incorrect service outcome if attached to another request"
      ],
      "concept": "ml-serving-gecko/request-output-mapping",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "별칭은 v8인데 오류 응답 메타데이터는 v7이다. 무엇을 확인할까?",
        "The alias points to v8 but error-response metadata says v7. What should be checked?"
      ],
      "choices": [
        [
          "실제 라우팅·인스턴스 버전·메타데이터 생성을 대조한다",
          "Reconcile actual routing, instance version and metadata generation"
        ],
        [
          "전역 별칭만이 실제 실행 버전이다",
          "The global alias alone identifies actual execution"
        ],
        [
          "메타데이터가 다르면 예측은 모두 무효다",
          "All predictions are invalid when metadata differs"
        ],
        [
          "v7 표시는 v8 실행을 증명한다",
          "A v7 label proves v8 execution"
        ]
      ],
      "explanation": [
        "실제 라우팅·인스턴스 버전·메타데이터 생성을 대조한다. 전역 별칭은 요청 당시 실행한 버전을 항상 설명하지 못한다",
        "Reconcile actual routing, instance version and metadata generation. A global alias does not always identify the version that handled a past request"
      ],
      "concept": "ml-serving-gecko/response-version-identity",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "NaN 입력이 검증을 지나 NaN 점수를 만들었다. 진단은?",
        "NaN passes validation and produces a NaN score. What is supported?"
      ],
      "choices": [
        [
          "유한값 검사나 오류 처리가 부족하다",
          "Finite-value validation or error handling is insufficient"
        ],
        [
          "숫자 자료형이면 유효 입력이다",
          "A numeric type guarantees valid input"
        ],
        [
          "NaN 점수는 정상 확률이다",
          "A NaN score is a valid probability"
        ],
        [
          "전처리 없이 점수만 숨기면 된다",
          "Only hiding the score is needed"
        ]
      ],
      "explanation": [
        "유한값 검사나 오류 처리가 부족하다. 모든 숫자 형식이 유효한 모델 입력은 아니다",
        "Finite-value validation or error handling is insufficient. Not every numeric representation is a valid model input"
      ],
      "concept": "ml-serving-gecko/input-range-validation",
      "reference": "https://mlflow.org/docs/latest/ml/model/signatures/"
    },
    {
      "prompt": [
        "추론 시간은 일정하지만 큐 깊이만 상승한다. 근거 있는 판단은?",
        "Inference time stays stable while queue depth rises. Which judgement is supported?"
      ],
      "choices": [
        [
          "유입이 현재 처리 능력을 넘는지 확인해야 한다",
          "Check whether arrival rate exceeds current processing capacity"
        ],
        [
          "유입·처리 능력 차이는 배제됐다",
          "Arrival-capacity imbalance is ruled out"
        ],
        [
          "큐 증가가 모델 계산 증가를 확정한다",
          "Queue growth proves increased model computation"
        ],
        [
          "처리 시간 일정이면 대기도 일정하다",
          "Stable processing time means stable waiting"
        ]
      ],
      "explanation": [
        "유입이 현재 처리 능력을 넘는지 확인해야 한다. 대기열은 처리 용량을 생성하지 않으며 시간 예산을 소비한다",
        "Check whether arrival rate exceeds current processing capacity. A queue does not create processing capacity and consumes the time budget"
      ],
      "concept": "ml-serving-gecko/overload-control",
      "reference": "https://sre.google/sre-book/handling-overload/"
    },
    {
      "prompt": [
        "서빙 정상이나 성숙 라벨의 재현율이 하락했다. 무엇이 확인되는가?",
        "Serving is healthy but recall on mature labels declined. What is established?"
      ],
      "choices": [
        [
          "가용 서비스와 품질 저하가 함께 존재한다",
          "Service availability and quality deterioration coexist"
        ],
        [
          "서비스 오류 증가가 확인됐다",
          "Service-error growth is established"
        ],
        [
          "품질은 서비스가 정상이면 정상이다",
          "Quality is healthy whenever service is healthy"
        ],
        [
          "지연 정상은 재현율 하락을 반증한다",
          "Healthy latency disproves recall decline"
        ]
      ],
      "explanation": [
        "가용 서비스와 품질 저하가 함께 존재한다. 대리 신호는 빠르지만 실제 결과의 품질을 자동 증명하지 않는다",
        "Service availability and quality deterioration coexist. Proxies are fast but do not automatically prove real-outcome quality"
      ],
      "concept": "ml-serving-gecko/separating-service-and-model-metrics",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    }
  ]
} satisfies AuthoredLesson;
