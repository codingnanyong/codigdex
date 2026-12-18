import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "요약값, 히스토그램, 코드 출력을 근거로 분포 가정이 어디서 틀렸는지 진단하세요.",
    "Diagnose where a distribution assumption went wrong, using summaries, histograms and code output as evidence."
  ],
  "example": "response_ms  mean=420  median=180  p99=6100\nhist: tall bars at 100-200 ms, long thin tail to the right\nnorm(loc=2, scale=1.8).cdf(0)  -> 0.133",
  "questions": [
    {
      "prompt": [
        "응답시간 요약: mean=420ms, median=180ms, p99=6,100ms. 분석가가 '일반적인 요청은 420ms'라고 보고했어요. 진단은?",
        "Response times: mean=420 ms, median=180 ms, p99=6,100 ms. An analyst reports 'a typical request takes 420 ms.' Diagnosis?"
      ],
      "choices": [
        [
          "긴 오른쪽 꼬리가 평균을 끌어올렸으니 전형적인 요청은 중앙값 180ms에 가깝다",
          "A long right tail pulled the mean up; a typical request is nearer the 180 ms median"
        ],
        [
          "정규 분포이므로 420ms가 맞다",
          "The data is normal, so 420 ms is right"
        ],
        [
          "왼쪽으로 치우친 분포다",
          "The distribution is left-skewed"
        ],
        [
          "p99가 평균보다 커서 데이터가 잘못됐다",
          "The p99 exceeds the mean, so the data is corrupt"
        ]
      ],
      "explanation": [
        "평균이 중앙값의 두 배가 넘고 p99가 매우 크면 오른쪽 꼬리가 긴 분포예요. 정규라면 평균과 중앙값이 비슷해야 하고, p99가 평균보다 큰 것은 정상이에요.",
        "A mean over twice the median plus a huge p99 means a long right tail. Normal data would have mean ≈ median, and a p99 above the mean is expected."
      ],
      "concept": "skew-mean-median",
      "reference": "https://docs.python.org/3/library/statistics.html#statistics.median"
    },
    {
      "prompt": [
        "분당 주문 수(0이 많고 오른쪽 꼬리가 김)에서 평균±2SD 밖을 '5%만 예상'이라며 표시했는데 실제 비율이 달라요. 진단은?",
        "For orders per minute (many zeros, long right tail) values beyond mean ± 2 SD are flagged as 'only 5% expected,' but the observed share differs. Diagnosis?"
      ],
      "choices": [
        [
          "±2SD에 약 95%라는 규칙은 정규 분포 가정이므로 실제 분위수로 기준을 정해야 한다",
          "The ~95% within 2 SD rule assumes normality; set thresholds from the data's quantiles"
        ],
        [
          "그 규칙은 모든 분포에 성립하므로 데이터가 틀렸다",
          "The rule holds for every distribution, so the data is wrong"
        ],
        [
          "±1SD로 바꾸면 정확히 5%가 된다",
          "Switching to ±1 SD gives exactly 5%"
        ],
        [
          "0을 지우면 규칙이 성립한다",
          "Deleting the zeros makes the rule hold"
        ]
      ],
      "explanation": [
        "68–95 규칙은 정규 분포의 성질이라 치우친 개수 데이터에서는 꼬리 비율이 달라요. 0은 실제 관측이므로 지우면 분포를 왜곡해요.",
        "The 68–95 rule is a property of the normal distribution; skewed counts have different tail shares. Zeros are real observations, so deleting them distorts the data."
      ],
      "concept": "normal-rule-misuse",
      "reference": "https://docs.python.org/3/library/statistics.html#statistics.quantiles"
    },
    {
      "prompt": [
        "시간당 티켓 수(평균 2, SD 1.8)를 정규로 모델링하니 norm(2, 1.8).cdf(0)≈0.13이에요. 진단은?",
        "Tickets per hour (mean 2, SD 1.8) are modeled as normal, and norm(2, 1.8).cdf(0) ≈ 0.13. Diagnosis?"
      ],
      "choices": [
        [
          "불가능한 음수 개수에 약 13%를 주므로 포아송 같은 이산 개수 모델을 검토해야 한다",
          "The model puts ~13% on impossible negative counts; consider a discrete count model such as Poisson"
        ],
        [
          "scale을 키우면 해결된다",
          "Increasing the scale fixes it"
        ],
        [
          "cdf 함수의 버그다",
          "It is a bug in cdf"
        ],
        [
          "음수 티켓은 환불을 뜻한다",
          "Negative tickets mean refunds"
        ]
      ],
      "explanation": [
        "개수는 0 이상의 정수인데 평균이 0에 가까운 정규 모델은 음수에 확률을 줘요. scale을 키우면 음수 쪽 확률이 오히려 늘어요.",
        "Counts are non-negative integers, but a normal model centered near 0 assigns probability to negatives. A larger scale would put even more mass below zero."
      ],
      "concept": "count-data-model-choice",
      "reference": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.poisson.html"
    },
    {
      "prompt": [
        "주사위를 die = int(random.random() * 6)로 구현했더니 히스토그램에 0~5만 고르게 나오고 6이 없어요. 진단은?",
        "A die is coded as die = int(random.random() * 6). The histogram shows 0–5 evenly and no 6. Diagnosis?"
      ],
      "choices": [
        [
          "random()은 [0, 1) 범위라 결과가 0~5이므로 1을 더하거나 randint(1, 6)을 써야 한다",
          "random() returns [0, 1), so results are 0–5; add 1 or use randint(1, 6)"
        ],
        [
          "표본이 작아 아직 6이 안 나왔을 뿐이다",
          "The sample is just too small for a 6 yet"
        ],
        [
          "분포가 균등하지 않다",
          "The distribution is not uniform"
        ],
        [
          "int()가 반올림해서 6이 사라진다",
          "int() rounds, which removes 6"
        ]
      ],
      "explanation": [
        "random()은 1을 포함하지 않아 6을 곱해도 6 미만이고, int()는 소수부를 버려요(반올림이 아님). 0~5가 고르게 나오므로 균등성은 맞고 범위가 한 칸 밀린 거예요.",
        "random() never returns 1, so the product stays below 6, and int() truncates rather than rounds. 0–5 are even, so it is uniform but shifted by one."
      ],
      "concept": "uniform-support-off-by-one",
      "reference": "https://docs.python.org/3/library/random.html#random.random"
    },
    {
      "prompt": [
        "불량 4개가 섞인 10개 중 5개를 비복원으로 뽑을 때 불량 수를 binom(5, 0.4)로 계산했어요. 무엇이 잘못됐나요?",
        "From 10 items with 4 defective, 5 are drawn without replacement, and the defect count is modeled as binom(5, 0.4). What is wrong?"
      ],
      "choices": [
        [
          "비복원이라 시행이 독립이 아니므로 초기하 분포가 맞다",
          "Draws without replacement are not independent, so the hypergeometric distribution fits"
        ],
        [
          "확률을 0.5로 바꿔야 한다",
          "The probability should be 0.5"
        ],
        [
          "포아송 분포를 써야 한다",
          "A Poisson distribution should be used"
        ],
        [
          "정규 분포가 더 정확하다",
          "A normal distribution is more accurate"
        ]
      ],
      "explanation": [
        "이항 분포는 독립 시행에서 성공 확률이 고정일 때 맞아요. 10개 중 절반을 비복원으로 뽑으면 앞선 결과가 남은 불량 비율을 바꾸므로 hypergeom이 정확해요.",
        "The binomial needs independent trials with a fixed probability. Drawing half of 10 without replacement changes the remaining defect share, so hypergeom is exact."
      ],
      "concept": "binomial-vs-hypergeometric",
      "reference": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.hypergeom.html"
    },
    {
      "prompt": [
        "지연시간 히스토그램이 40ms와 900ms 근처에 봉우리 두 개를 보이고 평균은 470ms예요. 가장 근거 있는 진단은?",
        "A latency histogram has peaks near 40 ms and 900 ms, and the mean is 470 ms. Which diagnosis is best supported?"
      ],
      "choices": [
        [
          "두 하위 집단이 섞였을 수 있고 470ms 근처엔 관측이 드무니 캐시 여부 같은 변수로 나눠 확인한다",
          "Two subgroups may be mixed and few requests sit near 470 ms; split by a candidate variable such as cache status to check"
        ],
        [
          "470ms가 가장 흔한 지연시간이다",
          "470 ms is the most common latency"
        ],
        [
          "정규 분포라 평균으로 충분하다",
          "It is normal, so the mean suffices"
        ],
        [
          "구간을 넓히면 봉우리가 사라지니 무시한다",
          "Wider bins hide the peaks, so ignore them"
        ]
      ],
      "explanation": [
        "쌍봉 분포의 평균은 골짜기에 떨어져 실제 요청을 대표하지 못해요. 원인은 아직 가설이라 구분 변수로 나눠 검증해야 하고, 구간을 넓혀 모양을 가리는 것은 진단이 아니에요.",
        "The mean of a bimodal distribution falls in the valley and represents no real request. The cause is still a hypothesis to test by splitting; hiding the shape with wide bins is not a diagnosis."
      ],
      "concept": "bimodal-mixture",
      "reference": "https://numpy.org/doc/stable/reference/generated/numpy.histogram.html"
    },
    {
      "prompt": [
        "분석가: 'n=500이니 중심 극한 정리에 따라 개별 주문 금액이 정규 분포를 따른다.' 무엇이 틀렸나요?",
        "An analyst says: 'n=500, so by the central limit theorem each order amount is normally distributed.' What is wrong?"
      ],
      "choices": [
        [
          "중심 극한 정리는 표본 평균의 분포에 관한 것이며 개별 금액은 여전히 치우칠 수 있다",
          "The CLT is about the distribution of the sample mean; individual amounts can stay skewed"
        ],
        [
          "n이 30 이상이면 모든 데이터가 정규가 된다",
          "Any data becomes normal once n ≥ 30"
        ],
        [
          "중심 극한 정리는 n=5,000부터 성립한다",
          "The CLT only applies from n=5,000"
        ],
        [
          "틀린 곳이 없다",
          "Nothing is wrong"
        ]
      ],
      "explanation": [
        "표본을 늘려도 개별 관측의 분포 모양은 그대로예요. 근사적으로 정규에 가까워지는 것은 반복 추출한 표본 평균들의 분포예요.",
        "More data does not reshape individual observations. What approaches normality is the distribution of sample means across repeated samples."
      ],
      "concept": "clt-scope",
      "reference": "https://www.itl.nist.gov/div898/handbook/eda/eda.htm"
    },
    {
      "prompt": [
        "오류가 시간당 평균 3건이라 포아송으로 P(0건)=e^-3≈0.05를 예상했는데, 로그에선 40%의 시간이 0건이고 20건 넘는 시간도 있어요. 진단은?",
        "Errors average 3/hour, so Poisson predicts P(0)=e^-3≈0.05, yet logs show 40% of hours with zero and some above 20. Diagnosis?"
      ],
      "choices": [
        [
          "0과 큰 값이 모두 많아 분산이 평균보다 훨씬 크므로, 일정한 비율·독립 발생을 가정한 포아송이 맞지 않는다",
          "Excess zeros and spikes mean variance far exceeds the mean, so a constant-rate independent Poisson does not fit"
        ],
        [
          "평균을 0으로 바꾸면 맞는다",
          "Setting the mean to 0 makes it fit"
        ],
        [
          "로그가 틀렸다",
          "The logs are wrong"
        ],
        [
          "0건이 많을수록 포아송이 잘 맞는다",
          "More zeros means Poisson fits better"
        ]
      ],
      "explanation": [
        "포아송은 분산이 평균과 같아요. 0이 너무 많으면서 큰 값도 있다는 것은 과대 산포로, 오류가 몰려 나오는 패턴과 일치해요. 평균을 0으로 두면 20건을 설명할 수 없어요.",
        "A Poisson has variance equal to its mean. Too many zeros plus big spikes is overdispersion, consistent with bursty errors. A mean of 0 could never produce 20."
      ],
      "concept": "poisson-overdispersion",
      "reference": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.poisson.html"
    },
    {
      "prompt": [
        "파일 크기(1KB~5GB)를 구간 10개 히스토그램으로 그렸더니 거의 모든 값이 첫 구간에 몰렸어요. 진단은?",
        "File sizes from 1 KB to 5 GB are plotted in 10 equal bins, and almost everything lands in the first bin. Diagnosis?"
      ],
      "choices": [
        [
          "여러 자릿수에 걸친 오른쪽 치우침이라 np.logspace 구간이나 로그 축으로 봐야 한다",
          "Right skew spanning orders of magnitude; use np.logspace bins or a log axis"
        ],
        [
          "데이터가 손상됐다",
          "The data is corrupted"
        ],
        [
          "구간을 3개로 줄이면 모양이 보인다",
          "Three bins would reveal the shape"
        ],
        [
          "정규 분포라 정상이다",
          "It is normal, so this is fine"
        ]
      ],
      "explanation": [
        "같은 폭 구간 하나가 약 500MB라 작은 파일이 전부 한 구간에 들어가요. 로그 간격 구간은 각 자릿수를 따로 보여 줘요. 구간을 줄이면 더 뭉개져요.",
        "Each equal bin is ~500 MB wide, so every small file shares bin one. Log-spaced bins show each order of magnitude; fewer bins blur it more."
      ],
      "concept": "log-scale-binning",
      "reference": "https://numpy.org/doc/stable/reference/generated/numpy.logspace.html"
    },
    {
      "prompt": [
        "n=50,000에서 shapiro p<0.001이지만 Q-Q 그림은 거의 직선이에요. 분석가는 '정규 기반 방법 불가'라고 결론 냈어요. 진단은?",
        "With n=50,000, shapiro gives p<0.001, yet the Q-Q plot is nearly straight. The analyst rules out normal-based methods. Diagnosis?"
      ],
      "choices": [
        [
          "표본이 매우 크면 사소한 이탈도 유의하고 큰 N의 p값은 부정확할 수 있으니 Q-Q 그림과 방법의 강건성으로 판단한다",
          "Huge n flags trivial departures and large-N p-values may be inaccurate; judge from the Q-Q plot and the method's robustness"
        ],
        [
          "p<0.001이면 심하게 치우쳤다는 증거다",
          "p<0.001 proves heavy skew"
        ],
        [
          "Q-Q 그림은 큰 표본에 쓸 수 없다",
          "Q-Q plots cannot be used on large samples"
        ],
        [
          "p>0.05가 나올 때까지 검정을 반복한다",
          "Rerun the test until p>0.05"
        ]
      ],
      "explanation": [
        "p값은 이탈의 크기가 아니라 검출 여부를 말해요. SciPy 문서도 큰 N에서 shapiro p값의 정확성을 경고하므로, 실질적 이탈은 그림으로 판단해요. 반복 검정은 결론을 바꾸지 않아요.",
        "A p-value reports detectability, not size of departure, and SciPy's docs caution about shapiro p-values for large N. Judge practical departure visually; rerunning changes nothing."
      ],
      "concept": "normality-test-large-n",
      "reference": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.shapiro.html"
    }
  ]
} satisfies AuthoredLesson;
