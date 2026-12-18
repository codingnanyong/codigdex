import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "추론 계약과 지연: 제약을 통합하고 실행·검증 계획을 고른다.",
    "Inference contracts and latency: Combine constraints into an action and verification plan."
  ],
  "example": "validate → model + matching transform → prediction\ndeadline budget = queue + features + inference + response\non unsafe input or timeout: explicit safe outcome",
  "questions": [
    {
      "prompt": [
        "외부 입력 오류와 빠른 응답 요구가 있다. 계획은?",
        "External inputs can be malformed and responses must be fast. Which plan fits?"
      ],
      "choices": [
        [
          "저렴한 계약 검증을 앞에 두고 잘못된 입력의 오류·자원 사용을 시험한다",
          "Place inexpensive validation first and test errors and resource use for malformed inputs"
        ],
        [
          "단계별 남은 예산을 전파하고 큐·특징·추론 최악 조합의 종료를 시험한다",
          "Propagate remaining budget across stages and test termination under worst-case queue, feature and inference combinations"
        ],
        [
          "준비 단계에 로딩·워밍업을 포함하고 확장 중 초기 지연과 용량을 검증한다",
          "Include loading and warmup in readiness and verify startup latency and capacity during scaling"
        ],
        [
          "응답별 버전으로 영향 범위를 분리하고 해당 번들 복귀 후 지표를 대조한다",
          "Separate impact by response version and compare metrics after reverting the affected bundle"
        ]
      ],
      "explanation": [
        "저렴한 계약 검증을 앞에 두고 잘못된 입력의 오류·자원 사용을 시험한다. 잘못된 형상은 모델 점수가 아니라 요청 계약 문제다",
        "Place inexpensive validation first and test errors and resource use for malformed inputs. A malformed shape is a request-contract issue rather than a model-quality score"
      ],
      "concept": "ml-serving-gecko/inference-input-contract",
      "reference": "https://mlflow.org/docs/latest/ml/model/signatures/"
    },
    {
      "prompt": [
        "총 한도 200ms이며 특징 조회 지연이 변한다. 계획은?",
        "The total limit is 200 ms and feature-retrieval latency varies. Which plan fits?"
      ],
      "choices": [
        [
          "단계별 남은 예산을 전파하고 큐·특징·추론 최악 조합의 종료를 시험한다",
          "Propagate remaining budget across stages and test termination under worst-case queue, feature and inference combinations"
        ],
        [
          "위험도별 대체 정책을 합의하고 장애 중 결정·후속 검토·복귀를 시험한다",
          "Agree on risk-specific fallbacks and test decisions, follow-up review and recovery during failures"
        ],
        [
          "배치 크기·대기 상한을 함께 조정하고 대표 부하의 지연·처리량을 비교한다",
          "Tune batch size and wait cap together and compare latency and throughput under representative load"
        ],
        [
          "허용 범위와 명시적 거부를 계약화하고 경계·비유한값 응답을 시험한다",
          "Contract the range and explicit rejection and test boundary and nonfinite responses"
        ]
      ],
      "explanation": [
        "단계별 남은 예산을 전파하고 큐·특징·추론 최악 조합의 종료를 시험한다. 한 단계의 제한 시간 준수가 전체 예산 준수를 보장하지 않는다",
        "Propagate remaining budget across stages and test termination under worst-case queue, feature and inference combinations. Meeting one stage's timeout does not ensure meeting the overall budget"
      ],
      "concept": "ml-serving-gecko/end-to-end-deadline-budget",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "가용성과 위험 통제가 모두 필요하다. 계획은?",
        "Availability and risk control are both required. Which plan fits?"
      ],
      "choices": [
        [
          "위험도별 대체 정책을 합의하고 장애 중 결정·후속 검토·복귀를 시험한다",
          "Agree on risk-specific fallbacks and test decisions, follow-up review and recovery during failures"
        ],
        [
          "준비 단계에 로딩·워밍업을 포함하고 확장 중 초기 지연과 용량을 검증한다",
          "Include loading and warmup in readiness and verify startup latency and capacity during scaling"
        ],
        [
          "내부 상관 키로 결과를 복원하고 역순·부분 실패에서 교차 사용자 누출을 시험한다",
          "Restore results using internal correlation keys and test cross-user leakage under reversal and partial failure"
        ],
        [
          "큐·동시성 상한과 명시적 거절을 두고 과부하 후 정상 회복을 검증한다",
          "Bound queueing and concurrency, reject explicitly and verify recovery after overload"
        ]
      ],
      "explanation": [
        "위험도별 대체 정책을 합의하고 장애 중 결정·후속 검토·복귀를 시험한다. 대체 결과도 모델 예측과 구분돼야 조사와 품질 평가가 가능하다",
        "Agree on risk-specific fallbacks and test decisions, follow-up review and recovery during failures. Fallback results must be distinguishable from model predictions for investigation and quality evaluation"
      ],
      "concept": "ml-serving-gecko/safe-fallback",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "자동 확장으로 새 인스턴스가 자주 생긴다. 계획은?",
        "Autoscaling frequently creates new instances. Which plan fits?"
      ],
      "choices": [
        [
          "준비 단계에 로딩·워밍업을 포함하고 확장 중 초기 지연과 용량을 검증한다",
          "Include loading and warmup in readiness and verify startup latency and capacity during scaling"
        ],
        [
          "배치 크기·대기 상한을 함께 조정하고 대표 부하의 지연·처리량을 비교한다",
          "Tune batch size and wait cap together and compare latency and throughput under representative load"
        ],
        [
          "응답별 버전으로 영향 범위를 분리하고 해당 번들 복귀 후 지표를 대조한다",
          "Separate impact by response version and compare metrics after reverting the affected bundle"
        ],
        [
          "서비스 관문과 초기 대리 신호를 감시하고 라벨 성숙 후 품질 확인 전까지 확대를 제한한다",
          "Monitor service gates and early proxies and limit expansion until quality is checked after label maturity"
        ]
      ],
      "explanation": [
        "준비 단계에 로딩·워밍업을 포함하고 확장 중 초기 지연과 용량을 검증한다. 프로세스 실행과 모델 준비 완료는 다른 조건이다",
        "Include loading and warmup in readiness and verify startup latency and capacity during scaling. A running process and a ready model are different conditions"
      ],
      "concept": "ml-serving-gecko/model-warmup",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "처리량과 p95 한도가 모두 중요하다. 계획은?",
        "Throughput and a p95 limit are both important. Which plan fits?"
      ],
      "choices": [
        [
          "배치 크기·대기 상한을 함께 조정하고 대표 부하의 지연·처리량을 비교한다",
          "Tune batch size and wait cap together and compare latency and throughput under representative load"
        ],
        [
          "내부 상관 키로 결과를 복원하고 역순·부분 실패에서 교차 사용자 누출을 시험한다",
          "Restore results using internal correlation keys and test cross-user leakage under reversal and partial failure"
        ],
        [
          "허용 범위와 명시적 거부를 계약화하고 경계·비유한값 응답을 시험한다",
          "Contract the range and explicit rejection and test boundary and nonfinite responses"
        ],
        [
          "저렴한 계약 검증을 앞에 두고 잘못된 입력의 오류·자원 사용을 시험한다",
          "Place inexpensive validation first and test errors and resource use for malformed inputs"
        ]
      ],
      "explanation": [
        "배치 크기·대기 상한을 함께 조정하고 대표 부하의 지연·처리량을 비교한다. 배치는 효율과 대기 시간 사이의 거래를 만든다",
        "Tune batch size and wait cap together and compare latency and throughput under representative load. Batching trades efficiency against waiting time"
      ],
      "concept": "ml-serving-gecko/batched-inference",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "비동기 배치와 사용자 격리가 필요하다. 계획은?",
        "Asynchronous batching must preserve user isolation. Which plan fits?"
      ],
      "choices": [
        [
          "내부 상관 키로 결과를 복원하고 역순·부분 실패에서 교차 사용자 누출을 시험한다",
          "Restore results using internal correlation keys and test cross-user leakage under reversal and partial failure"
        ],
        [
          "응답별 버전으로 영향 범위를 분리하고 해당 번들 복귀 후 지표를 대조한다",
          "Separate impact by response version and compare metrics after reverting the affected bundle"
        ],
        [
          "큐·동시성 상한과 명시적 거절을 두고 과부하 후 정상 회복을 검증한다",
          "Bound queueing and concurrency, reject explicitly and verify recovery after overload"
        ],
        [
          "단계별 남은 예산을 전파하고 큐·특징·추론 최악 조합의 종료를 시험한다",
          "Propagate remaining budget across stages and test termination under worst-case queue, feature and inference combinations"
        ]
      ],
      "explanation": [
        "내부 상관 키로 결과를 복원하고 역순·부분 실패에서 교차 사용자 누출을 시험한다. 정확한 점수도 다른 요청에 붙으면 잘못된 서비스 결과다",
        "Restore results using internal correlation keys and test cross-user leakage under reversal and partial failure. Even a correct score becomes an incorrect service outcome if attached to another request"
      ],
      "concept": "ml-serving-gecko/request-output-mapping",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "문제가 특정 카나리에서만 나타난다. 계획은?",
        "A problem occurs only on a particular canary. Which plan fits?"
      ],
      "choices": [
        [
          "응답별 버전으로 영향 범위를 분리하고 해당 번들 복귀 후 지표를 대조한다",
          "Separate impact by response version and compare metrics after reverting the affected bundle"
        ],
        [
          "허용 범위와 명시적 거부를 계약화하고 경계·비유한값 응답을 시험한다",
          "Contract the range and explicit rejection and test boundary and nonfinite responses"
        ],
        [
          "서비스 관문과 초기 대리 신호를 감시하고 라벨 성숙 후 품질 확인 전까지 확대를 제한한다",
          "Monitor service gates and early proxies and limit expansion until quality is checked after label maturity"
        ],
        [
          "위험도별 대체 정책을 합의하고 장애 중 결정·후속 검토·복귀를 시험한다",
          "Agree on risk-specific fallbacks and test decisions, follow-up review and recovery during failures"
        ]
      ],
      "explanation": [
        "응답별 버전으로 영향 범위를 분리하고 해당 번들 복귀 후 지표를 대조한다. 전역 별칭은 요청 당시 실행한 버전을 항상 설명하지 못한다",
        "Separate impact by response version and compare metrics after reverting the affected bundle. A global alias does not always identify the version that handled a past request"
      ],
      "concept": "ml-serving-gecko/response-version-identity",
      "reference": "https://mlflow.org/docs/latest/ml/deployment/"
    },
    {
      "prompt": [
        "극단값도 실제로 올 수 있고 조용한 보정은 금지다. 계획은?",
        "Extreme inputs can occur and silent correction is forbidden. Which plan fits?"
      ],
      "choices": [
        [
          "허용 범위와 명시적 거부를 계약화하고 경계·비유한값 응답을 시험한다",
          "Contract the range and explicit rejection and test boundary and nonfinite responses"
        ],
        [
          "큐·동시성 상한과 명시적 거절을 두고 과부하 후 정상 회복을 검증한다",
          "Bound queueing and concurrency, reject explicitly and verify recovery after overload"
        ],
        [
          "저렴한 계약 검증을 앞에 두고 잘못된 입력의 오류·자원 사용을 시험한다",
          "Place inexpensive validation first and test errors and resource use for malformed inputs"
        ],
        [
          "준비 단계에 로딩·워밍업을 포함하고 확장 중 초기 지연과 용량을 검증한다",
          "Include loading and warmup in readiness and verify startup latency and capacity during scaling"
        ]
      ],
      "explanation": [
        "허용 범위와 명시적 거부를 계약화하고 경계·비유한값 응답을 시험한다. 모든 숫자 형식이 유효한 모델 입력은 아니다",
        "Contract the range and explicit rejection and test boundary and nonfinite responses. Not every numeric representation is a valid model input"
      ],
      "concept": "ml-serving-gecko/input-range-validation",
      "reference": "https://mlflow.org/docs/latest/ml/model/signatures/"
    },
    {
      "prompt": [
        "엄격한 지연과 제한된 GPU가 있다. 계획은?",
        "Latency is strict and GPU capacity is limited. Which plan fits?"
      ],
      "choices": [
        [
          "큐·동시성 상한과 명시적 거절을 두고 과부하 후 정상 회복을 검증한다",
          "Bound queueing and concurrency, reject explicitly and verify recovery after overload"
        ],
        [
          "서비스 관문과 초기 대리 신호를 감시하고 라벨 성숙 후 품질 확인 전까지 확대를 제한한다",
          "Monitor service gates and early proxies and limit expansion until quality is checked after label maturity"
        ],
        [
          "단계별 남은 예산을 전파하고 큐·특징·추론 최악 조합의 종료를 시험한다",
          "Propagate remaining budget across stages and test termination under worst-case queue, feature and inference combinations"
        ],
        [
          "배치 크기·대기 상한을 함께 조정하고 대표 부하의 지연·처리량을 비교한다",
          "Tune batch size and wait cap together and compare latency and throughput under representative load"
        ]
      ],
      "explanation": [
        "큐·동시성 상한과 명시적 거절을 두고 과부하 후 정상 회복을 검증한다. 대기열은 처리 용량을 생성하지 않으며 시간 예산을 소비한다",
        "Bound queueing and concurrency, reject explicitly and verify recovery after overload. A queue does not create processing capacity and consumes the time budget"
      ],
      "concept": "ml-serving-gecko/overload-control",
      "reference": "https://sre.google/sre-book/handling-overload/"
    },
    {
      "prompt": [
        "라벨은 일주일 뒤 오며 출시 직후 판단이 필요하다. 계획은?",
        "Labels arrive a week later but immediate rollout decisions are needed. Which plan fits?"
      ],
      "choices": [
        [
          "서비스 관문과 초기 대리 신호를 감시하고 라벨 성숙 후 품질 확인 전까지 확대를 제한한다",
          "Monitor service gates and early proxies and limit expansion until quality is checked after label maturity"
        ],
        [
          "저렴한 계약 검증을 앞에 두고 잘못된 입력의 오류·자원 사용을 시험한다",
          "Place inexpensive validation first and test errors and resource use for malformed inputs"
        ],
        [
          "위험도별 대체 정책을 합의하고 장애 중 결정·후속 검토·복귀를 시험한다",
          "Agree on risk-specific fallbacks and test decisions, follow-up review and recovery during failures"
        ],
        [
          "내부 상관 키로 결과를 복원하고 역순·부분 실패에서 교차 사용자 누출을 시험한다",
          "Restore results using internal correlation keys and test cross-user leakage under reversal and partial failure"
        ]
      ],
      "explanation": [
        "서비스 관문과 초기 대리 신호를 감시하고 라벨 성숙 후 품질 확인 전까지 확대를 제한한다. 대리 신호는 빠르지만 실제 결과의 품질을 자동 증명하지 않는다",
        "Monitor service gates and early proxies and limit expansion until quality is checked after label maturity. Proxies are fast but do not automatically prove real-outcome quality"
      ],
      "concept": "ml-serving-gecko/separating-service-and-model-metrics",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    }
  ]
} satisfies AuthoredLesson;
