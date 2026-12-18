import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 숫자와 표, 짧은 코드로 확률 규칙을 적용해 실제 값을 계산하고 결과를 예측하세요.",
    "Apply probability rules to small numbers, tables and short code to compute values and predict outcomes."
  ],
  "example": "P(A)=0.3  P(B)=0.5  P(A and B)=0.1\nP(A | B) = P(A and B) / P(B) = 0.1 / 0.5 = 0.2\nindependent?  P(A)*P(B) = 0.15 != 0.1  -> no",
  "questions": [
    {
      "prompt": [
        "P(A)=0.3, P(B)=0.5, P(A와 B)=0.1일 때 P(A 또는 B)는?",
        "Given P(A)=0.3, P(B)=0.5 and P(A and B)=0.1, what is P(A or B)?"
      ],
      "choices": [
        [
          "0.7",
          "0.7"
        ],
        [
          "0.8",
          "0.8"
        ],
        [
          "0.15",
          "0.15"
        ],
        [
          "0.6",
          "0.6"
        ]
      ],
      "explanation": [
        "두 확률을 더한 뒤 겹친 0.1을 한 번 빼야 해요: 0.3+0.5−0.1. 0.8은 겹친 부분을 두 번 센 값이고, 0.15는 독립일 때 교집합을 구하는 곱이에요.",
        "Add both and subtract the overlap once: 0.3+0.5−0.1. 0.8 double-counts the overlap, and 0.15 is the product used for an intersection under independence."
      ],
      "concept": "addition-rule",
      "reference": "https://www.itl.nist.gov/div898/handbook/"
    },
    {
      "prompt": [
        "독립인 두 배포 검사가 각각 확률 0.1로 실패해요. 하나 이상 실패할 확률은?",
        "Two independent deploy checks each fail with probability 0.1. What is the chance that at least one fails?"
      ],
      "choices": [
        [
          "0.19",
          "0.19"
        ],
        [
          "0.2",
          "0.2"
        ],
        [
          "0.01",
          "0.01"
        ],
        [
          "0.81",
          "0.81"
        ]
      ],
      "explanation": [
        "'하나 이상'은 여사건으로 구해요: 1−0.9×0.9=0.19. 0.2는 둘 다 실패하는 0.01을 중복으로 센 값, 0.01은 둘 다 실패, 0.81은 둘 다 통과할 확률이에요.",
        "Use the complement: 1−0.9×0.9=0.19. 0.2 double-counts the 0.01 both-fail case, 0.01 is both failing and 0.81 is both passing."
      ],
      "concept": "complement-rule",
      "reference": "https://www.itl.nist.gov/div898/handbook/"
    },
    {
      "prompt": [
        "클릭 표: 모바일 클릭 30/미클릭 70, 데스크톱 클릭 20/미클릭 80. P(클릭 | 모바일)은?",
        "Click table: mobile 30 clicked / 70 not, desktop 20 clicked / 80 not. What is P(clicked | mobile)?"
      ],
      "choices": [
        [
          "0.30",
          "0.30"
        ],
        [
          "0.60",
          "0.60"
        ],
        [
          "0.15",
          "0.15"
        ],
        [
          "0.25",
          "0.25"
        ]
      ],
      "explanation": [
        "조건은 분모를 모바일 100명으로 좁혀요: 30/100. 0.60은 클릭한 50명 중 모바일 비율 P(모바일|클릭)이고, 0.15는 전체 200명 기준 결합 확률, 0.25는 전체 클릭률이에요.",
        "The condition narrows the denominator to 100 mobile users: 30/100. 0.60 is P(mobile|clicked), 0.15 is the joint probability over 200, and 0.25 is the overall click rate."
      ],
      "concept": "conditional-probability-table",
      "reference": "https://www.itl.nist.gov/div898/handbook/"
    },
    {
      "prompt": [
        "유병률 1%, 민감도 90%, 위양성률 5%인 검사에서 양성이 나왔어요. 실제 환자일 확률에 가장 가까운 값은?",
        "A test has 1% prevalence, 90% sensitivity and a 5% false-positive rate. Given a positive result, what is closest to the chance of disease?"
      ],
      "choices": [
        [
          "약 15%",
          "About 15%"
        ],
        [
          "약 90%",
          "About 90%"
        ],
        [
          "약 95%",
          "About 95%"
        ],
        [
          "약 1%",
          "About 1%"
        ]
      ],
      "explanation": [
        "1,000명이면 환자 10명 중 9명, 건강한 990명 중 약 49.5명이 양성이라 9/58.5≈15%예요. 90%는 P(양성|환자)를 거꾸로 읽은 값이고, 1%는 검사 결과를 무시한 기저율이에요.",
        "Per 1,000 people, 9 of 10 sick and about 49.5 of 990 healthy test positive: 9/58.5≈15%. 90% reverses P(positive|sick), and 1% ignores the test result."
      ],
      "concept": "bayes-base-rate",
      "reference": "https://www.itl.nist.gov/div898/handbook/"
    },
    {
      "prompt": [
        "참가비 2,000원을 내고 15% 확률로 10,000원을 받는 게임의 1회당 기대 순이익은?",
        "A game costs 2,000 won to play and pays 10,000 won with probability 0.15. What is the expected net gain per play?"
      ],
      "choices": [
        [
          "−500원",
          "−500 won"
        ],
        [
          "+1,500원",
          "+1,500 won"
        ],
        [
          "+8,000원",
          "+8,000 won"
        ],
        [
          "−2,000원",
          "−2,000 won"
        ]
      ],
      "explanation": [
        "0.15×10,000−2,000=−500원이에요. 1,500원은 참가비를 빼지 않은 기대 상금이고, 8,000원은 당첨될 때의 순이익만 본 값이에요.",
        "0.15×10,000−2,000=−500. +1,500 forgets the entry fee, and +8,000 is the net gain only in the winning case."
      ],
      "concept": "expected-value",
      "reference": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.rv_discrete.html"
    },
    {
      "prompt": [
        "공정한 동전을 4번 던져 앞면이 정확히 2번 나올 확률은? (binom.pmf(2, 4, 0.5))",
        "What is the chance of exactly 2 heads in 4 fair coin flips, i.e. binom.pmf(2, 4, 0.5)?"
      ],
      "choices": [
        [
          "0.375",
          "0.375"
        ],
        [
          "0.5",
          "0.5"
        ],
        [
          "0.25",
          "0.25"
        ],
        [
          "0.0625",
          "0.0625"
        ]
      ],
      "explanation": [
        "앞면 2개의 배열은 C(4,2)=6가지이고 각각 (1/2)^4이라 6/16=0.375예요. 0.5는 '절반이 앞면'이라는 직관이고, 0.0625는 특정 배열 하나의 확률이에요.",
        "There are C(4,2)=6 arrangements, each (1/2)^4, giving 6/16=0.375. 0.5 is the 'half are heads' intuition and 0.0625 is a single specific arrangement."
      ],
      "concept": "binomial-pmf",
      "reference": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.binom.html"
    },
    {
      "prompt": [
        "공정한 주사위가 연속 세 번 6이 나왔어요. 다음 던지기가 6일 확률은?",
        "A fair die has shown a six three times in a row. What is the chance the next roll is a six?"
      ],
      "choices": [
        [
          "1/6",
          "1/6"
        ],
        [
          "1/6보다 낮다",
          "Less than 1/6"
        ],
        [
          "1/6보다 높다",
          "More than 1/6"
        ],
        [
          "1/216",
          "1/216"
        ]
      ],
      "explanation": [
        "각 던지기는 독립이라 과거 결과가 다음 확률을 바꾸지 않아요. 1/216은 세 번 연속 6이 나올 사전 확률이지 다음 한 번의 확률이 아니에요.",
        "Rolls are independent, so history does not change the next roll. 1/216 is the prior chance of three sixes in a row, not of the next single roll."
      ],
      "concept": "independence-gamblers-fallacy",
      "reference": "https://docs.python.org/3/library/random.html#random.randint"
    },
    {
      "prompt": [
        "빨강 3개, 파랑 2개가 든 주머니에서 2개를 비복원으로 뽑아요. 둘 다 빨강일 확률은?",
        "A bag holds 3 red and 2 blue chips. Draw two without replacement. What is the chance both are red?"
      ],
      "choices": [
        [
          "0.3",
          "0.3"
        ],
        [
          "0.36",
          "0.36"
        ],
        [
          "0.6",
          "0.6"
        ],
        [
          "0.15",
          "0.15"
        ]
      ],
      "explanation": [
        "3/5×2/4=0.3이에요. 첫 번째로 빨강을 뽑으면 남은 빨강 비율이 바뀌어요. 0.36은 복원 추출 (3/5)^2, 0.6은 첫 번째만 빨강일 확률이에요.",
        "3/5×2/4=0.3, because the first red changes what remains. 0.36 is with replacement, (3/5)^2, and 0.6 is just the first draw being red."
      ],
      "concept": "dependent-draws",
      "reference": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.hypergeom.html"
    },
    {
      "prompt": [
        "rolls = [random.randint(1, 6) for _ in range(100_000)] 후 print(sum(rolls)/len(rolls))의 출력으로 예상되는 것은?",
        "After rolls = [random.randint(1, 6) for _ in range(100_000)], what does print(sum(rolls)/len(rolls)) most likely show?"
      ],
      "choices": [
        [
          "3.5에 가까운 값",
          "A value close to 3.5"
        ],
        [
          "실행할 때마다 정확히 3.5",
          "Exactly 3.5 on every run"
        ],
        [
          "3에 가까운 값",
          "A value close to 3"
        ],
        [
          "6에 가까운 값",
          "A value close to 6"
        ]
      ],
      "explanation": [
        "randint(1, 6)은 양 끝을 포함해 기댓값이 3.5이고, 시행이 많으면 평균이 그 근처로 모여요(큰 수의 법칙). 무작위이므로 매번 정확히 3.5는 아니고, 3은 6이 빠진다고 오해한 값이에요.",
        "randint(1, 6) includes both ends, so the expected value is 3.5 and a large average lands near it. It is random, so not exactly 3.5; 3 assumes 6 is excluded."
      ],
      "concept": "law-of-large-numbers-simulation",
      "reference": "https://docs.python.org/3/library/random.html#random.randint"
    },
    {
      "prompt": [
        "A='오늘 출고', B='출고 전 취소'는 동시에 일어날 수 없어요. P(A)=0.6, P(B)=0.1이면 둘은 독립인가요?",
        "A='shipped today' and B='cancelled before shipping' cannot both happen. With P(A)=0.6 and P(B)=0.1, are they independent?"
      ],
      "choices": [
        [
          "아니다: P(A와 B)=0이지만 P(A)P(B)=0.06이다",
          "No: P(A and B)=0 but P(A)P(B)=0.06"
        ],
        [
          "그렇다: 배반 사건이면 독립이다",
          "Yes: mutually exclusive events are independent"
        ],
        [
          "그렇다: 두 확률의 합이 1보다 작다",
          "Yes: their probabilities sum to less than 1"
        ],
        [
          "데이터가 더 있어야 판단할 수 있다",
          "It cannot be decided without more data"
        ]
      ],
      "explanation": [
        "독립이면 P(A와 B)=P(A)P(B)여야 하는데 0≠0.06이에요. 배반 사건은 한쪽이 일어나면 다른 쪽 확률이 0이 되므로, 두 확률이 모두 양수라면 독립일 수 없어요.",
        "Independence requires P(A and B)=P(A)P(B), but 0≠0.06. If one exclusive event occurs the other becomes impossible, so with positive probabilities they cannot be independent."
      ],
      "concept": "exclusive-vs-independent",
      "reference": "https://www.itl.nist.gov/div898/handbook/"
    }
  ]
} satisfies AuthoredLesson;
