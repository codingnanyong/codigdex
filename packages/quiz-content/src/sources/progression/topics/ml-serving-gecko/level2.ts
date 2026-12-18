import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "추론 계약과 지연: 구체적인 입력으로 결과를 예측한다.",
    "Inference contracts and latency: Predict results from concrete inputs."
  ],
  "example": "validate → model + matching transform → prediction\ndeadline budget = queue + features + inference + response\non unsafe input or timeout: explicit safe outcome",
  "questions": [
    {
      "prompt": [
        "모델은 특징 4개를 요구하는데 입력은 3개다. 처리는?",
        "The model requires four features but the input has three. What should happen?"
      ],
      "choices": [
        [
          "예측 전에 명시적 입력 오류로 거부한다",
          "Reject with an explicit input error before prediction"
        ],
        [
          "누락 특징을 임의 0으로 넣는다",
          "Insert an arbitrary zero for the missing feature"
        ],
        [
          "배열 길이를 무시하고 실행한다",
          "Execute while ignoring array length"
        ],
        [
          "입력 3개를 4개로 반복 복사한다",
          "Duplicate one feature to reach four"
        ]
      ],
      "explanation": [
        "예측 전에 명시적 입력 오류로 거부한다. 잘못된 형상은 모델 점수가 아니라 요청 계약 문제다",
        "Reject with an explicit input error before prediction. A malformed shape is a request-contract issue rather than a model-quality score"
      ],
      "concept": "ml-serving-gecko/inference-input-contract",
      "reference": "https://mlflow.org/docs/latest/ml/model/signatures/"
    },
    {
      "prompt": [
        "예산 200ms, 큐 40·특징 70·추론 60·응답 10ms다. 남은 여유는?",
        "Budget is 200 ms; queue=40, features=70, inference=60, response=10. What headroom remains?"
      ],
      "choices": [
        [
          "20ms",
          "20 ms"
        ],
        [
          "40ms",
          "40 ms"
        ],
        [
          "60ms",
          "60 ms"
        ],
        [
          "180ms",
          "180 ms"
        ]
      ],
      "explanation": [
        "단계 합은 40+70+60+10=180ms다. 200-180=20ms의 여유가 남는다.",
        "The stages total 40+70+60+10=180 ms, leaving 200-180=20 ms of headroom."
      ],
      "concept": "ml-serving-gecko/end-to-end-deadline-budget",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "위험 판정 모델이 시간 초과했다. 승인으로 간주해도 되는가?",
        "A risk model times out. Should the request be treated as approved?"
      ],
      "choices": [
        [
          "아니다. 업무가 정한 검토·거부 등 대체 정책을 따른다",
          "No; follow the defined review or rejection fallback policy"
        ],
        [
          "시간 초과를 승인으로 확정한다",
          "Finalize approval on timeout"
        ],
        [
          "실패를 정상 예측으로 숨긴다",
          "Hide failure as a normal prediction"
        ],
        [
          "검증 없이 이전 사용자 점수를 재사용한다",
          "Reuse a previous user's score without validation"
        ]
      ],
      "explanation": [
        "아니다. 업무가 정한 검토·거부 등 대체 정책을 따른다. 대체 결과도 모델 예측과 구분돼야 조사와 품질 평가가 가능하다",
        "No; follow the defined review or rejection fallback policy. Fallback results must be distinguishable from model predictions for investigation and quality evaluation"
      ],
      "concept": "ml-serving-gecko/safe-fallback",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "첫 요청 2초, 이후 50ms다. 배포 직후 개선할 것은?",
        "The first request takes two seconds and later requests 50 ms. What should improve after deployment?"
      ],
      "choices": [
        [
          "실제 트래픽 전 모델 로딩과 대표 입력 워밍업을 수행한다",
          "Load the model and warm up representative inputs before real traffic"
        ],
        [
          "첫 고객 요청에 로딩을 맡긴다",
          "Leave loading to the first customer request"
        ],
        [
          "프로세스 포트만 열리면 준비 완료다",
          "An open process port means ready"
        ],
        [
          "초기 지연을 지표에서 제외한다",
          "Exclude startup latency from metrics"
        ]
      ],
      "explanation": [
        "실제 트래픽 전 모델 로딩과 대표 입력 워밍업을 수행한다. 프로세스 실행과 모델 준비 완료는 다른 조건이다",
        "Load the model and warm up representative inputs before real traffic. A running process and a ready model are different conditions"
      ],
      "concept": "ml-serving-gecko/model-warmup",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "배치 대기 30ms와 실행 40ms가 직렬이다. 첫 항목의 최소 경로 시간은?",
        "Batch waiting is 30 ms followed by 40 ms execution. What is the first item's path time?"
      ],
      "choices": [
        [
          "70ms",
          "70 ms"
        ],
        [
          "40ms",
          "40 ms"
        ],
        [
          "30ms",
          "30 ms"
        ],
        [
          "10ms",
          "10 ms"
        ]
      ],
      "explanation": [
        "주어진 직렬 경로는 배치 대기 30ms + 실행 40ms = 70ms다. 처리량 개선과 대기 시간은 별도로 확인한다.",
        "The stated serial path is 30 ms batch wait + 40 ms execution = 70 ms. Verify throughput gains and waiting time separately."
      ],
      "concept": "ml-serving-gecko/batched-inference",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "두 입력 결과가 역순으로 도착한다. 안전한 연결 방법은?",
        "Two results arrive in reverse order. What safely associates them?"
      ],
      "choices": [
        [
          "요청 식별자나 보장된 매핑 규칙으로 연결한다",
          "Use request identifiers or guaranteed mapping rules"
        ],
        [
          "도착 순서만 원래 입력 순서로 본다",
          "Assume arrival order equals input order"
        ],
        [
          "사용자 구분 없이 앞에서부터 붙인다",
          "Assign in sequence without user distinction"
        ],
        [
          "점수 크기로 요청을 추정한다",
          "Guess the request from score magnitude"
        ]
      ],
      "explanation": [
        "요청 식별자나 보장된 매핑 규칙으로 연결한다. 정확한 점수도 다른 요청에 붙으면 잘못된 서비스 결과다",
        "Use request identifiers or guaranteed mapping rules. Even a correct score becomes an incorrect service outcome if attached to another request"
      ],
      "concept": "ml-serving-gecko/request-output-mapping",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "카나리와 구 모델이 공존한다. 오류 분석에 남길 것은?",
        "Canary and old models coexist. What should be recorded for error analysis?"
      ],
      "choices": [
        [
          "실제 응답의 모델·변환 버전과 안전한 추적 ID다",
          "Actual model and transform versions plus a safe trace ID"
        ],
        [
          "현재 전역 별칭만 기록한다",
          "Record only the current global alias"
        ],
        [
          "모델 파일 이름 없이 점수만 기록한다",
          "Record only scores without model identity"
        ],
        [
          "토큰 원문을 버전 대신 기록한다",
          "Record raw tokens instead of version identity"
        ]
      ],
      "explanation": [
        "실제 응답의 모델·변환 버전과 안전한 추적 ID다. 전역 별칭은 요청 당시 실행한 버전을 항상 설명하지 못한다",
        "Actual model and transform versions plus a safe trace ID. A global alias does not always identify the version that handled a past request"
      ],
      "concept": "ml-serving-gecko/response-version-identity",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "특징은 0–1만 허용한다. 1.2 입력의 계약 처리는?",
        "A feature permits only values from zero to one. What should happen to input 1.2?"
      ],
      "choices": [
        [
          "정한 범위 오류 정책을 적용한다",
          "Apply the defined out-of-range error policy"
        ],
        [
          "검사 없이 모델에 전달한다",
          "Pass it to the model without checking"
        ],
        [
          "조용히 범위 안으로 바꾼다",
          "Silently clamp it into range"
        ],
        [
          "형식이 숫자니 유효하다고 본다",
          "Treat it as valid because its type is numeric"
        ]
      ],
      "explanation": [
        "정한 범위 오류 정책을 적용한다. 모든 숫자 형식이 유효한 모델 입력은 아니다",
        "Apply the defined out-of-range error policy. Not every numeric representation is a valid model input"
      ],
      "concept": "ml-serving-gecko/input-range-validation",
      "reference": "https://mlflow.org/docs/latest/ml/model/signatures/"
    },
    {
      "prompt": [
        "처리 용량이 초당 100건인데 200건이 계속 들어온다. 제한 없는 큐는?",
        "Capacity is 100 requests per second and 200 arrive continuously. What happens with an unbounded queue?"
      ],
      "choices": [
        [
          "대기열과 지연이 계속 증가할 수 있다",
          "Queue size and latency can keep growing"
        ],
        [
          "큐가 저절로 소진된다",
          "The queue drains by itself"
        ],
        [
          "지연은 유입량과 무관하다",
          "Latency is independent of arrivals"
        ],
        [
          "처리량이 자동으로 초당 200건이 된다",
          "Capacity automatically becomes 200 per second"
        ]
      ],
      "explanation": [
        "대기열과 지연이 계속 증가할 수 있다. 대기열은 처리 용량을 생성하지 않으며 시간 예산을 소비한다",
        "Queue size and latency can keep growing. A queue does not create processing capacity and consumes the time budget"
      ],
      "concept": "ml-serving-gecko/overload-control",
      "reference": "https://sre.google/sre-book/handling-overload/"
    },
    {
      "prompt": [
        "오류 0%이고 지연 정상이다. 모델 정확도도 증명됐는가?",
        "Errors are zero and latency is healthy. Is model accuracy proven too?"
      ],
      "choices": [
        [
          "아니다. 실제 라벨 기반 품질 평가가 별도로 필요하다",
          "No; outcome-label quality evaluation is separately required"
        ],
        [
          "그렇다. 오류 0%가 정확도 100%다",
          "Yes; zero service errors means 100% accuracy"
        ],
        [
          "그렇다. 지연이 낮으면 라벨이 필요 없다",
          "Yes; low latency removes the need for labels"
        ],
        [
          "그렇다. 응답 성공이 품질을 증명한다",
          "Yes; successful responses prove quality"
        ]
      ],
      "explanation": [
        "아니다. 실제 라벨 기반 품질 평가가 별도로 필요하다. 대리 신호는 빠르지만 실제 결과의 품질을 자동 증명하지 않는다",
        "No; outcome-label quality evaluation is separately required. Proxies are fast but do not automatically prove real-outcome quality"
      ],
      "concept": "ml-serving-gecko/separating-service-and-model-metrics",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    }
  ]
} satisfies AuthoredLesson;
