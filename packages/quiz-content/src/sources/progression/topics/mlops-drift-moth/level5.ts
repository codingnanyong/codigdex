import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "데이터·라벨 지연·비용·운영 제약을 함께 저울질해 실행 계획과 검증 방법을 고른다",
    "Weigh data, label delay, cost and operational constraints to choose an actionable plan with verification"
  ],
  "example": "signal              evidence               action\ncontract breach     type/null/range rule   quarantine source, page owner\ninput drift only    distance > threshold   ticket, check proxy by segment\nmatured-label drop  metric < target        evaluate retrain candidate",
  "questions": [
    {
      "prompt": [
        "새 결제사 연동 뒤 특징 3개가 이동했다. 라벨은 45일 지연되고, 1주 섀도 평가가 가능하다. 가장 적절한 계획은?",
        "After a new payment-partner integration, 3 features shifted. Labels lag 45 days; a one-week shadow evaluation is possible. Best plan?"
      ],
      "choices": [
        [
          "새 결제사 구간의 입력 계약부터 검증하고, 구간별 대리 지표를 보며, 성숙 라벨로 재학습 여부를 판단한다",
          "Validate the new partner's input contract, watch segment proxies, and decide on retraining with matured labels"
        ],
        [
          "지난주 자료로 즉시 재학습해 배포한다",
          "Retrain on last week's data and deploy at once"
        ],
        [
          "라벨이 올 때까지 45일간 아무것도 하지 않는다",
          "Do nothing for 45 days until labels arrive"
        ],
        [
          "근거 없이 이전 모델 버전으로 되돌린다",
          "Roll back to an older model version without evidence"
        ]
      ],
      "explanation": [
        "변화가 연동 시점에 생겼으니 계약 결함부터 배제한다. 즉시 재학습은 결함 데이터를 학습할 위험이 있고, 무대응은 결함을 방치하며, 근거 없는 롤백은 같은 입력 문제를 그대로 남긴다.",
        "The shift coincides with the integration, so rule out a contract defect first. Immediate retraining risks learning bad data, waiting leaves a defect in place, and an unjustified rollback keeps the same input problem."
      ],
      "concept": "drift-triage-plan",
      "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-model-quality.html"
    },
    {
      "prompt": [
        "매년 12월 드리프트 경보가 수십 건 쏟아지지만 라벨 성능은 유지됐다. 당직 피로를 줄이면서 실제 문제는 잡으려면?",
        "Every December dozens of drift alerts fire while labeled performance holds. How can on-call fatigue drop while real problems are still caught?"
      ],
      "choices": [
        [
          "작년 같은 기간을 기준으로 쓰고 효과 크기 하한을 두며, 작년 자료를 재생해 경보 수와 과거 사고 탐지를 확인한다",
          "Use last year's same period as the baseline, add an effect-size floor, and replay last year to check alert counts and past-incident detection"
        ],
        [
          "모든 임계값을 일괄적으로 크게 올린다",
          "Raise every threshold sharply across the board"
        ],
        [
          "12월에는 모니터링을 끈다",
          "Turn monitoring off in December"
        ],
        [
          "경보와 무관하게 매주 재학습한다",
          "Retrain weekly regardless of alerts"
        ]
      ],
      "explanation": [
        "계절 기준은 예상된 이동만 걸러 낸다. 일괄 상향이나 중단은 실제 결함까지 놓치고, 정기 재학습은 결함 데이터도 학습한다. 재생 검증으로 오경보와 놓침을 함께 확인한다.",
        "A seasonal baseline filters only the expected shift. Blanket threshold raises or shutdowns also miss real defects, and scheduled retraining learns bad data too. Replay checks both false alarms and misses."
      ],
      "concept": "seasonal-baseline",
      "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html"
    },
    {
      "prompt": [
        "특징이 300개이고 당직자는 1명이다. 가장 적절한 경보 설계는?",
        "There are 300 features and one on-call engineer. Which alerting design fits best?"
      ],
      "choices": [
        [
          "중요 특징을 우선하고, FDR 보정과 효과 크기 하한을 두며, 성능 대리 지표와 함께일 때만 호출하고, 과거 사고 재생으로 검증한다",
          "Prioritize important features, apply FDR control and an effect-size floor, page only alongside a performance proxy, and verify by replaying past incidents"
        ],
        [
          "어느 특징이든 p < 0.05면 호출한다",
          "Page whenever any feature has p < 0.05"
        ],
        [
          "평균 거리 하나만 보고 경보한다",
          "Alert on a single averaged distance only"
        ],
        [
          "경보를 없애고 월 1회 보고서만 본다",
          "Remove alerts and review a monthly report"
        ]
      ],
      "explanation": [
        "보정 없이 검정하면 변화가 없어도 오경보가 약 15개(300 × 0.05) 난다. 평균 하나는 핵심 특징의 큰 변화를 희석하고, 월간 보고는 계약 결함을 너무 늦게 잡는다. 과거 사고 재생으로 놓침 여부를 확인한다.",
        "Uncorrected tests yield about 15 false alerts (300 × 0.05) even with no drift. One average dilutes a large shift in a key feature, and a monthly report catches contract breaks too late. Replaying incidents checks for misses."
      ],
      "concept": "alert-prioritization",
      "reference": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.false_discovery_control.html"
    },
    {
      "prompt": [
        "한 현장의 펌웨어 갱신 뒤 그 현장의 temp가 °F로 들어온다. 다른 현장은 정상이다. 가장 적절한 계획은?",
        "After a firmware update at one site, its temp arrives in °F; other sites are normal. Best plan?"
      ],
      "choices": [
        [
          "수집 단계에 현장별 단위·범위 검사를 두어 해당 출처를 격리하고 담당자에게 알리며, 문제 자료를 재생해 검사가 잡는지 확인한다",
          "Add per-source unit/range checks at ingestion, quarantine that source, notify its owner, and replay the bad data to confirm the check catches it"
        ],
        [
          "°F 자료를 섞어 재학습해 모델이 적응하게 한다",
          "Retrain on the mixed °F data so the model adapts"
        ],
        [
          "전체 temp 임계값을 넓혀 경보를 멈춘다",
          "Widen the global temp threshold to stop alerts"
        ],
        [
          "모델에서 temp 특징을 영구 제거한다",
          "Permanently remove temp from the model"
        ]
      ],
      "explanation": [
        "결함은 한 출처의 단위 문제다. 섞어서 학습하면 같은 값이 두 가지 의미를 갖게 되고, 임계값 확대는 다른 결함까지 숨기며, 특징 제거는 정상 현장의 정보까지 버린다.",
        "The defect is one source's unit. Mixing it into training gives one value two meanings, widening thresholds hides other defects, and dropping the feature discards information from healthy sites."
      ],
      "concept": "source-quarantine",
      "reference": "https://www.tensorflow.org/tfx/data_validation/get_started"
    },
    {
      "prompt": [
        "변화가 확인돼 재학습 후보를 만들었다. 최근 기간에서는 +1%p지만 안정적인 집단에서는 −4%p다. 어떻게 판단할까?",
        "Drift was confirmed and a retrained candidate built. It gains +1 pt on the recent period but loses 4 pts on a stable segment. How should it be decided?"
      ],
      "choices": [
        [
          "합의한 집단별 기준으로 시간 분할 평가를 하고, 기준에 못 미치면 승격하지 않고 원인을 조사한다",
          "Evaluate on time-split data against agreed per-segment criteria; if unmet, do not promote and investigate"
        ],
        [
          "최근 성능이 올랐으니 바로 승격한다",
          "Promote at once because recent performance rose"
        ],
        [
          "두 수치의 단순 평균이 −1.5이니 폐기한다",
          "Discard it because the simple average is −1.5"
        ],
        [
          "안정적인 집단을 평가 자료에서 뺀다",
          "Drop the stable segment from evaluation"
        ]
      ],
      "explanation": [
        "변화에 대응하느라 다른 집단을 해쳐서는 안 된다. 최근 수치만 보면 퇴행을 놓치고, 단순 평균은 집단의 크기와 중요도를 무시하며, 평가에서 빼는 것은 문제를 숨긴다.",
        "A drift fix must not harm other segments. Looking only at recent gains misses the regression, a simple average ignores segment size and importance, and excluding the segment hides the problem."
      ],
      "concept": "segment-aware-retraining",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "새벽 2시 예측 드리프트 경보와 함께 피처 스토어 갱신 지연, p99 지연 상승이 관측됐다. 첫 조치와 확인 방법은?",
        "A 2 a.m. prediction-drift alert coincides with feature-store update lag and higher p99 latency. What is the first action and check?"
      ],
      "choices": [
        [
          "특징 신선도와 서빙 상태를 먼저 확인하고, 특징 타임스탬프가 정상화된 뒤 드리프트가 사라지는지 본다",
          "Check feature freshness and serving health first, then see whether drift clears once feature timestamps recover"
        ],
        [
          "즉시 재학습을 시작한다",
          "Start retraining immediately"
        ],
        [
          "드리프트 임계값을 올린다",
          "Raise the drift threshold"
        ],
        [
          "사용자 행동이 바뀌었다고 보고한다",
          "Report that user behavior changed"
        ]
      ],
      "explanation": [
        "오래된 특징은 출력 분포를 바꿔 드리프트처럼 보일 수 있다. 파이프라인 문제를 확인하기 전에 재학습·임계값 조정·행동 변화 결론을 내릴 근거는 없다. 복구 뒤 경보가 해소되는지로 가설을 검증한다.",
        "Stale features can shift outputs and look like drift. Retraining, threshold changes or behavior claims are unsupported before ruling out the pipeline. Whether the alert clears after recovery tests the hypothesis."
      ],
      "concept": "stale-features",
      "reference": "https://sre.google/sre-book/monitoring-distributed-systems/"
    },
    {
      "prompt": [
        "새 모델의 섀도 시험에서 학습-서빙 편향이 반복된다. 학습팀과 서빙팀이 특징 코드를 따로 작성한다. 지속 가능한 계획은?",
        "Shadow tests of a new model keep showing training–serving skew; training and serving teams write separate feature code. Sustainable plan?"
      ],
      "choices": [
        [
          "서빙에서 쓴 특징을 기록해 학습에 쓰거나 변환 코드를 공유하고, 섀도의 편향 검사 통과를 출시 조건으로 둔다",
          "Log serving-time features for training or share transform code, and require the shadow skew check to pass before launch"
        ],
        [
          "편향 경보를 끄고 출시한다",
          "Disable the skew alert and launch"
        ],
        [
          "서빙 값을 학습 분포에 맞게 사후 조정한다",
          "Post-adjust serving values to match the training distribution"
        ],
        [
          "학습 자료를 늘리면 해결된다",
          "More training data will fix it"
        ]
      ],
      "explanation": [
        "원인은 두 경로의 구현 차이다. 경보를 끄거나 값을 사후 보정해도 불일치는 남고, 자료의 양은 변환 차이와 무관하다.",
        "The cause is two different implementations. Silencing the alert or post-adjusting values leaves the mismatch in place, and data volume has nothing to do with a transform difference."
      ],
      "concept": "skew-prevention",
      "reference": "https://developers.google.com/machine-learning/guides/rules-of-ml"
    },
    {
      "prompt": [
        "전량 수집은 비용이 너무 크다. 트래픽의 0.5%인 희귀 집단도 일별로 감시해야 한다. 적절한 수집 계획은?",
        "Capturing 100% is too costly. A rare segment is 0.5% of traffic but must be monitored daily. Which capture plan fits?"
      ],
      "choices": [
        [
          "층화 표본으로 희귀 집단을 더 많이 수집하고 표본 가중치를 기록하며, 창마다 집단별 최소 행 수를 확인한다",
          "Stratify: oversample the rare segment, record sampling weights, and check per-segment minimum rows per window"
        ],
        [
          "전체를 1% 균등 표본으로 수집한다",
          "Capture a uniform 1% sample"
        ],
        [
          "실패한 요청만 수집한다",
          "Capture only failed requests"
        ],
        [
          "수집을 끄고 월간 집계만 본다",
          "Stop capture and use monthly aggregates"
        ]
      ],
      "explanation": [
        "1% 균등 표본이면 희귀 집단은 전체의 0.005%만 남아 일별 검정력이 부족하다. 실패 요청만 모으면 표본이 편향되고, 월간 집계는 일별 요구를 채우지 못한다. 가중치를 남겨야 전체 추정을 복원할 수 있다.",
        "A uniform 1% sample leaves only 0.005% of all traffic from the rare segment, too little daily power. Failed-only capture is biased, and monthly aggregates miss the daily requirement. Recorded weights allow unbiased overall estimates."
      ],
      "concept": "stratified-capture",
      "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-data-capture.html"
    },
    {
      "prompt": [
        "사기 비율이 1%→3%로 늘었다. 성숙 라벨로 본 재현율은 유지되고, 검토 대기열 용량은 고정이다. 적절한 대응은?",
        "Fraud prevalence rose 1%→3%. On matured labels recall holds, and review-queue capacity is fixed. Appropriate response?"
      ],
      "choices": [
        [
          "최근 라벨 자료로 용량과 비용에 맞는 결정 임계값을 재검토하고, 다음 성숙 창에서 정밀도·재현율을 확인한다",
          "Revisit the decision threshold for capacity and cost on recent labeled data, then confirm precision and recall on the next matured window"
        ],
        [
          "재현율이 유지되니 아무것도 바꾸지 않는다",
          "Change nothing because recall holds"
        ],
        [
          "대기열을 무시하고 경보 건을 전부 차단한다",
          "Ignore the queue and block every flagged case"
        ],
        [
          "모델을 처음부터 다시 설계한다",
          "Redesign the model from scratch"
        ]
      ],
      "explanation": [
        "유병률이 세 배가 되면 같은 임계값에서도 경보량이 늘어 고정 용량을 넘을 수 있다. 성능이 유지되니 재설계할 근거는 없고, 무대응이나 일괄 차단은 운영 제약을 무시한다.",
        "Tripled prevalence raises alert volume at the same threshold, which can exceed fixed capacity. Performance holds, so a redesign is unjustified, and doing nothing or blocking everything ignores the operational constraint."
      ],
      "concept": "threshold-under-prevalence-shift",
      "reference": "https://scikit-learn.org/stable/modules/classification_threshold.html"
    },
    {
      "prompt": [
        "드리프트 경보 대응 절차(runbook)를 만든다. 가장 실행 가능한 설계는?",
        "You are writing a drift-alert runbook. Which design is most actionable?"
      ],
      "choices": [
        [
          "계약 위반은 격리·호출, 입력 변화만 있으면 티켓·대리 지표 확인, 성숙 라벨의 성능 하락은 재학습 평가로 나누고, 과거 사고로 모의 훈련한다",
          "Tier it: contract breaches quarantine and page; input-only drift opens a ticket and checks proxies; matured-label drops trigger retrain evaluation; rehearse with past incidents"
        ],
        [
          "모든 경보를 같은 우선순위로 호출한다",
          "Page every alert at the same priority"
        ],
        [
          "모든 경보에 자동 재학습을 연결한다",
          "Wire every alert to automatic retraining"
        ],
        [
          "성능 하락 경보만 남기고 나머지는 지운다",
          "Keep only performance-drop alerts and delete the rest"
        ]
      ],
      "explanation": [
        "증거의 종류에 따라 위험과 대응이 다르다. 똑같이 호출하면 피로가 쌓이고, 자동 재학습은 결함 데이터를 학습하며, 성능 경보만 남기면 라벨이 늦는 동안 계약 결함을 놓친다.",
        "Different evidence carries different risk and response. Uniform paging causes fatigue, automatic retraining learns bad data, and keeping only performance alerts misses contract breaks while labels lag."
      ],
      "concept": "tiered-runbook",
      "reference": "https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor.html"
    }
  ]
} satisfies AuthoredLesson;
