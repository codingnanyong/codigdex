import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "ddof, 값 하나, 단위 변환, 상수 입력, 부동소수점 등 경계 조건에서 분산·표준편차 계산이 맞는지 검증하세요.",
    "Verify variance and standard deviation at the boundaries: ddof, a single value, unit changes, constant inputs and floating point."
  ],
  "example": "# sample vs population variance\nvar = sum((x - mean)**2) / (n - ddof)\n# ddof=0 -> population, ddof=1 -> sample\n# SE of mean = sd / sqrt(n)",
  "questions": [
    {
      "prompt": [
        "x=[2, 4, 6]일 때 np.var(x)와 pd.Series(x).var()의 결과는?",
        "For x=[2, 4, 6], what do np.var(x) and pd.Series(x).var() return?"
      ],
      "choices": [
        [
          "약 2.667과 4.0",
          "About 2.667 and 4.0"
        ],
        [
          "둘 다 4.0",
          "Both 4.0"
        ],
        [
          "둘 다 약 2.667",
          "Both about 2.667"
        ],
        [
          "4.0과 약 2.667",
          "4.0 and about 2.667"
        ]
      ],
      "explanation": [
        "편차 제곱합은 8이에요. NumPy 기본 ddof=0은 3으로, pandas 기본 ddof=1은 2로 나눠요. 라이브러리 기본값이 달라 같은 데이터도 값이 달라져요.",
        "The squared deviations sum to 8. NumPy defaults to ddof=0 (divide by 3) and pandas to ddof=1 (divide by 2), so the same data gives different values."
      ],
      "concept": "ddof-defaults",
      "reference": "https://numpy.org/doc/stable/reference/generated/numpy.var.html"
    },
    {
      "prompt": [
        "statistics.variance([5])와 statistics.pvariance([5])는 각각 어떻게 동작하나요?",
        "How do statistics.variance([5]) and statistics.pvariance([5]) behave?"
      ],
      "choices": [
        [
          "variance는 StatisticsError, pvariance는 0.0",
          "variance raises StatisticsError; pvariance returns 0.0"
        ],
        [
          "둘 다 0.0",
          "Both return 0.0"
        ],
        [
          "둘 다 StatisticsError",
          "Both raise StatisticsError"
        ],
        [
          "variance는 5, pvariance는 0.0",
          "variance returns 5; pvariance returns 0.0"
        ]
      ],
      "explanation": [
        "표본 분산은 n−1로 나누므로 값이 2개 이상 필요해 오류가 나요. 모집단 분산은 n으로 나눠 값 하나의 퍼짐 0을 돌려줘요.",
        "Sample variance divides by n−1 and needs at least two values, so it raises. Population variance divides by n and returns 0 for one value."
      ],
      "concept": "single-value-variance",
      "reference": "https://docs.python.org/3/library/statistics.html#statistics.variance"
    },
    {
      "prompt": [
        "온도의 SD가 2°C예요. 모든 값을 화씨(F=1.8C+32)로 바꾸면 SD는?",
        "Temperatures have an SD of 2 °C. After converting every value with F=1.8C+32, what is the SD?"
      ],
      "choices": [
        [
          "3.6°F",
          "3.6 °F"
        ],
        [
          "35.6°F",
          "35.6 °F"
        ],
        [
          "2°F",
          "2 °F"
        ],
        [
          "12.96°F",
          "12.96 °F"
        ]
      ],
      "explanation": [
        "상수를 더하는 +32는 퍼짐을 바꾸지 않고, 1.8배는 SD를 1.8배 해요: 3.6. 35.6은 +32를 SD에 더한 실수이고, 12.96은 화씨 단위의 분산이에요.",
        "Adding 32 does not change spread; scaling by 1.8 scales the SD: 3.6. 35.6 wrongly adds 32 to the SD, and 12.96 is the variance in °F²."
      ],
      "concept": "linear-transform-sd",
      "reference": "https://docs.python.org/3/library/statistics.html#statistics.stdev"
    },
    {
      "prompt": [
        "독립인 두 처리 단계의 지연 SD가 3ms, 4ms예요. 합계 지연의 SD는?",
        "Two independent processing stages have latency SDs of 3 ms and 4 ms. What is the SD of the total latency?"
      ],
      "choices": [
        [
          "5ms",
          "5 ms"
        ],
        [
          "7ms",
          "7 ms"
        ],
        [
          "25ms",
          "25 ms"
        ],
        [
          "3.5ms",
          "3.5 ms"
        ]
      ],
      "explanation": [
        "독립이면 분산이 더해져 9+16=25이고 SD는 √25=5예요. SD를 그대로 더한 7은 완전한 양의 상관일 때만 맞고, 25는 SD가 아니라 분산이에요.",
        "For independent parts variances add: 9+16=25, so SD=5. Adding SDs to get 7 holds only under perfect positive correlation, and 25 is the variance."
      ],
      "concept": "variance-of-sum",
      "reference": "https://docs.python.org/3/library/statistics.html#statistics.NormalDist"
    },
    {
      "prompt": [
        "data=[10, 11, 12, 13, 1000]에서 1000을 14로 고쳐도 값이 그대로인 산포 지표는?",
        "For data=[10, 11, 12, 13, 1000], which spread measure is unchanged if 1000 is corrected to 14?"
      ],
      "choices": [
        [
          "사분위 범위(IQR)",
          "The interquartile range (IQR)"
        ],
        [
          "표준편차",
          "The standard deviation"
        ],
        [
          "분산",
          "The variance"
        ],
        [
          "범위(최댓값−최솟값)",
          "The range (max − min)"
        ]
      ],
      "explanation": [
        "기본 선형 보간에서 두 경우 모두 Q1=11, Q3=13이라 IQR=2예요. SD·분산은 극단값 제곱 편차에 크게 흔들리고, 범위는 990에서 4로 바뀌어요.",
        "With default linear interpolation Q1=11 and Q3=13 in both cases, so IQR=2. SD and variance swing with the extreme squared deviation, and the range drops from 990 to 4."
      ],
      "concept": "robust-spread-iqr",
      "reference": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.iqr.html"
    },
    {
      "prompt": [
        "statistics.correlation([1, 2, 3], [5, 5, 5])는 어떻게 동작하나요?",
        "What does statistics.correlation([1, 2, 3], [5, 5, 5]) do?"
      ],
      "choices": [
        [
          "한 입력이 상수(분산 0)라 StatisticsError를 낸다",
          "Raises StatisticsError because one input is constant (zero variance)"
        ],
        [
          "0.0을 돌려준다",
          "Returns 0.0"
        ],
        [
          "1.0을 돌려준다",
          "Returns 1.0"
        ],
        [
          "nan을 돌려준다",
          "Returns nan"
        ]
      ],
      "explanation": [
        "상관계수는 두 표준편차로 나누는데 상수 입력은 SD가 0이라 정의되지 않아요. Python statistics는 이를 오류로 알리며, '관계 없음' 0.0으로 바꿔 주지 않아요.",
        "Correlation divides by both SDs, and a constant input has SD 0, so it is undefined. Python's statistics raises an error rather than reporting 0.0."
      ],
      "concept": "zero-variance-correlation",
      "reference": "https://docs.python.org/3/library/statistics.html#statistics.correlation"
    },
    {
      "prompt": [
        "지표 A는 평균 100·SD 10, 지표 B(일일 손익, 음수 가능)는 평균 0.5·SD 10이에요. 변동계수(SD/평균)로 둘을 비교해도 될까요?",
        "Metric A: mean 100, SD 10. Metric B (daily profit, can be negative): mean 0.5, SD 10. Can the coefficient of variation (SD/mean) compare them?"
      ],
      "choices": [
        [
          "A엔 쓸 수 있지만 B는 평균이 0 근처이고 부호가 바뀔 수 있어 CV 20이 부풀려지므로 같은 단위의 SD 등으로 비교한다",
          "Fine for A, but B's mean is near zero and can flip sign, inflating its CV to 20; compare SDs in shared units instead"
        ],
        [
          "CV는 항상 비교할 수 있다",
          "CV is always comparable"
        ],
        [
          "B의 CV가 20이니 A보다 200배 불안정하다",
          "B's CV of 20 means it is 200× less stable than A"
        ],
        [
          "SD가 같으니 CV도 같다",
          "Equal SDs mean equal CVs"
        ]
      ],
      "explanation": [
        "CV는 양수이고 0에서 먼 평균을 전제해요. 평균이 0.5에서 −0.5로 바뀌면 CV 부호까지 뒤집히므로 B의 200배라는 비교는 의미가 없어요. SD가 같아도 평균이 다르면 CV는 달라요.",
        "CV assumes a positive mean well away from zero. If B's mean moved from 0.5 to −0.5 the CV would flip sign, so '200× less stable' is meaningless. Equal SDs with different means give different CVs."
      ],
      "concept": "coefficient-of-variation-limits",
      "reference": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.variation.html"
    },
    {
      "prompt": [
        "주문 100건의 SD가 20이에요. 같은 방식으로 400건을 모으면 예상되는 변화는?",
        "100 orders have an SD of 20. If you collect 400 orders the same way, what do you expect?"
      ],
      "choices": [
        [
          "SD는 약 20 그대로, 평균의 표준오차는 2에서 1로 준다",
          "SD stays about 20; the standard error of the mean drops from 2 to 1"
        ],
        [
          "SD와 표준오차가 모두 절반이 된다",
          "Both SD and standard error halve"
        ],
        [
          "SD가 5로 줄어든다",
          "SD drops to 5"
        ],
        [
          "표준오차가 0.5로 줄어든다",
          "The standard error drops to 0.5"
        ]
      ],
      "explanation": [
        "SD는 데이터 자체의 퍼짐이라 n과 함께 줄지 않아요. 표준오차는 SD/√n이므로 20/10=2에서 20/20=1이 돼요. 0.5는 √n 대신 n에 비례해 줄인 오해예요.",
        "SD describes the data's own spread and does not shrink with n. The standard error is SD/√n: 20/10=2 becomes 20/20=1. 0.5 wrongly scales by n instead of √n."
      ],
      "concept": "sd-vs-standard-error",
      "reference": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.sem.html"
    },
    {
      "prompt": [
        "그룹 A는 n=10·SD=2, 그룹 B는 n=100·SD=20인데 ttest_ind(a, b, equal_var=True)로 비교했어요. 무엇을 바꿔야 하나요?",
        "Group A: n=10, SD=2. Group B: n=100, SD=20. They are compared with ttest_ind(a, b, equal_var=True). What should change?"
      ],
      "choices": [
        [
          "등분산 가정이 깨졌으므로 equal_var=False로 Welch 검정을 쓴다",
          "The equal-variance assumption fails, so use Welch's test with equal_var=False"
        ],
        [
          "n이 충분히 커서 그대로 둔다",
          "Keep it; n is large enough"
        ],
        [
          "대응 표본 검정으로 바꾼다",
          "Switch to a paired test"
        ],
        [
          "B의 큰 값을 지워 SD를 맞춘다",
          "Delete B's large values to match the SDs"
        ]
      ],
      "explanation": [
        "SD가 10배 다르고 n도 불균형이면 합동 분산이 오차를 잘못 추정해요. Welch 검정은 그룹별 분산을 따로 써요. 두 그룹은 짝지어진 측정이 아니고, 값을 지워 맞추는 것은 데이터 조작이에요.",
        "A tenfold SD gap with unequal n makes the pooled variance misstate the error; Welch uses each group's own variance. The groups are not paired, and deleting values is data manipulation."
      ],
      "concept": "unequal-variance-welch",
      "reference": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.ttest_ind.html"
    },
    {
      "prompt": [
        "x = 1e9 + np.array([1., 2., 3.])에서 np.mean(x**2) - np.mean(x)**2가 음수를 출력했어요. 올바른 조치는?",
        "For x = 1e9 + np.array([1., 2., 3.]), np.mean(x**2) - np.mean(x)**2 printed a negative number. What is the right fix?"
      ],
      "choices": [
        [
          "거의 같은 큰 수끼리 빼며 자릿수를 잃었으니 평균을 먼저 빼는 np.var(x)로 계산한다(약 0.667)",
          "Subtracting two huge near-equal numbers lost precision; use np.var(x), which subtracts the mean first (≈0.667)"
        ],
        [
          "값이 비슷하면 분산은 음수가 될 수 있다",
          "Variance can be negative when values are close"
        ],
        [
          "float32로 바꿔 정밀도를 높인다",
          "Cast to float32 for more precision"
        ],
        [
          "결과의 절댓값을 분산으로 쓴다",
          "Use the absolute value of the result"
        ]
      ],
      "explanation": [
        "분산은 정의상 0 이상이에요. 약 1e18 크기의 두 수를 빼면 부동소수점 간격이 실제 분산보다 커져 의미 없는 값이 나와요. float32는 정밀도가 더 낮고, 절댓값도 여전히 틀린 값이에요.",
        "Variance is never negative. Subtracting two values near 1e18 leaves floating-point spacing larger than the true variance. float32 has less precision, and the absolute value is still wrong."
      ],
      "concept": "variance-catastrophic-cancellation",
      "reference": "https://numpy.org/doc/stable/reference/generated/numpy.var.html"
    }
  ]
} satisfies AuthoredLesson;
