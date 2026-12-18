import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "품질·지연·자원·라벨 지연·하위 집단 제약을 함께 저울질해 실행 계획과 검증 방법을 고른다",
    "Weigh quality, latency, capacity, label delay and subgroup constraints together to pick an actionable plan and its verification"
  ],
  "example": "gate          threshold         candidate\nAUC (time)    >= current+0.01   +0.02\np99 latency   <= 200 ms          180 ms (current 120)\nerror rate    <= 0.5%            0.4%\nsubgroup Δ    >= -5 pts          see report",
  "questions": [
    {
      "prompt": [
        "후보는 시간 기반 AUC +0.02, p99 180 ms(SLO 200 ms, 현재 120 ms), 이번 달 오류 예산이 거의 소진되었습니다. 어떤 출시 계획이 맞나요?",
        "The candidate gains +0.02 time-based AUC with p99 180 ms (SLO 200, current 120), and this month's error budget is nearly spent. Which release plan fits?"
      ],
      "choices": [
        [
          "작은 비율 카나리로 시작해 품질 대리지표·p99·오류를 함께 판정하고, 기준 위반 시 이전 묶음으로 자동 롤백한다",
          "Start a small canary, gate on quality proxies, p99 and errors together, and auto-roll back to the previous bundle on breach"
        ],
        [
          "SLO 안이니 전체 트래픽에 즉시 배포한다",
          "It is within SLO, so deploy to all traffic now"
        ],
        [
          "현재보다 느리니 후보를 영구 폐기한다",
          "It is slower than current, so discard it permanently"
        ],
        [
          "모니터링 없이 배포하고 다음 달에 검토한다",
          "Deploy without monitoring and review next month"
        ]
      ],
      "explanation": [
        "예산이 빠듯하면 노출을 줄여야 하지만 개선을 버릴 이유는 아닙니다. 180 ms는 SLO 안이므로 폐기는 과합니다. 판정 기준과 롤백 단위를 미리 정해야 실행할 수 있는 계획이 됩니다.",
        "A tight budget calls for limited exposure, not abandoning a real gain; 180 ms is within SLO, so discarding is excessive. Predefined gates and a rollback unit make the plan actionable."
      ],
      "concept": "gated-canary-plan",
      "reference": "https://sre.google/workbook/canarying-releases/"
    },
    {
      "prompt": [
        "재입원 예측: 환자마다 여러 해의 방문이 있고, 모델은 내년을 예측합니다. 어떤 평가 설계가 두 위험을 함께 막나요?",
        "Readmission model: patients have visits across years, and the model predicts next year. Which evaluation design guards against both risks together?"
      ],
      "choices": [
        [
          "최근 기간을 최종 평가로 떼고, 그 환자를 학습에서 제외하며, 이전 기간 안에서 시간·그룹을 지키는 CV로 튜닝한다",
          "Hold out the latest period as test, exclude those patients from training, and tune with time- and group-respecting CV on earlier data"
        ],
        [
          "KFold(shuffle=True) 5폴드",
          "KFold(shuffle=True) with 5 folds"
        ],
        [
          "시간은 무시하고 GroupKFold만 쓴다",
          "GroupKFold only, ignoring time"
        ],
        [
          "환자 중복은 무시하고 TimeSeriesSplit만 쓴다",
          "TimeSeriesSplit only, ignoring patient overlap"
        ]
      ],
      "explanation": [
        "GroupKFold만 쓰면 미래 정보가 섞이고, TimeSeriesSplit만 쓰면 같은 환자가 양쪽에 남습니다. 운영 조건은 새 기간이면서 이미 본 환자일 수도 있으므로 두 경계를 모두 설계해야 합니다.",
        "GroupKFold alone mixes in future information, and TimeSeriesSplit alone keeps the same patients on both sides. Production means a new period, possibly with familiar patients, so both boundaries must be designed in."
      ],
      "concept": "time-and-group-split",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "사기 놓침 비용 100, 오탐 비용 1. 검증 결과: t=0.5 FN 30·FP 50, t=0.3 FN 10·FP 400, t=0.1 FN 5·FP 1500. 어떤 계획이 맞나요?",
        "Missed fraud costs 100; a false alarm costs 1. Validation: t=0.5 FN 30, FP 50; t=0.3 FN 10, FP 400; t=0.1 FN 5, FP 1500. Which plan fits?"
      ],
      "choices": [
        [
          "비용 1,400인 t=0.3을 검증 데이터로 고르고, 테스트에서 한 번 확인한다",
          "Pick t=0.3 (cost 1,400) on validation and confirm once on test"
        ],
        [
          "기본값 t=0.5(비용 3,050)를 유지한다",
          "Keep the default t=0.5 (cost 3,050)"
        ],
        [
          "놓침이 가장 적은 t=0.1(비용 2,000)을 고른다",
          "Pick t=0.1 for fewest misses (cost 2,000)"
        ],
        [
          "테스트 세트로 세 임계값을 모두 비교해 고른다",
          "Compare all three thresholds on the test set and pick"
        ]
      ],
      "explanation": [
        "비용은 각각 3,050, 1,400, 2,000입니다. 놓침 최소화만 보면 오탐 비용을 무시하게 됩니다. 테스트로 고르면 최종 추정이 편향됩니다.",
        "The costs are 3,050, 1,400 and 2,000. Minimizing misses alone ignores false-alarm cost, and choosing on the test set biases the final estimate."
      ],
      "concept": "cost-based-threshold",
      "reference": "https://scikit-learn.org/stable/modules/classification_threshold.html"
    },
    {
      "prompt": [
        "모델 A: 정확도 92%, p50 30 ms, p99 40 ms. 모델 B: 94%, p50 350 ms, p99 400 ms. 온라인 SLO는 p99 ≤ 150 ms이고, 지연 제한 없는 야간 보고서도 있습니다. 어떤 계획이 맞나요?",
        "Model A: 92% accuracy, p50 30 ms, p99 40 ms. Model B: 94%, p50 350 ms, p99 400 ms. Online SLO is p99 ≤ 150 ms; nightly reports have no latency limit. Which plan fits?"
      ],
      "choices": [
        [
          "온라인은 A, 야간 배치는 B로 쓰고 각각 품질·지연을 모니터링한다",
          "Serve A online and use B for the nightly batch, monitoring each"
        ],
        [
          "온라인에 B를 두고 150 ms 시간 초과 시 A로 대체한다",
          "Serve B online with a 150 ms timeout falling back to A"
        ],
        [
          "합의 없이 SLO를 400 ms로 올려 B를 쓴다",
          "Raise the SLO to 400 ms without agreement and use B"
        ],
        [
          "단순화를 위해 어디서나 A만 쓴다",
          "Use A everywhere for simplicity"
        ]
      ],
      "explanation": [
        "B의 p50이 350 ms이므로 시간 초과 대체 방식에서는 거의 모든 요청이 150 ms를 낭비한 뒤 A로 넘어갑니다. 지연 제약이 없는 배치에서는 B의 2%p 이득을 공짜로 얻을 수 있습니다.",
        "With B's p50 at 350 ms, the timeout fallback wastes 150 ms on nearly every request before using A. The batch path has no latency limit, so B's 2-point gain comes free there."
      ],
      "concept": "latency-accuracy-tradeoff",
      "reference": "https://sre.google/sre-book/monitoring-distributed-systems/"
    },
    {
      "prompt": [
        "라벨이 30일 뒤에 도착하는 모델을 출시합니다. 첫 30일 동안과 그 이후의 모니터링 계획으로 알맞은 것은?",
        "Labels arrive 30 days after prediction. Which monitoring plan covers the first 30 days and afterwards?"
      ],
      "choices": [
        [
          "즉시 입력 드리프트·예측 분포·지연·오류를 경보로 보고, 라벨이 성숙하면 코호트별 성능을 측정한다",
          "Alert immediately on input drift, prediction distribution, latency and errors; measure cohort performance once labels mature"
        ],
        [
          "30일 동안 아무것도 보지 않고 기다린다",
          "Watch nothing and wait 30 days"
        ],
        [
          "매일 정확도만 계산한다",
          "Compute only daily accuracy"
        ],
        [
          "매일 자동 재학습·자동 배포한다",
          "Retrain and auto-deploy every day"
        ]
      ],
      "explanation": [
        "라벨 전에는 정확도를 계산할 수 없으므로 대리 신호가 필요합니다. 검증 없는 자동 재배포는 문제를 숨기거나 키울 수 있습니다.",
        "Accuracy cannot be computed before labels arrive, so proxy signals are needed. Unvalidated automatic redeployment can hide or amplify problems."
      ],
      "concept": "monitoring-with-delayed-labels",
      "reference": "https://www.tensorflow.org/tfx/guide/tfdv"
    },
    {
      "prompt": [
        "팀은 '롤백 가능'이라고 말하지만 실제로 해 본 적이 없습니다. 출시 전 롤백 준비를 증명하는 계획은?",
        "The team claims rollback works but has never tried it. Which pre-release plan proves rollback readiness?"
      ],
      "choices": [
        [
          "모델·변환·스키마·평가 보고서를 묶음으로 등록하고, 스테이징에서 롤백을 리허설해 응답 일치를 확인한다",
          "Register model, transform, schema and evaluation report as a bundle, and rehearse rollback in staging with response-parity checks"
        ],
        [
          "이전 모델 파일만 보관한다",
          "Keep just the previous model file"
        ],
        [
          "장애 시 그때 재학습한다",
          "Retrain whenever an incident happens"
        ],
        [
          "롤백 문서만 작성한다",
          "Write rollback documentation only"
        ]
      ],
      "explanation": [
        "모델만 보관하면 변환 불일치로 실패할 수 있고, 문서는 실행을 증명하지 못합니다. 리허설과 일치 검증이 준비 상태의 증거입니다.",
        "Keeping only the model can fail on transform mismatch, and documentation does not prove execution. A rehearsal plus parity checks is the evidence of readiness."
      ],
      "concept": "rollback-rehearsal",
      "reference": "https://sre.google/workbook/canarying-releases/"
    },
    {
      "prompt": [
        "새 모델의 전체 재현율은 0.85→0.88로 올랐지만, South(n=400)는 0.80→0.65로 떨어졌습니다. 출시 기준은 '하위 집단 하락 5%p 이하'입니다. 맞는 결정은?",
        "Overall recall rises 0.85→0.88, but South (n=400) drops 0.80→0.65. The release gate is 'no subgroup drop above 5 points'. Which decision fits?"
      ],
      "choices": [
        [
          "출시를 막고 South의 표본·라벨을 조사한 뒤, 자료를 보강해 같은 조건으로 재평가한다",
          "Block release, investigate South's samples and labels, add data and re-evaluate under the same conditions"
        ],
        [
          "전체가 올랐으니 출시한다",
          "Overall improved, so ship"
        ],
        [
          "출시하고 나중에 고친다",
          "Ship now and fix later"
        ],
        [
          "평가에서 South를 제외한다",
          "Drop South from evaluation"
        ]
      ],
      "explanation": [
        "15%p 하락은 승인 기준 위반이며, 기준을 빼거나 미루면 기준이 의미 없어집니다. 원인을 조사하고 같은 조건에서 재평가해야 개선을 증명할 수 있습니다.",
        "A 15-point drop violates the agreed gate; removing or deferring it makes the gate meaningless. Investigating the cause and re-evaluating under the same conditions is what proves improvement."
      ],
      "concept": "subgroup-release-gate",
      "reference": "https://scikit-learn.org/stable/modules/model_evaluation.html"
    },
    {
      "prompt": [
        "감사팀이 3개월 전 특정 예측을 재현해 달라고 합니다. 어떤 기록과 절차가 필요한가요?",
        "Auditors ask you to reproduce one prediction from three months ago. Which records and procedure are needed?"
      ],
      "choices": [
        [
          "요청 입력, 모델·변환 버전, 코드·라이브러리 버전을 기록해 두고 같은 환경에서 재실행해 출력을 비교한다",
          "Logged request inputs, model and transform versions, and code/library versions, replayed in the same environment and compared"
        ],
        [
          "현재 모델에 오늘 데이터를 넣어 비슷한지 본다",
          "Run today's data through the current model and compare loosely"
        ],
        [
          "당시 평가 점수만 제출한다",
          "Submit only the evaluation score from then"
        ],
        [
          "모델 파일만 다시 불러 실행한다",
          "Reload just the model file and run it"
        ]
      ],
      "explanation": [
        "예측 하나를 재현하려면 입력과 실행 경로 전체가 같아야 합니다. 집계 점수나 현재 모델로는 그 예측을 증명할 수 없습니다.",
        "Reproducing one prediction needs the same inputs and the full execution path. An aggregate score or the current model cannot prove that prediction."
      ],
      "concept": "prediction-reproducibility",
      "reference": "https://scikit-learn.org/stable/model_persistence.html"
    },
    {
      "prompt": [
        "매주 드리프트가 감지되어 자동 재학습 파이프라인을 만듭니다. 후보를 운영에 올리기 전 관문으로 알맞은 것은?",
        "Weekly drift prompts an automatic retraining pipeline. Which gate should a candidate pass before production?"
      ],
      "choices": [
        [
          "같은 최근 시간 기반 평가 데이터로 현재 모델과 비교하고, 지연 시험을 거친 뒤 카나리로 출시한다",
          "Compare against the current model on the same recent time-based holdout, pass a latency test, then release via canary"
        ],
        [
          "재학습될 때마다 자동으로 전체 배포한다",
          "Auto-deploy fully after every retrain"
        ],
        [
          "드리프트가 있어도 재학습하지 않는다",
          "Never retrain despite drift"
        ],
        [
          "평가 데이터까지 포함해 학습하고 바로 배포한다",
          "Train on everything including the holdout and deploy directly"
        ]
      ],
      "explanation": [
        "재학습이 항상 개선을 보장하지는 않으므로 같은 조건의 비교가 필요합니다. 평가 데이터까지 학습하면 비교할 근거 자체가 사라집니다.",
        "Retraining does not always improve, so a like-for-like comparison is needed. Training on the holdout removes the basis for comparison entirely."
      ],
      "concept": "retrain-promotion-gate",
      "reference": "https://scikit-learn.org/stable/modules/cross_validation.html"
    },
    {
      "prompt": [
        "최대 600 rps, 여유 20% 필요. 워커 하나가 SLO 안에서 50 rps, 메모리 1.5 GB를 씁니다. 노드당 사용 가능 메모리는 7 GB이고 워커마다 모델 사본을 둡니다. 어떤 계획이 맞나요?",
        "Peak is 600 rps with 20% headroom required. One worker handles 50 rps within SLO using 1.5 GB; each node has 7 GB usable and each worker holds its own model copy. Which plan fits?"
      ],
      "choices": [
        [
          "워커 15개, 노드 4대(노드당 4개)로 배치하고 부하 시험으로 p99를 확인한다",
          "15 workers on 4 nodes (4 per node), confirming p99 with a load test"
        ],
        [
          "워커 12개를 노드 3대에 둔다",
          "12 workers on 3 nodes"
        ],
        [
          "워커 15개를 노드 3대에 둔다",
          "15 workers on 3 nodes"
        ],
        [
          "워커 8개를 노드 2대에 둔다",
          "8 workers on 2 nodes"
        ]
      ],
      "explanation": [
        "720 rps ÷ 50 = 14.4이므로 워커 15개가 필요하고, 7 GB ÷ 1.5 GB = 노드당 4개라서 노드 4대가 필요합니다. 12개는 여유가 없고, 노드 3대에는 12개까지만 들어갑니다. 계산은 부하 시험으로 확인해야 합니다.",
        "720 rps ÷ 50 = 14.4, so 15 workers; 7 GB ÷ 1.5 GB = 4 per node, so 4 nodes. 12 workers leave no headroom and 3 nodes fit only 12. Confirm the arithmetic with a load test."
      ],
      "concept": "capacity-planning",
      "reference": "https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/"
    }
  ]
} satisfies AuthoredLesson;
