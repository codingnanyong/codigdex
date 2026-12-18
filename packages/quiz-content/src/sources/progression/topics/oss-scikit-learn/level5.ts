import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "scikit-learn 제약을 통합해 계획하고 검증한다.",
    "Plan and verify scikit-learn under combined constraints."
  ],
  "example": "save preprocessing, model, schema and environment together",
  "questions": [
    {
      "prompt": [
        "반복 환자 측정으로 새 환자의 미래 결과를 예측한다. 누수 없는 모델 선택·평가 설계는?\n\nSame patient may have many rows; preprocessing learns parameters; labels mature after visits.",
        "Repeated patient measurements predict future outcomes for new patients. Which model-selection/evaluation design avoids leakage?\n\nSame patient may have many rows; preprocessing learns parameters; labels mature after visits."
      ],
      "choices": [
        [
          "환자·시간 경계를 지킨 분할과 fold 내부 Pipeline, 독립 최종 평가",
          "Patient/time-respecting splits, fold-local Pipeline, and independent final evaluation"
        ],
        [
          "행 무작위 분할 후 전체 자료 scaler fit",
          "Random-row split and fit a scaler on all data"
        ],
        [
          "환자 ID만 삭제 후 무작위 분할",
          "Delete patient IDs then randomly split rows"
        ],
        [
          "모든 fold에서 같은 fitted scaler 재사용",
          "Reuse one full-data-fitted scaler in every fold"
        ]
      ],
      "explanation": [
        "집단·시간·전처리 학습 경계를 동시에 지켜야 실제 배포 조건에 맞습니다.",
        "Preserve group, time, and preprocessing-fit boundaries together to match deployment."
      ],
      "concept": "scikit-learn-l5-q1",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "누락 비용이 크고 서빙 지연도 제한된다. 기준을 모두 지키는 후보는?\n\nGate: recall>=0.90, p95<=50ms\nA: recall=.94,p95=80\nB: recall=.91,p95=45\nC: recall=.88,p95=20\nD: recall=.89,p95=55",
        "Misses are costly and serving latency is bounded. Which candidate meets all gates?\n\nGate: recall>=0.90, p95<=50ms\nA: recall=.94,p95=80\nB: recall=.91,p95=45\nC: recall=.88,p95=20\nD: recall=.89,p95=55"
      ],
      "choices": [
        [
          "B",
          "B"
        ],
        [
          "A",
          "A"
        ],
        [
          "C",
          "C"
        ],
        [
          "D",
          "D"
        ]
      ],
      "explanation": [
        "최대 recall만 고르면 지연 기준을 놓칩니다. B만 두 기준을 통과합니다.",
        "Maximizing recall alone misses the latency gate. Only B passes both."
      ],
      "concept": "scikit-learn-l5-q2",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "모델 파일만 복사했더니 열 순서와 scaler가 달라 예측이 변했다. 재현 가능한 배포 묶음은?\n\nThe service receives raw rows; rollback to the previous model is required.",
        "Copying only the model changes predictions because column order and scaler differ. Which deployment bundle is reproducible?\n\nThe service receives raw rows; rollback to the previous model is required."
      ],
      "choices": [
        [
          "전처리·모델 Pipeline, 스키마·순서, 환경·버전·입력 기준 및 복구 시험",
          "Preprocessing/model Pipeline, schema/order, environment/versions/input reference, and recovery tests"
        ],
        [
          "모델 이름과 점수만",
          "Only model name and score"
        ],
        [
          "현재 서버의 임의 scaler",
          "An arbitrary scaler from the current server"
        ],
        [
          "모든 열을 알파벳 순으로 바꿈",
          "Alphabetically reorder every column"
        ]
      ],
      "explanation": [
        "모델과 전처리·입력 계약은 하나의 실행 조합으로 검증해야 합니다.",
        "Verify the model, preprocessing, and input contract as one executable combination."
      ],
      "concept": "scikit-learn-l5-q3",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "희귀 양성이 12개뿐이고 최고 점수 차이가 0.01이다. 어떤 출시 결론이 타당한가?\n\nSome candidate folds have no positives; threshold selection used validation data.",
        "Only twelve rare positives exist and the best scores differ by 0.01. Which launch conclusion is justified?\n\nSome candidate folds have no positives; threshold selection used validation data."
      ],
      "choices": [
        [
          "양성 포함·독립성을 지킨 평가와 집단별 수·변동·추가 표본 필요성을 보고",
          "Report valid independent evaluation, per-class counts/variation, and whether more samples are needed"
        ],
        [
          "0.01 높으므로 개선 확정",
          "A 0.01 gain proves improvement"
        ],
        [
          "양성 없는 fold를 100% 성공으로 채움",
          "Fill positive-free folds as 100% success"
        ],
        [
          "test를 반복 선택에 재사용",
          "Reuse test data repeatedly for selection"
        ]
      ],
      "explanation": [
        "작은 희귀 표본에서는 점수 차이의 안정성과 평가 가능성을 먼저 확인해야 합니다.",
        "With tiny rare-class samples, establish score stability and valid evaluation before claiming improvement."
      ],
      "concept": "scikit-learn-l5-q4",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "8코어 머신에서 search n_jobs=8이고 estimator도 각 8스레드를 쓴다. 비용을 줄이되 평가 조건을 유지하려면?\n\nCV folds and candidate set are fixed; oversubscription is suspected.",
        "On an eight-core machine, search uses n_jobs=8 and each estimator uses eight threads. How can cost shrink while preserving evaluation conditions?\n\nCV folds and candidate set are fixed; oversubscription is suspected."
      ],
      "choices": [
        [
          "중첩 병렬성을 제한하고 같은 후보·fold의 시간·메모리·점수를 비교",
          "Bound nested parallelism and compare runtime/memory/scores on identical candidates and folds"
        ],
        [
          "각 스레드 수를 100으로 증가",
          "Increase every thread count to 100"
        ],
        [
          "성능이 낮은 fold를 삭제",
          "Delete low-performing folds"
        ],
        [
          "가장 빨리 끝난 후보만 평가",
          "Evaluate only the first finished candidate"
        ]
      ],
      "explanation": [
        "병렬성 계층의 곱이 자원을 초과할 수 있습니다. 평가 조건을 고정한 채 자원 설정을 비교합니다.",
        "Multiplying parallelism layers can oversubscribe resources. Compare resource settings under fixed evaluation conditions."
      ],
      "concept": "scikit-learn-l5-q5",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "레이블은 일주일 늦지만 feature missing과 latency는 바로 보인다. 모니터링·확대 정책은?\n\nThe candidate initially serves 5%; quality gates require mature labels.",
        "Labels lag a week while missingness and latency are immediately observable. Which monitoring/expansion policy fits?\n\nThe candidate initially serves 5%; quality gates require mature labels."
      ],
      "choices": [
        [
          "즉시 신호와 성숙 레이블 성능을 분리하고 품질 확인 전 노출 확대를 제한",
          "Separate immediate signals from mature-label performance and limit expansion until quality verification"
        ],
        [
          "latency가 좋으면 즉시 100% 확대",
          "Expand immediately to 100% when latency is good"
        ],
        [
          "레이블이 없으므로 모니터링 중단",
          "Stop monitoring without labels"
        ],
        [
          "첫날 정확도를 임의 생성",
          "Invent day-one accuracy"
        ]
      ],
      "explanation": [
        "운영 건강과 예측 품질은 다른 시간 축에서 검증됩니다.",
        "Operational health and predictive quality are verified on different timescales."
      ],
      "concept": "scikit-learn-l5-q6",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "새 모델은 필수 열이 늘었고 구 클라이언트는 그 열을 보내지 못한다. 안전한 전환은?\n\nOld clients remain supported for two weeks; fabricated defaults are not validated.",
        "A new model requires an extra column that old clients cannot send. Which transition is safe?\n\nOld clients remain supported for two weeks; fabricated defaults are not validated."
      ],
      "choices": [
        [
          "호환 버전·검증된 입력 정책을 두고 대표 구/신규 요청 병행 비교와 복구를 시험",
          "Provide compatible versions/validated input policy and test representative old/new requests in parallel plus recovery"
        ],
        [
          "누락값을 임의 0으로 채우고 배포",
          "Fill missing values with arbitrary zero and deploy"
        ],
        [
          "클라이언트 타입만 바꾸기",
          "Only change client types"
        ],
        [
          "모든 구 요청을 정상 성공으로 표시",
          "Show every old request as successful"
        ]
      ],
      "explanation": [
        "열 개수 변화는 입력 계약 변경입니다. 지원 중 소비자와 복구 조합을 함께 검증해야 합니다.",
        "Additional columns change the input contract. Verify supported consumers and recovery combinations together."
      ],
      "concept": "scikit-learn-l5-q7",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "전체 정확도는 상승했지만 중요한 소집단의 recall이 떨어졌다. 기준에 맞는 결론은?\n\nGate: every critical subgroup recall>=0.80\nold: overall=.90, subgroup=.84\nnew: overall=.93, subgroup=.72, subgroup n=500",
        "Overall accuracy rises but recall for a critical subgroup falls. Which conclusion respects the gate?\n\nGate: every critical subgroup recall>=0.80\nold: overall=.90, subgroup=.84\nnew: overall=.93, subgroup=.72, subgroup n=500"
      ],
      "choices": [
        [
          "집단 기준 위반으로 승격을 보류하고 원인·대안을 독립 평가",
          "Hold promotion for subgroup-gate failure and independently evaluate causes/alternatives"
        ],
        [
          "전체 .93이므로 통과",
          "Pass because overall accuracy is .93"
        ],
        [
          "소집단을 평가에서 삭제",
          "Remove the subgroup from evaluation"
        ],
        [
          "기준을 결과를 본 뒤 .70으로 낮춤",
          "Lower the gate to .70 after observing results"
        ]
      ],
      "explanation": [
        "전체 성능이 사전 집단 기준 위반을 상쇄하지 않습니다.",
        "Aggregate improvement does not override a predefined subgroup gate."
      ],
      "concept": "scikit-learn-l5-q8",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    },
    {
      "prompt": [
        "여러 알고리즘을 교차 검증 점수로 골랐다. 선택 후 일반화 성능 추정이 낙관적이지 않게 하려면?\n\nNo future production labels are available yet; an independent holdout can be reserved.",
        "Algorithms were selected by cross-validation scores. How can generalization estimation avoid reusing selection evidence optimistically?\n\nNo future production labels are available yet; an independent holdout can be reserved."
      ],
      "choices": [
        [
          "선택을 내부에 포함한 nested CV 또는 독립 holdout 평가",
          "Use nested CV including selection inside the inner loop, or an independent holdout"
        ],
        [
          "최고 내부 CV 점수를 그대로 최종값으로",
          "Use the maximum inner-CV score as final performance"
        ],
        [
          "후보를 더 많이 보고 최고값 선택",
          "Inspect more candidates and choose the maximum"
        ],
        [
          "낮은 점수 실행만 숨김",
          "Hide only low-score runs"
        ]
      ],
      "explanation": [
        "선택과 평가의 자료 역할을 분리해야 선택 편향을 줄입니다.",
        "Separate selection and evaluation roles to reduce selection bias."
      ],
      "concept": "scikit-learn-l5-q9",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "새 배포가 추론 오류를 낸다. 이전 모델 파일은 있지만 환경과 전처리 버전은 다르다. 검증된 복구는?\n\nThe previous model requires its original feature ordering and transform state.",
        "A new deployment fails inference. The old model file exists, but environment and preprocessing versions differ. What constitutes verified recovery?\n\nThe previous model requires its original feature ordering and transform state."
      ],
      "choices": [
        [
          "이전 환경·Pipeline·스키마 조합을 복원하고 대표 실패·정상 입력으로 예측·서비스를 확인",
          "Restore the previous environment/Pipeline/schema combination and verify representative failed/valid inputs and service behavior"
        ],
        [
          "옛 파일 이름만 현재 앱에 연결",
          "Only attach the old filename to the current app"
        ],
        [
          "오류 응답을 정상 예측 0으로 대체",
          "Replace errors with prediction zero"
        ],
        [
          "현재 scaler로 옛 모델을 임의 실행",
          "Run the old model with the current arbitrary scaler"
        ]
      ],
      "explanation": [
        "파일의 존재가 실행 가능한 복구 묶음을 뜻하지는 않습니다.",
        "An available file is not necessarily an executable recovery bundle."
      ],
      "concept": "scikit-learn-l5-q10",
      "reference": "https://scikit-learn.org/stable/common_pitfalls.html"
    }
  ]
} satisfies AuthoredLesson;
