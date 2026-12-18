import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "단언을 실제 값과 비동기 결과에 적용합니다.",
    "Apply assertions to concrete values and asynchronous results."
  ],
  "example": "expect(total([2, 3])).toBe(5)",
  "questions": [
    {
      "prompt": [
        "expect(2 + 3).toBe(5)의 결과는?",
        "What happens with expect(2 + 3).toBe(5)?"
      ],
      "choices": [
        [
          "통과",
          "Passes"
        ],
        [
          "값 불일치로 실패",
          "Fails due to unequal values"
        ],
        [
          "예외 단언이 필요해 실패",
          "Fails because a throw assertion is required"
        ],
        [
          "비동기 대기로 보류",
          "Waits asynchronously"
        ]
      ],
      "explanation": [
        "실제 값과 기대값 모두 5입니다.",
        "Both actual and expected values are 5."
      ],
      "concept": "assert-equal",
      "reference": "https://jestjs.io/docs/expect"
    },
    {
      "prompt": [
        "서로 다른 객체 {id: 7} 두 개를 toBe로 비교하면?",
        "What happens when toBe compares two separate objects, each {id: 7}?"
      ],
      "choices": [
        [
          "참조가 달라 실패",
          "Fails because references differ"
        ],
        [
          "필드가 같아 통과",
          "Passes because fields match"
        ],
        [
          "id만 자동 비교해 통과",
          "Passes by automatically comparing id"
        ],
        [
          "객체를 문자열로 바꿔 통과",
          "Passes after automatic string conversion"
        ]
      ],
      "explanation": [
        "toBe는 객체 구조가 아닌 동일성을 비교합니다.",
        "toBe compares identity rather than object structure."
      ],
      "concept": "assert-identity",
      "reference": "https://jestjs.io/docs/expect"
    },
    {
      "prompt": [
        "0.1 + 0.2가 약 0.3인지 검사할 단언은?",
        "Which assertion checks that 0.1 + 0.2 is approximately 0.3?"
      ],
      "choices": [
        [
          "toBeCloseTo(0.3)",
          "toBeCloseTo(0.3)"
        ],
        [
          "toBe(0.3)",
          "toBe(0.3)"
        ],
        [
          "toBeTruthy()",
          "toBeTruthy()"
        ],
        [
          "toBeGreaterThan(0)",
          "toBeGreaterThan(0)"
        ]
      ],
      "explanation": [
        "근사 비교는 작은 부동소수점 오차를 허용합니다.",
        "Approximate comparison allows small floating-point error."
      ],
      "concept": "assert-tolerance",
      "reference": "https://jestjs.io/docs/expect"
    },
    {
      "prompt": [
        "parse('bad')가 동기 예외를 던져야 한다. 올바른 단언은?",
        "parse('bad') should throw synchronously. Which assertion is valid?"
      ],
      "choices": [
        [
          "expect(() => parse('bad')).toThrow()",
          "expect(() => parse('bad')).toThrow()"
        ],
        [
          "expect(parse('bad')).toThrow()",
          "expect(parse('bad')).toThrow()"
        ],
        [
          "expect(parse).toBe('bad')",
          "expect(parse).toBe('bad')"
        ],
        [
          "expect('bad').toThrow()",
          "expect('bad').toThrow()"
        ]
      ],
      "explanation": [
        "단언 도구가 호출을 실행하도록 함수로 감쌉니다.",
        "Wrap the call so the assertion tool executes it."
      ],
      "concept": "assert-throw",
      "reference": "https://jestjs.io/docs/expect"
    },
    {
      "prompt": [
        "rejectingPromise가 실패하는지 기다리며 검사하려면?",
        "How do you wait for and check a rejecting promise?"
      ],
      "choices": [
        [
          "await expect(p).rejects.toThrow()",
          "await expect(p).rejects.toThrow()"
        ],
        [
          "expect(p).toBeTruthy()",
          "expect(p).toBeTruthy()"
        ],
        [
          "expect(() => p).toThrow()",
          "expect(() => p).toThrow()"
        ],
        [
          "expect(p).toBe(undefined)",
          "expect(p).toBe(undefined)"
        ]
      ],
      "explanation": [
        "rejects는 Promise 거부를 검사하고 await는 완료를 기다립니다.",
        "rejects checks rejection, and await waits for completion."
      ],
      "concept": "assert-rejection",
      "reference": "https://jestjs.io/docs/expect"
    },
    {
      "prompt": [
        "결과가 []인데 expect(result).toBeTruthy()를 쓰면?",
        "result is []. What happens with expect(result).toBeTruthy()?"
      ],
      "choices": [
        [
          "통과하므로 비어 있음을 못 잡는다",
          "It passes and misses the empty result"
        ],
        [
          "빈 배열이 falsy라 실패한다",
          "It fails because empty arrays are falsy"
        ],
        [
          "배열 길이를 자동 검사한다",
          "It automatically checks length"
        ],
        [
          "배열 내용을 자동 검사한다",
          "It automatically checks contents"
        ]
      ],
      "explanation": [
        "JavaScript에서 빈 배열도 truthy입니다.",
        "An empty array is truthy in JavaScript."
      ],
      "concept": "assert-empty-array",
      "reference": "https://jestjs.io/docs/expect"
    },
    {
      "prompt": [
        "반환 배열에 순서와 무관하게 7이 포함되는지 검사하려면?",
        "How do you check whether a returned array contains 7, regardless of order?"
      ],
      "choices": [
        [
          "toContain(7)",
          "toContain(7)"
        ],
        [
          "toHaveLength(7)",
          "toHaveLength(7)"
        ],
        [
          "toBe(7)",
          "toBe(7)"
        ],
        [
          "toEqual([7])",
          "toEqual([7])"
        ]
      ],
      "explanation": [
        "포함 검사는 길이나 전체 배열의 동일성과 다릅니다.",
        "Membership differs from length or equality of the whole array."
      ],
      "concept": "assert-membership",
      "reference": "https://jestjs.io/docs/expect"
    },
    {
      "prompt": [
        "send가 두 번 호출됐다. toHaveBeenCalledTimes(1)은?",
        "send was called twice. What does toHaveBeenCalledTimes(1) do?"
      ],
      "choices": [
        [
          "호출 수 불일치로 실패",
          "Fails because the call count differs"
        ],
        [
          "한 번 이상이므로 통과",
          "Passes because it was called at least once"
        ],
        [
          "마지막 호출만 세어 통과",
          "Passes by counting only the last call"
        ],
        [
          "인자만 비교한다",
          "Compares only arguments"
        ]
      ],
      "explanation": [
        "정확히 한 번을 요구하므로 두 번은 실패입니다.",
        "It requires exactly one call, so two fails."
      ],
      "concept": "assert-call-count",
      "reference": "https://jestjs.io/docs/expect"
    },
    {
      "prompt": [
        "expected가 0이고 actual이 1이다. expect(actual).not.toBe(expected)는?",
        "expected is 0 and actual is 1. What happens with expect(actual).not.toBe(expected)?"
      ],
      "choices": [
        [
          "통과",
          "Passes"
        ],
        [
          "실패",
          "Fails"
        ],
        [
          "actual을 0으로 변경",
          "Changes actual to 0"
        ],
        [
          "expected를 1로 변경",
          "Changes expected to 1"
        ]
      ],
      "explanation": [
        "not은 동일성 단언을 반대로 적용합니다.",
        "not negates the equality assertion."
      ],
      "concept": "assert-negation",
      "reference": "https://jestjs.io/docs/expect"
    },
    {
      "prompt": [
        "함수가 undefined를 반환했다. if(result) 안에만 단언이 있으면?",
        "A function returns undefined. Assertions exist only inside if(result). What happens?"
      ],
      "choices": [
        [
          "해당 단언이 실행되지 않는다",
          "Those assertions do not run"
        ],
        [
          "undefined 단언이 자동 생성된다",
          "An undefined assertion is generated"
        ],
        [
          "단언이 두 번 실행된다",
          "Assertions run twice"
        ],
        [
          "Promise 거부로 바뀐다",
          "It becomes a rejected promise"
        ]
      ],
      "explanation": [
        "거짓 조건은 검증 블록을 건너뜁니다.",
        "A false condition skips the assertion block."
      ],
      "concept": "assert-conditional",
      "reference": "https://jestjs.io/docs/expect"
    }
  ]
} satisfies AuthoredLesson;
