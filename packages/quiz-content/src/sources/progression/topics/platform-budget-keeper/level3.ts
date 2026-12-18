import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "로그·대시보드 증거로 SLO 측정·경보 문제를 진단하되, 근거 없는 원인 단정은 피한다",
    "Diagnose SLO measurement and alerting problems from evidence without asserting unsupported causes."
  ],
  "example": "12:00-12:20  lb_log   status=502  count=1830\n12:00-12:20  app_log  status=5xx  count=0\nsli_dashboard(source=app) = 99.99%",
  "questions": [
    {
      "prompt": [
        "LB 로그에는 12:00~12:20 502 응답 1,830건, 앱 서버 로그에는 5xx 0건, 앱 기준 SLI는 99.99%다. 가장 타당한 판단은?",
        "LB logs show 1,830 502s from 12:00–12:20, app logs show zero 5xx, and the app-based SLI reads 99.99%. What is the best-supported conclusion?"
      ],
      "choices": [
        [
          "앱에 도달하지 못한 실패를 SLI가 놓친다; 측정 지점을 사용자 쪽(LB 이상)으로 옮겨야 한다",
          "The SLI misses failures that never reached the app; measure closer to users (at the LB or beyond)"
        ],
        [
          "앱 로그가 0건이므로 사용자 영향은 없었다",
          "App logs show zero errors, so users were unaffected"
        ],
        [
          "SLO 99.9%가 너무 엄격해 생긴 착시다",
          "It is an illusion caused by a too-strict 99.9% SLO"
        ],
        [
          "LB 로그가 손상됐으니 무시한다",
          "The LB logs are corrupted and should be ignored"
        ]
      ],
      "explanation": [
        "502는 백엔드가 요청을 처리하지 못했다는 뜻이고, 앱 로그는 도착한 요청만 센다. 원인은 아직 모르지만 측정 공백은 증거로 확인된다.",
        "A 502 means the backend did not serve the request, while app logs count only arrivals. The cause is still unknown, but the measurement gap is proven by the evidence."
      ],
      "concept": "measurement-point",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "경보 '1분간 오류율 > 0.1%'가 이번 주 30회 호출됐고 대부분 몇 분 안에 저절로 풀렸다. 그 주 사용 예산은 3%다. 진단은?",
        "An alert 'error ratio > 0.1% for 1m' paged 30 times this week, most clearing within minutes; only 3% of the budget was used. Diagnosis?"
      ],
      "choices": [
        [
          "SLO 수준 임계값에 짧은 창을 써서 정밀도가 낮다; 소진율·다중 창 조건이 필요하다",
          "An SLO-level threshold on a short window has poor precision; it needs burn-rate, multiwindow conditions"
        ],
        [
          "서비스가 실제로 SLO를 위반하고 있다",
          "The service is actually violating its SLO"
        ],
        [
          "SLO를 99.99%로 올려야 경보가 줄어든다",
          "Raising the SLO to 99.99% will reduce alerts"
        ],
        [
          "경보를 끄고 CPU 경보로 대체해야 한다",
          "Disable it and replace it with a CPU alert"
        ]
      ],
      "explanation": [
        "예산 3% 사용은 위반이 아니다. 잠깐 0.1%를 넘는 일은 예산 안의 정상 변동인데 매번 호출했다. SLO를 올리면 오히려 더 자주 울린다.",
        "Using 3% is not a violation. Brief excursions above 0.1% are normal within budget, yet each one paged. Raising the SLO would page even more."
      ],
      "concept": "alert-precision",
      "reference": "https://sre.google/workbook/alerting-on-slos/"
    },
    {
      "prompt": [
        "야간 트래픽이 시간당 50건인 서비스에서 실패 1건만으로 1시간 SLI가 98%가 되어 소진율 경보가 울렸다. 낮 오류율은 0.01%다. 타당한 진단은?",
        "At night a service gets 50 requests/hour; one failure makes the hourly SLI 98% and fires a burn-rate alert. The daytime error ratio is 0.01%. Best diagnosis?"
      ],
      "choices": [
        [
          "트래픽이 적어 실패 1건의 비중이 과대해졌다; 최소 이벤트 수·더 긴 창·합성 트래픽을 검토한다",
          "Low traffic inflates one failure's weight; consider minimum event counts, longer windows or synthetic traffic"
        ],
        [
          "서비스가 하루 종일 2%씩 실패하고 있다",
          "The service fails 2% of the time all day"
        ],
        [
          "히스토그램 버킷 경계가 잘못됐다",
          "Histogram bucket boundaries are wrong"
        ],
        [
          "매일 밤 의존성 장애가 발생한다",
          "A dependency outage happens every night"
        ]
      ],
      "explanation": [
        "1/50 = 2%는 단일 사건의 산술 효과다. 낮 데이터가 0.01%라 하루 종일 2%라는 주장과 맞지 않고, 의존성 장애는 근거가 없다.",
        "1/50 = 2% is the arithmetic of a single event. Daytime data at 0.01% contradicts an all-day 2%, and nothing points to a dependency."
      ],
      "concept": "low-traffic",
      "reference": "https://sre.google/workbook/alerting-on-slos/"
    },
    {
      "prompt": [
        "SLO 99.9%(30일). 지난 10일간 오류율이 0.3%로 일정했다. 경보는 '1시간 소진율 > 14.4' 하나뿐이며 한 번도 울리지 않았다. 진단은?",
        "SLO 99.9% over 30 days. The error ratio held at 0.3% for 10 days. The only alert is '1h burn rate > 14.4', and it never fired. Diagnosis?"
      ],
      "choices": [
        [
          "소진율 3은 빠른 소진 기준에 못 미치지만 10일이면 예산이 다 쓰인다; 긴 창의 느린 소진 경보가 빠졌다",
          "Burn rate 3 never reaches the fast-burn threshold, yet 10 days consume the whole budget; a long-window slow-burn alert is missing"
        ],
        [
          "오류율 0.3%는 SLO 안이므로 문제없다",
          "A 0.3% error ratio is within the SLO, so nothing is wrong"
        ],
        [
          "경보 시스템이 고장 났다",
          "The alerting system is broken"
        ],
        [
          "SLO 창을 1시간으로 바꿔야 한다",
          "The SLO window should become one hour"
        ]
      ],
      "explanation": [
        "0.3% ÷ 0.1% = 3, 30일 ÷ 3 = 10일이라 예산은 이미 소진됐다. 경보는 설계대로 동작했고, 빠른 소진만 감시해 느린 소진을 놓쳤다.",
        "0.3% ÷ 0.1% = 3 and 30 days ÷ 3 = 10 days, so the budget is gone. The alert worked as designed; it only watched for fast burn."
      ],
      "concept": "slow-burn",
      "reference": "https://sre.google/workbook/alerting-on-slos/"
    },
    {
      "prompt": [
        "롤백 후 5분 오류율은 0%인데 '1시간 소진율 > 14.4' 경보가 55분째 계속 울린다. 판단은?",
        "After a rollback the 5-minute error ratio is 0%, yet the '1h burn rate > 14.4' alert has kept firing for 55 minutes. Assessment?"
      ],
      "choices": [
        [
          "긴 창이 과거 오류를 계속 담고 있어 해제가 늦다; 짧은 창 조건을 AND로 추가한다",
          "The long window still holds past errors, delaying reset; add a short-window AND condition"
        ],
        [
          "롤백이 실패해 오류가 계속되고 있다",
          "The rollback failed and errors continue"
        ],
        [
          "임계값 14.4가 너무 낮다",
          "The 14.4 threshold is too low"
        ],
        [
          "소진율 계산식이 틀렸다",
          "The burn-rate formula is wrong"
        ]
      ],
      "explanation": [
        "5분 데이터가 0%이므로 롤백 실패의 근거가 없다. 1시간 창은 해제가 오래 걸리며, 짧은 창(예: 5분)을 함께 요구하면 복구 후 곧 해제된다.",
        "With 5-minute data at 0%, nothing shows a failed rollback. A 1-hour window resets slowly; also requiring a short window (e.g., 5 minutes) clears the alert soon after recovery."
      ],
      "concept": "reset-time",
      "reference": "https://sre.google/workbook/alerting-on-slos/"
    },
    {
      "prompt": [
        "같은 원시 데이터로 A팀은 99.95%, B팀은 99.80%를 보고했다. A는 달력 월, B는 최근 7일 이동 창을 쓴다. 먼저 결론지을 수 있는 것은?",
        "From the same raw data, team A reports 99.95% and team B 99.80%. A uses the calendar month; B a rolling 7 days. What can be concluded first?"
      ],
      "choices": [
        [
          "측정 창이 달라 직접 비교할 수 없다; 창을 맞춘 뒤 비교해야 한다",
          "The windows differ, so the numbers aren't comparable until the windows are aligned"
        ],
        [
          "B팀의 데이터 파이프라인이 고장 났다",
          "Team B's data pipeline is broken"
        ],
        [
          "A팀이 실패를 숨기고 있다",
          "Team A is hiding failures"
        ],
        [
          "둘 다 맞으므로 평균 99.875%를 보고한다",
          "Both are right, so report their average of 99.875%"
        ]
      ],
      "explanation": [
        "최근 7일에 실패가 몰렸다면 두 값은 모두 정확할 수 있다. 고장이나 은폐는 증거가 없고, 창이 다른 값의 평균은 의미가 없다.",
        "If failures clustered in the last 7 days, both numbers can be correct. Nothing supports breakage or hiding, and averaging different windows is meaningless."
      ],
      "concept": "window-alignment",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "평균 지연 120ms, '300ms 이내 비율' SLI 97%, SLO 99%다. 누군가 '평균이 300ms보다 훨씬 낮으니 SLI 계산이 틀렸다'고 한다. 판단은?",
        "Mean latency is 120 ms, the 'share within 300 ms' SLI is 97%, and the SLO is 99%. Someone claims the SLI must be wrong because the mean is far below 300 ms. Assessment?"
      ],
      "choices": [
        [
          "모순이 아니다; 느린 꼬리 3%가 있어도 평균은 낮을 수 있으니 SLO 미달이다",
          "No contradiction: a slow 3% tail can coexist with a low mean, so the SLO is missed"
        ],
        [
          "평균이 낮으니 SLI 계산이 틀렸다",
          "The SLI is miscalculated because the mean is low"
        ],
        [
          "평균 기준으로 충족이므로 SLO도 충족이다",
          "The mean passes, so the SLO is met"
        ],
        [
          "SLO를 평균 지연으로 바꿔야 한다",
          "The SLO should be switched to mean latency"
        ]
      ],
      "explanation": [
        "평균은 분포의 꼬리를 숨긴다. 3%가 매우 느려도 평균은 낮게 유지될 수 있다. 그래서 지연 SLO는 비율이나 백분위로 정의한다.",
        "A mean hides the tail. Even if 3% are very slow, the mean can stay low; that is why latency SLOs use proportions or percentiles."
      ],
      "concept": "tail-latency",
      "reference": "https://sre.google/sre-book/monitoring-distributed-systems/"
    },
    {
      "prompt": [
        "예산이 하루 만에 40% 줄었다. 실패 요청의 80%에 load_test=true 태그가 있고, SLO 문서는 '실사용자 요청'만 유효 이벤트로 정의한다. 판단은?",
        "40% of the budget vanished in a day. 80% of failed requests carry load_test=true, and the SLO document defines valid events as real-user requests only. Assessment?"
      ],
      "choices": [
        [
          "SLI가 정의 밖 트래픽을 세고 있다; 필터를 고친 뒤 실사용자 영향을 다시 계산한다",
          "The SLI counts traffic outside its definition; fix the filter and recompute real-user impact"
        ],
        [
          "사용자가 대규모 장애를 겪었다",
          "Users suffered a major outage"
        ],
        [
          "SLO를 낮춰 예산을 늘린다",
          "Lower the SLO to enlarge the budget"
        ],
        [
          "태그를 무시하고 SLI를 그대로 둔다",
          "Ignore the tag and leave the SLI as is"
        ]
      ],
      "explanation": [
        "문서 정의와 구현이 어긋났다. 나머지 20% 실패는 실사용자일 수 있으므로 영향이 없다고 단정하지 말고 다시 계산해야 한다.",
        "The implementation diverges from the documented definition. The other 20% of failures may be real users, so recompute rather than assume zero impact."
      ],
      "concept": "valid-events",
      "reference": "https://sre.google/workbook/implementing-slos/"
    },
    {
      "prompt": [
        "우리 SLO는 99.95%이고 필수 저장소 의존성이 공개한 SLO는 99.9%다. 예산 소진의 85%가 upstream=storage timeout이다. 타당한 판단은?",
        "Our SLO is 99.95%; a hard storage dependency publishes 99.9%. 85% of budget burn is 'upstream=storage timeout'. Best-supported assessment?"
      ],
      "choices": [
        [
          "우리 목표가 의존성이 보장하는 수준보다 엄격하다; 완화책이나 SLO 재조정이 필요하다",
          "Our target is stricter than the dependency guarantees; we need mitigation or an SLO revision"
        ],
        [
          "우리 코드 회귀가 원인이다",
          "A regression in our own code is the cause"
        ],
        [
          "소진율 경보 설정이 잘못됐다",
          "The burn-rate alert is misconfigured"
        ],
        [
          "SLI가 실패를 두 번 세고 있다",
          "The SLI double-counts failures"
        ]
      ],
      "explanation": [
        "의존성이 자기 SLO를 지켜도 우리는 99.95%를 지킬 수 없다. 로그는 의존성 시간 초과를 가리키며 자체 회귀나 중복 집계를 뒷받침하지 않는다.",
        "Even if the dependency meets its SLO, we cannot reach 99.95%. The logs point to dependency timeouts and don't support a regression or double counting."
      ],
      "concept": "dependency-limit",
      "reference": "https://sre.google/sre-book/availability-table/"
    },
    {
      "prompt": [
        "상태 페이지는 장애를 알리는데 SLO 대시보드는 6시간째 100%다. 같은 기간 수집 대상의 up 지표는 계속 0이었다. 판단은?",
        "The status page reports an outage, but the SLO dashboard has shown 100% for six hours. The scrape target's up metric was 0 the whole time. Assessment?"
      ],
      "choices": [
        [
          "수집이 끊겨 데이터가 비었는데 성공처럼 표시됐다; 데이터 부재 경보가 필요하다",
          "Collection stopped and empty data displayed as success; an alert on missing data is needed"
        ],
        [
          "서비스는 실제로 정상이었다",
          "The service was actually healthy"
        ],
        [
          "상태 페이지가 잘못 게시됐다",
          "The status page was posted by mistake"
        ],
        [
          "SLO를 6시간 창으로 바꿔야 한다",
          "The SLO should use a six-hour window"
        ]
      ],
      "explanation": [
        "up=0은 측정 대상에 접근하지 못했다는 뜻이라 100%는 증거가 아니다. 데이터 부재는 성공도 실패도 아니므로 absent() 같은 별도 경보로 잡는다.",
        "up=0 means the target could not be scraped, so 100% proves nothing. Missing data is neither good nor bad; catch it with a separate alert such as absent()."
      ],
      "concept": "missing-data",
      "reference": "https://prometheus.io/docs/prometheus/latest/querying/functions/#absent"
    }
  ]
} satisfies AuthoredLesson;
