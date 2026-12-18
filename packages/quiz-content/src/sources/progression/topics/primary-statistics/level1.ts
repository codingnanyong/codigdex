import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "구체적인 조사 사례와 코드에서 모집단·표본·통계량·표집 설계의 역할을 구별하세요.",
    "Tell population, sample, statistic and sampling design apart in concrete surveys and code."
  ],
  "example": "members = load_members()                         # 20,000 rows -> population\nsurvey  = members.sample(n=400, random_state=7)  # sample\nprint(survey['spend'].mean())                    # statistic -> 31000",
  "questions": [
    {
      "prompt": [
        "회원 20,000명 중 무작위로 400명에게 설문해 평균 지출을 추정해요. 20,000명 전체는 무엇인가요?",
        "A shop with 20,000 members surveys 400 randomly chosen members to estimate average spend. What are the 20,000 members?"
      ],
      "choices": [
        [
          "모집단",
          "The population"
        ],
        [
          "표본",
          "The sample"
        ],
        [
          "표본 통계량",
          "A sample statistic"
        ],
        [
          "무응답 집단",
          "The non-response group"
        ]
      ],
      "explanation": [
        "결론이 향하는 대상 전체가 모집단이고 실제로 조사한 400명이 표본이에요. 규모가 크다고 표본이 되는 것은 아니에요.",
        "The population is the whole group the conclusion is about; the 400 surveyed are the sample. Size alone does not make a group the sample."
      ],
      "concept": "population-vs-sample",
      "reference": "https://docs.python.org/3/library/statistics.html#statistics.pvariance"
    },
    {
      "prompt": [
        "같은 설문에서 응답자 400명의 평균 지출이 31,000원이었어요. 이 숫자의 역할은?",
        "In that survey the 400 respondents averaged 31,000 won. What role does this number play?"
      ],
      "choices": [
        [
          "모집단 평균을 추정하는 표본 통계량",
          "A sample statistic that estimates the population mean"
        ],
        [
          "모집단 평균 그 자체",
          "The population mean itself"
        ],
        [
          "전수 조사 결과",
          "A census result"
        ],
        [
          "표집 오차의 크기",
          "The size of the sampling error"
        ]
      ],
      "explanation": [
        "표본에서 계산한 값은 통계량이고 모수를 추정할 뿐이에요. 다른 400명을 뽑으면 값이 달라지므로 모집단 평균 자체로 볼 수 없어요.",
        "A value computed from a sample is a statistic that only estimates the parameter; another 400 members would give a different value, so it is not the population mean."
      ],
      "concept": "statistic-vs-parameter",
      "reference": "https://docs.python.org/3/library/statistics.html#statistics.variance"
    },
    {
      "prompt": [
        "시 여론조사가 유선전화 번호부에서 무작위로 번호를 뽑아요. 유선전화가 없는 주민은 절대 뽑히지 않아요. 핵심 문제는?",
        "A city poll draws numbers at random from a landline directory. Residents without a landline can never be selected. What is the core problem?"
      ],
      "choices": [
        [
          "표집 틀이 모집단 일부를 빠뜨리는 포함 누락",
          "The sampling frame misses part of the population (undercoverage)"
        ],
        [
          "무작위 추출이므로 문제가 없다",
          "Random draws make it unbiased anyway"
        ],
        [
          "표본 크기가 너무 작다",
          "The sample is too small"
        ],
        [
          "응답 거부로 생긴 무응답 편향이다",
          "It is non-response bias from refusals"
        ]
      ],
      "explanation": [
        "무작위 추출은 표집 틀 안에서만 공정해요. 틀 밖 주민은 뽑힐 확률이 0이라 표본을 늘려도 해결되지 않고, 거절한 것이 아니므로 무응답 편향과도 달라요.",
        "Random draws are fair only within the frame. People outside it have zero chance, so more data cannot fix it, and since nobody refused, it is not non-response bias."
      ],
      "concept": "sampling-frame-undercoverage",
      "reference": "https://www.itl.nist.gov/div898/handbook/"
    },
    {
      "prompt": [
        "1학년 900명, 4학년 100명이 든 df에 df.groupby('grade').sample(frac=0.1)을 실행했어요. 결과 표본은?",
        "df holds 900 first-years and 100 seniors. What does df.groupby('grade').sample(frac=0.1) return?"
      ],
      "choices": [
        [
          "학년마다 무작위로 뽑힌 1학년 90명, 4학년 10명",
          "90 first-years and 10 seniors, drawn at random within each grade"
        ],
        [
          "학년 구분 없이 무작위로 뽑힌 100명",
          "100 students drawn without regard to grade"
        ],
        [
          "학년별 50명씩",
          "50 students from each grade"
        ],
        [
          "각 학년의 앞쪽 10% 행",
          "The first 10% of rows in each grade"
        ]
      ],
      "explanation": [
        "그룹별 sample은 각 그룹 안에서 같은 비율로 무작위 추출해 학년 비율을 보존하는 층화 표본을 만들어요. 앞쪽 행을 고르는 것은 head이고, 학년별 동일 인원은 비례 배분이 아니에요.",
        "Group-wise sample draws the same fraction at random inside each group, giving a proportional stratified sample. Taking leading rows is head(), and equal counts per grade is not proportional."
      ],
      "concept": "stratified-sampling",
      "reference": "https://pandas.pydata.org/docs/reference/api/pandas.core.groupby.DataFrameGroupBy.sample.html"
    },
    {
      "prompt": [
        "random.sample(range(1, 11), 3)의 결과에 대해 항상 참인 것은?",
        "What is always true about the result of random.sample(range(1, 11), 3)?"
      ],
      "choices": [
        [
          "1~10 중 서로 다른 값 3개다",
          "It holds three distinct values from 1 to 10"
        ],
        [
          "같은 값이 반복될 수 있다",
          "A value may repeat"
        ],
        [
          "항상 오름차순이다",
          "It is always in ascending order"
        ],
        [
          "11이 포함될 수 있다",
          "It may include 11"
        ]
      ],
      "explanation": [
        "random.sample은 비복원 추출이라 중복이 없고, range(1, 11)에는 11이 없어요. 결과는 선택된 순서라 정렬되어 있지 않아요. 복원 추출은 random.choices예요.",
        "random.sample draws without replacement, so no repeats, and range(1, 11) excludes 11. The list is in selection order, not sorted. Sampling with replacement is random.choices."
      ],
      "concept": "sampling-without-replacement",
      "reference": "https://docs.python.org/3/library/random.html#random.sample"
    },
    {
      "prompt": [
        "상품 페이지의 '평가해 주세요!' 버튼에 방문자 3%가 응답했고, 대부분 매우 만족이거나 매우 불만이었어요. 이 표본은?",
        "A product page shows a 'Rate us!' button; 3% of visitors respond, mostly very happy or very angry. What kind of sample is this?"
      ],
      "choices": [
        [
          "강한 의견이 과대 대표되는 자발적 응답 표본",
          "A voluntary-response sample that over-represents strong opinions"
        ],
        [
          "단순 무작위 표본",
          "A simple random sample"
        ],
        [
          "층화 표본",
          "A stratified sample"
        ],
        [
          "전수 조사",
          "A census"
        ]
      ],
      "explanation": [
        "응답 여부를 방문자가 스스로 정하므로 의견이 강한 사람이 더 많이 남아요. 3%가 무작위로 선택된 것이 아니라서 단순 무작위 표본이 아니에요.",
        "Visitors decide for themselves whether to respond, so strong opinions dominate. The 3% were not randomly selected, so it is not a simple random sample."
      ],
      "concept": "voluntary-response-sample",
      "reference": "https://www.itl.nist.gov/div898/handbook/"
    },
    {
      "prompt": [
        "다음 중 표본이 아니라 모집단 전체를 측정하는 경우는?",
        "Which of these measures the entire population rather than a sample?"
      ],
      "choices": [
        [
          "이 서버실의 팬 고장 수를 알려고 랙 12개를 모두 점검한다",
          "Checking all 12 racks to count faulty fans in this one server room"
        ],
        [
          "전구 1만 개 중 50개로 수명 시험을 한다",
          "Life-testing 50 bulbs from a batch of 10,000"
        ],
        [
          "유권자 1,000명에게 전화 조사를 한다",
          "Phoning 1,000 voters"
        ],
        [
          "국 한 숟가락으로 냄비 전체의 간을 본다",
          "Tasting one spoonful to judge a whole pot of soup"
        ]
      ],
      "explanation": [
        "질문 대상이 이 서버실의 랙이면 12개 전부가 모집단이고 모두 점검하면 전수 조사예요. 나머지는 일부로 전체를 추정하는 표본이에요.",
        "If the question is about this room's racks, all 12 are the population and checking every one is a census. The others use a part to estimate the whole."
      ],
      "concept": "census-vs-sample",
      "reference": "https://www.itl.nist.gov/div898/handbook/"
    },
    {
      "prompt": [
        "매장 200곳 중 20곳을 무작위로 고르고, 고른 매장의 직원은 전원 조사했어요. 이 설계는?",
        "You randomly pick 20 of 200 stores and survey every employee in the chosen stores. What design is this?"
      ],
      "choices": [
        [
          "군집 표집",
          "Cluster sampling"
        ],
        [
          "층화 표집",
          "Stratified sampling"
        ],
        [
          "직원 단위 단순 무작위 표집",
          "Simple random sampling of employees"
        ],
        [
          "편의 표집",
          "Convenience sampling"
        ]
      ],
      "explanation": [
        "무작위로 뽑는 단위가 매장(군집)이고 뽑힌 군집은 전부 조사하므로 군집 표집이에요. 층화 표집이라면 모든 층에서 일부를 뽑지만, 여기서는 나머지 180개 매장이 통째로 빠져요.",
        "The randomly chosen unit is the store (cluster) and chosen clusters are surveyed fully. Stratified sampling would draw from every stratum, whereas here 180 stores are left out entirely."
      ],
      "concept": "cluster-sampling",
      "reference": "https://www.itl.nist.gov/div898/handbook/"
    },
    {
      "prompt": [
        "같은 df에 df.sample(n=5, random_state=42)를 두 번 실행하면?",
        "What happens if you run df.sample(n=5, random_state=42) twice on the same df?"
      ],
      "choices": [
        [
          "두 번 모두 같은 5행이 나온다",
          "The same 5 rows come back both times"
        ],
        [
          "매번 다른 5행이 나온다",
          "Different rows come back each time"
        ],
        [
          "항상 앞쪽 5행이 나온다",
          "The first 5 rows always come back"
        ],
        [
          "두 번째 호출은 오류가 난다",
          "The second call raises an error"
        ]
      ],
      "explanation": [
        "random_state를 고정하면 난수 생성 시드가 정해져 같은 데이터에서 같은 표본이 재현돼요. 무작위성이 사라져 앞 행을 고르는 것은 아니에요.",
        "A fixed random_state seeds the generator, so the same data yields the same sample. It does not turn sampling into taking the first rows."
      ],
      "concept": "reproducible-sampling",
      "reference": "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.sample.html"
    },
    {
      "prompt": [
        "스타트업 성공 요인을 알려고 5년 넘게 살아남은 회사의 창업자만 인터뷰했어요. 표본에서 빠진 것은?",
        "To learn why startups succeed, you interview only founders whose companies survived five years. What is missing from the sample?"
      ],
      "choices": [
        [
          "실패한 회사라서, 결과로 표본을 골라 생존자 편향이 생긴다",
          "Failed companies, so selecting on the outcome creates survivorship bias"
        ],
        [
          "더 크게 성공한 창업자",
          "Even more successful founders"
        ],
        [
          "더 긴 설문지",
          "A longer questionnaire"
        ],
        [
          "창업자 나이의 중앙값",
          "The median founder age"
        ]
      ],
      "explanation": [
        "실패한 회사도 같은 습관을 가졌을 수 있는데, 그들을 빼면 그 습관이 성공과 관련 있는지 비교할 수 없어요. 성공 사례를 더 모아도 비교 집단은 생기지 않아요.",
        "Failed companies may share the same habits; without them you cannot tell whether a habit relates to success. More success stories add no comparison group."
      ],
      "concept": "survivorship-bias",
      "reference": "https://www.itl.nist.gov/div898/handbook/"
    }
  ]
} satisfies AuthoredLesson;
