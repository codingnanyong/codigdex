import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "효과 크기, 신뢰구간, 표본 크기, 다중 비교, 설계 제약을 함께 저울질해 실행할 결론과 검증 계획을 고르세요.",
    "Weigh effect size, intervals, sample size, multiple comparisons and design limits together to choose an actionable conclusion and verification plan."
  ],
  "example": "variant  users  conversions  rate\nA        10000      500       5.0%\nB        10000      560       5.6%\ntwo-sided p ≈ 0.06   95% CI for B−A: [−0.02, +1.22] pp",
  "questions": [
    {
      "prompt": [
        "A 5.0%, B 5.6%(각 10,000명), p≈0.06, 차이의 95% CI [−0.02, +1.22]pp예요. 비용상 0.5pp 이상 개선이 필요해요. 결정은?",
        "A 5.0% vs B 5.6% (10,000 users each), p≈0.06, 95% CI for B−A [−0.02, +1.22] pp. Costs require at least a 0.5 pp lift. Decision?"
      ],
      "choices": [
        [
          "결론 보류: 구간에 0과 0.5pp 이상이 모두 있으니 0.5pp를 검출하도록 미리 표본 크기를 정한 후속 실험을 한다",
          "Inconclusive: the interval holds both 0 and lifts above 0.5 pp; run a follow-up sized in advance to detect 0.5 pp"
        ],
        [
          "5.6%가 더 크니 B를 출시한다",
          "Ship B because 5.6% is higher"
        ],
        [
          "p>0.05이므로 B는 효과가 없다고 결론 낸다",
          "Conclude B has no effect because p>0.05"
        ],
        [
          "p<0.05가 될 때까지 매일 다시 검정한다",
          "Retest daily until p<0.05"
        ]
      ],
      "explanation": [
        "유의하지 않다는 것은 효과가 없다는 증거가 아니라 0과 의미 있는 개선을 구별하지 못했다는 뜻이에요. 관측 차이만으로 출시하면 불확실성을 무시하고, 반복 검정은 거짓 양성을 늘려요.",
        "Non-significance is not evidence of no effect; the data cannot separate 0 from a useful lift. Shipping on the point estimate ignores uncertainty, and repeated testing inflates false positives."
      ],
      "concept": "inconclusive-ci-decision",
      "reference": "https://www.statsmodels.org/stable/generated/statsmodels.stats.proportion.confint_proportions_2indep.html"
    },
    {
      "prompt": [
        "실험 후 지표 20개를 각각 α=0.05로 검정했더니 '장바구니 담기'만 p=0.03이었어요. 보고와 다음 단계는?",
        "After an experiment, 20 metrics were each tested at α=0.05 and only 'add to cart' had p=0.03. How should it be reported and what next?"
      ],
      "choices": [
        [
          "다중 비교를 보정하면(본페로니 기준 0.0025 등) 유의하지 않으니 탐색 결과로 보고하고 이 지표를 주 지표로 한 새 실험으로 확인한다",
          "After correction (e.g. Bonferroni 0.0025) it is not significant; report it as exploratory and confirm with a new test where it is the primary metric"
        ],
        [
          "장바구니 지표가 유의하게 개선됐다고 보고한다",
          "Report a significant add-to-cart improvement"
        ],
        [
          "나머지 19개 지표는 보고서에서 뺀다",
          "Drop the other 19 metrics from the report"
        ],
        [
          "지표를 40개로 늘려 더 찾는다",
          "Add 40 metrics to look for more"
        ]
      ],
      "explanation": [
        "효과가 전혀 없어도 20번 검정하면 하나 이상 p<0.05가 나올 확률이 약 64%예요(1−0.95^20). 나머지 지표를 숨기면 이 문제를 감추고, 지표를 늘리면 더 악화돼요.",
        "With no real effects, 20 tests give at least one p<0.05 about 64% of the time (1−0.95^20). Hiding the other metrics conceals this; adding metrics makes it worse."
      ],
      "concept": "multiple-comparisons",
      "reference": "https://www.statsmodels.org/stable/generated/statsmodels.stats.multitest.multipletests.html"
    },
    {
      "prompt": [
        "기준 5%에서 0.5pp를 검출력 80%·양측 α=0.05로 보려면 그룹당 약 31,000명이 필요해요. 하루 4,000명을 반씩 나누고 요일 효과가 있어요. 계획은?",
        "Detecting 0.5 pp from a 5% baseline at 80% power, two-sided α=0.05, needs ~31,000 users per arm. Traffic is 4,000/day split evenly, with weekday effects. Plan?"
      ],
      "choices": [
        [
          "그룹당 하루 2,000명이라 16일이 필요하니 요일이 고르게 담기도록 21일(3주)로 정하고 끝에서 한 번 분석한다",
          "At 2,000 per arm per day 16 days are needed; fix 21 days (three full weeks) for balanced weekdays and analyze once at the end"
        ],
        [
          "7일만 돌리고 결과를 본다",
          "Run 7 days and read the result"
        ],
        [
          "p<0.05가 될 때까지 계속 돌린다",
          "Run until p<0.05"
        ],
        [
          "16일째 수요일에 멈추고 그때 결과로 결정한다",
          "Stop on day 16, a Wednesday, and decide then"
        ]
      ],
      "explanation": [
        "7일은 필요한 표본의 절반도 안 돼 검출력이 부족해요. 16일에서 멈추면 일부 요일만 두 번 더 들어가 요일 효과가 섞이고, p값을 보며 멈추면 거짓 양성이 늘어요.",
        "Seven days gives under half the needed sample. Stopping at day 16 over-represents some weekdays, and stopping on a p-value inflates false positives."
      ],
      "concept": "power-and-duration",
      "reference": "https://www.statsmodels.org/stable/generated/statsmodels.stats.power.NormalIndPower.html"
    },
    {
      "prompt": [
        "서버 30대의 설정 변경 전후 처리량을 각각 측정했어요. 서버마다 기본 성능 차이가 커요. 분석 계획은?",
        "Throughput was measured on 30 servers before and after a config change. Baseline performance differs a lot between servers. Analysis plan?"
      ],
      "choices": [
        [
          "서버별 차이(후−전)로 대응 검정(ttest_rel)을 하고, 차이가 심하게 치우치면 Wilcoxon 부호순위 검정으로 확인한다",
          "Use a paired test (ttest_rel) on per-server differences, checking with a Wilcoxon signed-rank test if the differences are badly skewed"
        ],
        [
          "전후 60개 값을 독립 두 표본 t-검정으로 비교한다",
          "Compare the 60 values with an independent two-sample t-test"
        ],
        [
          "평균 두 개만 비교하고 검정은 생략한다",
          "Compare the two means and skip testing"
        ],
        [
          "카이제곱 검정을 쓴다",
          "Use a chi-square test"
        ]
      ],
      "explanation": [
        "같은 서버를 두 번 쟀으므로 차이를 쓰면 서버 간 큰 차이가 상쇄돼 효과를 더 정밀하게 봐요. 독립 검정은 이 짝 구조를 버려 서버 간 변동이 잡음으로 남고, 카이제곱은 범주형 개수용이에요.",
        "Each server is measured twice, so differencing cancels the large between-server variation. An independent test discards the pairing, and chi-square is for categorical counts."
      ],
      "concept": "paired-design",
      "reference": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.ttest_rel.html"
    },
    {
      "prompt": [
        "사용자당 매출이 소수 고액 사용자 때문에 심하게 치우쳐 있고 그룹당 n=40이에요. 평균 매출 차이의 불확실성을 어떻게 보고하나요?",
        "Revenue per user is heavily skewed by a few big spenders, with n=40 per group. How should you report uncertainty in the mean revenue difference?"
      ],
      "choices": [
        [
          "사용자를 재표본추출하는 부트스트랩 CI를 쓰고, 상위 사용자 영향에 대한 민감도 분석과 중앙값을 함께 보고한다",
          "Use a bootstrap CI resampling users, plus a sensitivity check on the top spenders and the medians"
        ],
        [
          "정규성을 가정한 CI만 보고한다",
          "Report only a normal-theory CI"
        ],
        [
          "고액 사용자를 조용히 삭제한다",
          "Quietly delete the big spenders"
        ],
        [
          "p값만 보고한다",
          "Report only the p-value"
        ]
      ],
      "explanation": [
        "작은 n에서 심한 치우침은 정규 근사를 믿기 어렵게 해요. 부트스트랩은 데이터 모양을 그대로 쓰고, 민감도 분석은 몇 명이 결론을 좌우하는지 드러내요. 고액 사용자 삭제는 평균의 의미를 바꿔요.",
        "Heavy skew at small n undermines normal approximations. The bootstrap uses the data's own shape and the sensitivity check shows whether a few users drive the result. Deleting big spenders changes what the mean means."
      ],
      "concept": "bootstrap-ci-skewed",
      "reference": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html"
    },
    {
      "prompt": [
        "알림을 켠 사용자의 잔존율이 2배 높아요. PM은 모두에게 알림을 강제로 켜려 해요. 어떻게 판단하나요?",
        "Users who enabled notifications retain twice as well. A PM wants to force notifications on for everyone. How should you decide?"
      ],
      "choices": [
        [
          "원래 참여도가 높은 사용자가 알림을 켰을 수 있으니, 무작위 절반에게 기본값을 켜는 실험으로 잔존과 이탈 지표를 함께 확인한다",
          "Engaged users may self-select into notifications; randomize default-on for half and check retention and opt-out metrics"
        ],
        [
          "차이가 크니 인과가 확실하므로 바로 적용한다",
          "The gap is large, so it is causal; ship it"
        ],
        [
          "관측 데이터를 1년 더 모으면 인과가 증명된다",
          "Another year of observational data will prove causation"
        ],
        [
          "상관계수가 0.9면 인과다",
          "A correlation of 0.9 means causation"
        ]
      ],
      "explanation": [
        "관측 차이는 자기 선택으로도 생길 수 있어 데이터를 더 모아도 이 편향은 그대로예요. 무작위 배정만이 두 집단을 같은 조건으로 만들어 효과를 추정하게 해요.",
        "Self-selection alone can create the gap, and more observational data keeps the same bias. Only random assignment makes the groups comparable enough to estimate the effect."
      ],
      "concept": "randomization-for-causality",
      "reference": "https://www.itl.nist.gov/div898/handbook/pri/pri.htm"
    },
    {
      "prompt": [
        "새 수정안 해결 4·미해결 1, 기존안 해결 1·미해결 4예요. 두 안의 해결률 차이를 검정하려면?",
        "New fix: 4 resolved, 1 unresolved. Old fix: 1 resolved, 4 unresolved. How should you test the difference in resolution rates?"
      ],
      "choices": [
        [
          "기대 빈도가 모두 2.5로 작아 카이제곱 근사가 불안정하므로 Fisher의 정확 검정을 쓴다",
          "Expected counts are all 2.5, too small for the chi-square approximation, so use Fisher's exact test"
        ],
        [
          "카이제곱 검정이 항상 정확하다",
          "A chi-square test is always accurate"
        ],
        [
          "대응 t-검정을 쓴다",
          "Use a paired t-test"
        ],
        [
          "80% 대 20%이니 검정 없이 유의하다",
          "80% vs 20% is significant without testing"
        ]
      ],
      "explanation": [
        "카이제곱은 기대 빈도가 충분할 때의 근사라 칸당 2.5에서는 믿기 어려워요. 표본이 10건뿐이라 80% 대 20%도 우연일 수 있으니 정확 검정으로 확인해야 해요. 대응 t-검정은 연속형 짝 데이터용이에요.",
        "Chi-square is an approximation needing adequate expected counts; 2.5 per cell is too few. With only 10 cases, 80% vs 20% could be chance, so use an exact test. A paired t-test is for continuous paired data."
      ],
      "concept": "small-count-exact-test",
      "reference": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.fisher_exact.html"
    },
    {
      "prompt": [
        "무작위로 연락한 12,500명 중 1,000명(8%)이 응답해 지지율 52%, 95% 오차한계 ±3.1%p예요. '과반이 지지'라고 발표해도 될까요?",
        "Of 12,500 randomly contacted people, 1,000 (8%) responded: 52% support, 95% margin ±3.1 pp. Can you announce 'a majority supports it'?"
      ],
      "choices": [
        [
          "안 된다: 구간 48.9~55.1%가 50%를 포함하고, 오차한계는 무작위 표집 오차만 반영할 뿐 낮은 응답률의 편향은 반영하지 않는다",
          "No: 48.9–55.1% includes 50%, and the margin covers only random sampling error, not bias from the low response rate"
        ],
        [
          "52%>50%이므로 된다",
          "Yes, 52% > 50%"
        ],
        [
          "참값이 52%일 확률이 95%이므로 된다",
          "Yes, there is a 95% chance the true value is 52%"
        ],
        [
          "응답자를 10,000명으로 늘리면 모든 문제가 해결된다",
          "Getting 10,000 responses would fix everything"
        ]
      ],
      "explanation": [
        "구간이 50%를 포함하므로 과반을 말할 근거가 부족하고, 응답자와 무응답자가 다르면 오차한계 밖의 편향이 생겨요. 응답 수를 늘리면 구간은 좁아지지만 무응답 편향은 남아요.",
        "The interval includes 50%, so a majority is not supported, and if responders differ from non-responders there is bias outside the margin. More responses narrow the interval but keep that bias."
      ],
      "concept": "margin-of-error-vs-bias",
      "reference": "https://www.statsmodels.org/stable/generated/statsmodels.stats.proportion.proportion_confint.html"
    },
    {
      "prompt": [
        "지난달 매출 하위 10개 매장에 코칭을 했더니 이번 달 8% 올랐어요. 코칭 효과를 어떻게 검증하나요?",
        "The 10 lowest-selling stores last month got coaching and rose 8% this month. How should you verify the coaching effect?"
      ],
      "choices": [
        [
          "극단값은 다음 측정에서 평균 쪽으로 돌아오는 경향이 있으니, 비슷한 하위 매장을 무작위로 나눠 코칭 여부만 다르게 비교한다",
          "Extreme units tend to drift back toward the average; randomly split similar low stores and compare coached vs uncoached"
        ],
        [
          "8% 상승이 곧 코칭 효과다",
          "The 8% rise is the coaching effect"
        ],
        [
          "상위 10개 매장과 비교한다",
          "Compare against the top 10 stores"
        ],
        [
          "다음 달에도 오르면 효과가 증명된다",
          "A rise next month too would prove it"
        ]
      ],
      "explanation": [
        "최하위로 뽑힌 매장은 일시적 불운이 섞여 있어 아무것도 안 해도 오를 수 있어요(평균으로의 회귀). 상위 매장은 반대 방향으로 회귀해 비교 대상이 될 수 없고, 같은 조건의 대조군이 필요해요.",
        "Stores picked for being worst include temporary bad luck and can rise with no intervention (regression to the mean). Top stores regress the other way; a comparable control group is required."
      ],
      "concept": "regression-to-the-mean",
      "reference": "https://www.itl.nist.gov/div898/handbook/pri/pri.htm"
    },
    {
      "prompt": [
        "사용자 200만 명 실험에서 평균 지연이 0.3ms 줄었고 p<1e-10이에요. 변경 시 서버 비용이 20% 늘고 SLO 여유는 충분해요. 결정은?",
        "A 2-million-user test cut mean latency by 0.3 ms with p<1e-10. The change raises server cost 20%, and the SLO already has ample headroom. Decision?"
      ],
      "choices": [
        [
          "효과는 확실하지만 실질적으로 작으니 신뢰구간과 함께 보고하고, 지연 개선만으로는 20% 비용을 정당화하지 않는다",
          "The effect is real but practically tiny; report it with its CI and do not justify 20% cost on latency alone"
        ],
        [
          "p가 매우 작으니 큰 효과이므로 도입한다",
          "The tiny p-value means a big effect, so adopt it"
        ],
        [
          "표본이 너무 커서 결과를 믿을 수 없다",
          "The sample is too large to trust"
        ],
        [
          "표본을 줄여 다시 실험한다",
          "Rerun with a smaller sample"
        ]
      ],
      "explanation": [
        "표본이 크면 아주 작은 차이도 유의해져요. p값은 효과 크기를 말하지 않으므로, 0.3ms 개선을 비용과 SLO 여유에 비춰 판단해야 해요. 큰 표본 자체는 결과를 불신할 이유가 아니에요.",
        "Huge samples make tiny differences significant. A p-value does not measure size, so weigh 0.3 ms against the cost and SLO headroom. A large sample is not a reason to distrust the result."
      ],
      "concept": "practical-vs-statistical-significance",
      "reference": "https://www.itl.nist.gov/div898/handbook/prc/prc.htm"
    }
  ]
} satisfies AuthoredLesson;
