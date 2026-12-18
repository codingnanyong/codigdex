import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "서비스·데이터·모델 신호를 분리해 읽고 버전과 시간대로 연결하여, 하나의 경보로 원인을 단정하지 않고 계층별로 진단한다.",
    "Read service, data and model signals separately and correlate them by version and time, diagnosing per layer instead of inferring cause from one alert."
  ],
  "example": "layer    signal            v8     v9\nservice  p99 latency       90ms   92ms\ndata     null rate 'age'   0.2%   0.2%\nmodel    positive rate     3%     11%",
  "questions": [
    {
      "prompt": [
        "같은 시간대·같은 트래픽에서 위 표처럼 v8과 v9를 비교했습니다. 가장 먼저 조사할 계층은?",
        "Comparing v8 and v9 in the same window and traffic: p99 90 vs 92ms, 'age' null rate 0.2% both, positive rate 3% vs 11%. Which layer needs investigation first?"
      ],
      "choices": [
        [
          "모델 출력: 같은 입력에서 버전별 예측 분포를 비교한다",
          "Model output: compare prediction distributions by version on the same inputs"
        ],
        [
          "서비스 계층: 지연을 줄인다",
          "Service layer: reduce latency"
        ],
        [
          "데이터 계층: null 비율을 고친다",
          "Data layer: fix the null rate"
        ],
        [
          "오류율이 낮으므로 조사할 필요 없다",
          "No investigation needed since errors are low"
        ]
      ],
      "explanation": [
        "지연과 입력 null 비율은 두 버전이 같고 양성 예측률만 크게 달라졌습니다. 정상인 서비스·데이터 신호가 모델 계층 변화를 배제해 주지는 않습니다.",
        "Latency and input null rate match across versions; only positive rate moved. Healthy service and data signals do not rule out a model-layer change."
      ],
      "concept": "layer-attribution",
      "reference": "https://www.tensorflow.org/tfx/guide/tfdv"
    },
    {
      "prompt": [
        "TFDV 검증 결과: 특징 age는 스키마상 INT인데 서빙 데이터에서 BYTES 값이 발견되었습니다. 이 결과의 분류와 조치는?",
        "TFDV validation: feature age is INT in the schema but BYTES values appear in serving data. Classification and action?"
      ],
      "choices": [
        [
          "데이터 계층의 스키마 이상이므로 원천 생산자 변경을 확인하고 입력을 격리한다",
          "A data-layer schema anomaly; check the upstream producer change and quarantine the input"
        ],
        [
          "분포 drift이므로 재학습한다",
          "Distribution drift; retrain"
        ],
        [
          "서비스 지연 문제이다",
          "A service latency problem"
        ],
        [
          "skew는 두 데이터셋이 필요하므로 무시한다",
          "Ignore it, since skew requires two datasets"
        ]
      ],
      "explanation": [
        "타입이 스키마와 다른 것은 분포 변화가 아니라 계약 위반입니다. 재학습은 잘못된 입력을 학습할 뿐이므로 원인 생산자를 먼저 찾아야 합니다.",
        "A type that violates the schema is a contract breach, not a distribution change. Retraining would learn from bad input; find the producer first."
      ],
      "concept": "schema-anomaly",
      "reference": "https://www.tensorflow.org/tfx/guide/tfdv"
    },
    {
      "prompt": [
        "TFDV로 월요일 서빙 데이터와 화요일 서빙 데이터를 비교합니다. 이 검사는 무엇인가?",
        "You use TFDV to compare Monday's serving data with Tuesday's serving data. Which check is this?"
      ],
      "choices": [
        [
          "연속된 데이터 구간 사이의 drift 검사",
          "A drift check between consecutive data spans"
        ],
        [
          "학습-서빙 skew 검사",
          "A training–serving skew check"
        ],
        [
          "스키마 추론",
          "Schema inference"
        ],
        [
          "모델 품질 평가",
          "Model quality evaluation"
        ]
      ],
      "explanation": [
        "TFDV는 연속 구간(예: 날짜) 비교를 drift, 학습 대 서빙 비교를 skew로 구분합니다. 두 입력 모두 서빙 데이터이므로 skew가 아니며 정답 레이블도 쓰지 않습니다.",
        "TFDV calls comparison of consecutive spans (e.g., days) drift and training-vs-serving comparison skew. Both inputs here are serving data, and no labels are used."
      ],
      "concept": "drift-vs-skew",
      "reference": "https://www.tensorflow.org/tfx/guide/tfdv"
    },
    {
      "prompt": [
        "정답 레이블은 최대 30일 늦게 도착합니다. 지난주 정확도가 0.99로 보이지만 레이블이 붙은 예측은 5%뿐입니다. 결론은?",
        "Labels arrive up to 30 days late. Last week's accuracy shows 0.99, computed on the 5% of predictions labeled so far. Conclusion?"
      ],
      "choices": [
        [
          "아직 신뢰할 수 없다: 레이블 비율을 함께 보고 같은 성숙도끼리 비교한다",
          "Not yet reliable: report label coverage and compare at equal label maturity"
        ],
        [
          "성능이 개선되었으니 배포를 확대한다",
          "Quality improved, so expand rollout"
        ],
        [
          "0.99이므로 모델 저하는 없다고 확정한다",
          "Confirm no degradation since it is 0.99"
        ],
        [
          "레이블이 늦으니 품질 지표를 없앤다",
          "Drop the quality metric because labels are late"
        ]
      ],
      "explanation": [
        "먼저 도착한 5%는 빨리 확정되는 사례로 치우쳤을 수 있습니다. 성숙도가 다른 기간끼리 비교하면 거짓 결론이 나므로 커버리지를 표시하고 기다려야 합니다.",
        "The early 5% may be biased toward quickly resolved cases. Comparing periods at different maturity misleads; show coverage and wait."
      ],
      "concept": "delayed-label-maturity",
      "reference": "https://www.tensorflow.org/tfx/guide/tfma"
    },
    {
      "prompt": [
        "각 복제본이 p99를 담은 지연 summary를 내보내고, 대시보드는 복제본들의 p99를 평균 냅니다. 문제와 대안은?",
        "Each replica exports a latency summary with p99, and the dashboard averages the replicas' p99 values. Problem and alternative?"
      ],
      "choices": [
        [
          "summary 분위수는 의미 있게 합칠 수 없으므로 histogram 버킷을 합산해 histogram_quantile을 쓴다",
          "Summary quantiles can't be aggregated meaningfully; sum histogram buckets and use histogram_quantile"
        ],
        [
          "평균 대신 최댓값을 쓰면 정확하다",
          "Using the max instead of the average is exact"
        ],
        [
          "복제본 수로 가중 평균하면 정확하다",
          "A replica-weighted average is exact"
        ],
        [
          "p99 대신 평균 지연만 보면 된다",
          "Just watch mean latency instead of p99"
        ]
      ],
      "explanation": [
        "분위수는 평균·최대·가중평균으로 합쳐도 전체 분위수가 되지 않습니다. 버킷 카운트는 더할 수 있어 히스토그램이 집계에 적합하고, 평균은 꼬리를 숨깁니다.",
        "Quantiles don't combine via mean, max or weighted mean. Bucket counts are additive, so histograms aggregate correctly; means hide the tail."
      ],
      "concept": "histogram-aggregation",
      "reference": "https://prometheus.io/docs/practices/histograms/"
    },
    {
      "prompt": [
        "배치 특징 작업이 6시간 동안 조용히 실패했지만 서비스·모델 지표는 모두 정상이었습니다. 무엇을 수집했어야 잡을 수 있었나?",
        "A batch feature job failed silently for 6 hours while service and model metrics stayed green. What should have been collected to catch it?"
      ],
      "choices": [
        [
          "작업의 마지막 성공 시각을 내보내고 time()과의 차가 주기를 넘으면 경보한다",
          "Export the job's last-success timestamp and alert when time() minus it exceeds the interval"
        ],
        [
          "서빙 요청 수 경보",
          "An alert on serving request rate"
        ],
        [
          "서빙 파드 CPU 사용률",
          "Serving pod CPU usage"
        ],
        [
          "레이블 기반 정확도",
          "Label-based accuracy"
        ]
      ],
      "explanation": [
        "오래된 특징은 서비스를 멈추지 않으므로 서비스 지표에 나타나지 않고, 정확도는 늦게 반영됩니다. 배치 작업은 마지막 성공 시각으로 신선도를 직접 감시해야 합니다.",
        "Stale features don't break the service, and accuracy lags. Batch jobs should expose last-success time so freshness is monitored directly."
      ],
      "concept": "freshness-signal",
      "reference": "https://prometheus.io/docs/practices/instrumentation/"
    },
    {
      "prompt": [
        "카나리 배포 중 오류 트레이스를 모델 버전별로 묶을 수 없습니다. 무엇을 바꿔야 하나?",
        "During a canary, error traces cannot be grouped by model version. What should change?"
      ],
      "choices": [
        [
          "모델 버전을 스팬·지표의 속성으로 기록한다",
          "Record the model version as an attribute on spans and metrics"
        ],
        [
          "버전을 로그 메시지 본문에만 적는다",
          "Write the version only inside log message text"
        ],
        [
          "파드 이름마다 대시보드를 만든다",
          "Build a dashboard per pod name"
        ],
        [
          "배포 시각으로 버전을 추정한다",
          "Infer version from deployment timestamps"
        ]
      ],
      "explanation": [
        "구조화된 속성이어야 신호 간에 버전으로 필터·집계할 수 있습니다. 카나리에서는 두 버전이 동시에 돌기 때문에 시각으로 추정할 수 없습니다.",
        "Only structured attributes let you filter and aggregate by version across signals. In a canary both versions run at once, so timestamps can't separate them."
      ],
      "concept": "version-attribute-correlation",
      "reference": "https://opentelemetry.io/docs/concepts/signals/traces/"
    },
    {
      "prompt": [
        "팀이 예측 건수 지표에 request_id 라벨을 추가하려 합니다. 위험은?",
        "A team wants to add a request_id label to the prediction-count metric. Risk?"
      ],
      "choices": [
        [
          "값이 무한해 요청마다 새 시계열이 생기므로 model_version 같은 유한 라벨을 쓴다",
          "Unbounded values create a series per request; use bounded labels like model_version"
        ],
        [
          "라벨이 많을수록 질의가 빨라진다",
          "More labels make queries faster"
        ],
        [
          "request_id는 자동으로 해시되어 안전하다",
          "request_id is automatically hashed, so it is safe"
        ],
        [
          "카운터에는 라벨을 붙일 수 없다",
          "Counters cannot carry labels"
        ]
      ],
      "explanation": [
        "라벨 값 조합마다 별도 시계열이 생기므로 고유 ID는 저장과 질의를 폭증시킵니다. 요청 단위 식별은 트레이스나 로그에 둡니다.",
        "Each label-value combination is a separate series, so unique IDs explode storage and queries. Keep per-request identity in traces or logs."
      ],
      "concept": "label-cardinality",
      "reference": "https://prometheus.io/docs/practices/naming/"
    },
    {
      "prompt": [
        "전체 AUC는 0.86으로 안정적인데 신규 사용자 불만이 늘었습니다. 다음 분석은?",
        "Overall AUC is stable at 0.86, but complaints from new users rose. Next analysis?"
      ],
      "choices": [
        [
          "사용자 가입 기간 같은 구간별로 품질을 나눠 계산한다",
          "Compute quality per slice, such as user tenure"
        ],
        [
          "전체 AUC가 안정적이므로 종결한다",
          "Close it, since overall AUC is stable"
        ],
        [
          "서빙 지연을 줄인다",
          "Reduce serving latency"
        ],
        [
          "임계값을 전체적으로 낮춘다",
          "Lower the threshold globally"
        ]
      ],
      "explanation": [
        "집계 지표는 작은 구간의 성능 저하를 가립니다. 구간별 평가로 원인 범위를 좁힌 뒤에 조치를 정해야 합니다.",
        "Aggregate metrics can hide a regression in a small segment. Slice-level evaluation narrows the cause before choosing a fix."
      ],
      "concept": "sliced-evaluation",
      "reference": "https://www.tensorflow.org/tfx/guide/tfma"
    },
    {
      "prompt": [
        "kubectl describe 결과 서빙 파드에 Last State: Terminated, Reason: OOMKilled, Exit Code: 137이 반복됩니다. 계층과 조치는?",
        "kubectl describe shows serving pods repeatedly with Last State: Terminated, Reason: OOMKilled, Exit Code: 137. Layer and action?"
      ],
      "choices": [
        [
          "서비스·인프라 계층: 로드된 모델의 메모리 요구와 컨테이너 한도를 대조한다",
          "Service/infrastructure layer: compare the loaded model's memory need with the container limit"
        ],
        [
          "모델 drift이므로 재학습한다",
          "Model drift; retrain"
        ],
        [
          "입력 스키마 이상이다",
          "An input schema anomaly"
        ],
        [
          "레이블 지연 문제이다",
          "A label-delay problem"
        ]
      ],
      "explanation": [
        "OOMKilled는 컨테이너가 메모리 한도를 넘어 종료되었다는 뜻이며 예측 품질 신호가 아닙니다. 새 모델이 더 크다면 버전과 연결해 확인합니다.",
        "OOMKilled means the container exceeded its memory limit; it is not a quality signal. If a new model is larger, correlate it with the version."
      ],
      "concept": "oomkilled-service-layer",
      "reference": "https://kubernetes.io/docs/tasks/configure-pod-container/assign-memory-resource/"
    }
  ]
} satisfies AuthoredLesson;
