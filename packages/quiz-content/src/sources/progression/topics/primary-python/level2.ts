import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 예제로 list·tuple·dict·set 연산의 실제 결과를 예측한다.",
    "Predict the actual results of list, tuple, dict and set operations on small examples."
  ],
  "example": "t = (1, [2])\nt[1].append(3)\nprint(t)   # (1, [2, 3])",
  "questions": [
    {
      "prompt": [
        "출력은?\na = [1, 2]\nb = a\nb.append(3)\nprint(a)",
        "What is printed?\na = [1, 2]\nb = a\nb.append(3)\nprint(a)"
      ],
      "choices": [
        [
          "[1, 2, 3]",
          "[1, 2, 3]"
        ],
        [
          "[1, 2]",
          "[1, 2]"
        ],
        [
          "[3]",
          "[3]"
        ],
        [
          "[[1, 2], 3]",
          "[[1, 2], 3]"
        ]
      ],
      "explanation": [
        "b = a는 복사가 아니라 같은 리스트 객체에 이름을 하나 더 붙여요. b로 바꾸면 a에서도 보여요. 독립 복사가 필요하면 a.copy()나 list(a)를 써요.",
        "b = a does not copy; it binds a second name to the same list object, so a change through b shows through a. Use a.copy() or list(a) for an independent copy."
      ],
      "concept": "list-aliasing",
      "reference": "https://docs.python.org/3/faq/programming.html#why-did-changing-list-y-also-change-list-x"
    },
    {
      "prompt": [
        "nums = [10, 20, 30, 40]일 때 nums[1:3]의 값은?",
        "With nums = [10, 20, 30, 40], what is nums[1:3]?"
      ],
      "choices": [
        [
          "[20, 30]",
          "[20, 30]"
        ],
        [
          "[20, 30, 40]",
          "[20, 30, 40]"
        ],
        [
          "[10, 20, 30]",
          "[10, 20, 30]"
        ],
        [
          "[10, 20]",
          "[10, 20]"
        ]
      ],
      "explanation": [
        "슬라이스는 시작 인덱스를 포함하고 끝 인덱스는 제외해요. 그래서 인덱스 1과 2만 들어가요. [20, 30, 40]은 끝 인덱스까지 포함했다고 착각한 답이에요.",
        "A slice includes the start index and excludes the stop index, so only indexes 1 and 2 are taken. [20, 30, 40] wrongly includes the stop index."
      ],
      "concept": "slice-half-open",
      "reference": "https://docs.python.org/3/library/stdtypes.html#common-sequence-operations"
    },
    {
      "prompt": [
        "방문 로그 [\"a\", \"b\", \"a\", \"c\", \"b\"]에서 len(set(log))의 값은?",
        "For the visit log [\"a\", \"b\", \"a\", \"c\", \"b\"], what is len(set(log))?"
      ],
      "choices": [
        [
          "3",
          "3"
        ],
        [
          "5",
          "5"
        ],
        [
          "2",
          "2"
        ],
        [
          "TypeError",
          "TypeError"
        ]
      ],
      "explanation": [
        "set은 중복을 하나로 합쳐서 a, b, c만 남아요. 5는 원래 리스트 길이예요. 문자열은 해시 가능하므로 TypeError가 나지 않아요.",
        "A set collapses duplicates, leaving a, b and c. 5 is the original list length. Strings are hashable, so there is no TypeError."
      ],
      "concept": "set-dedup-count",
      "reference": "https://docs.python.org/3/library/stdtypes.html#set-types-set-frozenset"
    },
    {
      "prompt": [
        "출력은?\nd = {\"x\": 1}\nd[\"x\"] = 2\nd[\"y\"] = 3\nprint(d)",
        "What is printed?\nd = {\"x\": 1}\nd[\"x\"] = 2\nd[\"y\"] = 3\nprint(d)"
      ],
      "choices": [
        [
          "{'x': 2, 'y': 3}",
          "{'x': 2, 'y': 3}"
        ],
        [
          "{'x': 1, 'x': 2, 'y': 3}",
          "{'x': 1, 'x': 2, 'y': 3}"
        ],
        [
          "{'y': 3, 'x': 2}",
          "{'y': 3, 'x': 2}"
        ],
        [
          "KeyError: 'y'",
          "KeyError: 'y'"
        ]
      ],
      "explanation": [
        "이미 있는 키에 대입하면 값만 바뀌고 키는 처음 위치를 유지해요. dict는 삽입 순서를 보존하므로 x가 앞에 와요. 새 키 대입은 KeyError가 아니라 추가예요.",
        "Assigning to an existing key replaces the value and keeps the key's original position. Dicts preserve insertion order, so x comes first. Assigning a new key adds it; it does not raise KeyError."
      ],
      "concept": "dict-overwrite-order",
      "reference": "https://docs.python.org/3/library/stdtypes.html#mapping-types-dict"
    },
    {
      "prompt": [
        "실행 후 counts는?\ncounts = {}\nfor w in [\"a\", \"b\", \"a\"]:\n    counts[w] = counts.get(w, 0) + 1",
        "After this runs, what is counts?\ncounts = {}\nfor w in [\"a\", \"b\", \"a\"]:\n    counts[w] = counts.get(w, 0) + 1"
      ],
      "choices": [
        [
          "{'a': 2, 'b': 1}",
          "{'a': 2, 'b': 1}"
        ],
        [
          "첫 단어에서 KeyError",
          "KeyError on the first word"
        ],
        [
          "{'a': 1, 'b': 1}",
          "{'a': 1, 'b': 1}"
        ],
        [
          "{'a': 3, 'b': 3}",
          "{'a': 3, 'b': 3}"
        ]
      ],
      "explanation": [
        "get(w, 0)은 키가 없으면 0을 돌려주므로 KeyError가 나지 않아요. 같은 키에 다시 대입하면 누적된 값으로 바뀌어요. {'a': 1, 'b': 1}은 덮어쓰기를 누적이 아니라 초기화로 본 답이에요.",
        "get(w, 0) returns 0 for a missing key, so there is no KeyError. Reassigning the same key stores the accumulated value. {'a': 1, 'b': 1} treats the reassignment as a reset instead of an accumulation."
      ],
      "concept": "dict-get-counting",
      "reference": "https://docs.python.org/3/library/stdtypes.html#dict.get"
    },
    {
      "prompt": [
        "[n * n for n in range(5) if n % 2 == 0]의 값은?",
        "What is [n * n for n in range(5) if n % 2 == 0]?"
      ],
      "choices": [
        [
          "[0, 4, 16]",
          "[0, 4, 16]"
        ],
        [
          "[4, 16]",
          "[4, 16]"
        ],
        [
          "[0, 1, 4, 9, 16]",
          "[0, 1, 4, 9, 16]"
        ],
        [
          "[1, 9]",
          "[1, 9]"
        ]
      ],
      "explanation": [
        "range(5)는 0~4이고 짝수 0, 2, 4만 남아 제곱돼요. 0도 짝수라 빠지지 않아요. [0, 1, 4, 9, 16]은 if 필터를 무시한 답이에요.",
        "range(5) is 0–4, and only the even values 0, 2 and 4 are kept and squared. 0 is even, so it stays. [0, 1, 4, 9, 16] ignores the if filter."
      ],
      "concept": "comprehension-filter",
      "reference": "https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions"
    },
    {
      "prompt": [
        "t = (1, 2) 다음에 t[0] = 9를 실행하면?",
        "After t = (1, 2), what does t[0] = 9 do?"
      ],
      "choices": [
        [
          "TypeError: 튜플은 항목 대입을 지원하지 않는다",
          "TypeError: tuples do not support item assignment"
        ],
        [
          "t가 (9, 2)로 바뀐다",
          "t becomes (9, 2)"
        ],
        [
          "새 튜플 (9, 2)가 만들어져 t에 대입된다",
          "A new tuple (9, 2) is created and bound to t"
        ],
        [
          "IndexError",
          "IndexError"
        ]
      ],
      "explanation": [
        "튜플은 변경 불가라서 항목 대입이 TypeError예요. 새 튜플이 필요하면 t = (9,) + t[1:]처럼 직접 만들어야 해요. 인덱스 0은 범위 안이라 IndexError가 아니에요.",
        "Tuples are immutable, so item assignment raises TypeError. To get a new tuple you must build it, for example t = (9,) + t[1:]. Index 0 is in range, so it is not IndexError."
      ],
      "concept": "tuple-immutability",
      "reference": "https://docs.python.org/3/tutorial/datastructures.html#tuples-and-sequences"
    },
    {
      "prompt": [
        "출력은?\nnums = [3, 1, 2]\nr = nums.sort()\nprint(r, nums)",
        "What is printed?\nnums = [3, 1, 2]\nr = nums.sort()\nprint(r, nums)"
      ],
      "choices": [
        [
          "None [1, 2, 3]",
          "None [1, 2, 3]"
        ],
        [
          "[1, 2, 3] [3, 1, 2]",
          "[1, 2, 3] [3, 1, 2]"
        ],
        [
          "[1, 2, 3] [1, 2, 3]",
          "[1, 2, 3] [1, 2, 3]"
        ],
        [
          "None [3, 1, 2]",
          "None [3, 1, 2]"
        ]
      ],
      "explanation": [
        "list.sort()는 리스트를 제자리에서 정렬하고 None을 반환해요. 새 정렬 리스트가 필요하면 sorted(nums)를 써요. '[1, 2, 3] [3, 1, 2]'는 sort를 sorted와 혼동한 답이에요.",
        "list.sort() sorts in place and returns None. Use sorted(nums) to get a new sorted list. '[1, 2, 3] [3, 1, 2]' confuses sort with sorted."
      ],
      "concept": "sort-in-place-none",
      "reference": "https://docs.python.org/3/library/stdtypes.html#list.sort"
    },
    {
      "prompt": [
        "지난주 사용자 a = {\"kim\", \"lee\", \"park\"}, 이번주 b = {\"lee\", \"choi\"}. 이번주에 돌아오지 않은 사용자를 구하는 a - b의 결과는?",
        "Last week a = {\"kim\", \"lee\", \"park\"}, this week b = {\"lee\", \"choi\"}. What does a - b give for users who did not return?"
      ],
      "choices": [
        [
          "kim과 park를 담은 set",
          "A set containing kim and park"
        ],
        [
          "choi만 담은 set",
          "A set containing only choi"
        ],
        [
          "lee만 담은 set",
          "A set containing only lee"
        ],
        [
          "kim, park, choi를 담은 set",
          "A set containing kim, park and choi"
        ]
      ],
      "explanation": [
        "차집합 a - b는 a에만 있는 원소예요. lee만은 교집합(a & b), choi만은 b - a, 세 개는 대칭차(a ^ b)의 결과예요. set은 순서가 없으므로 순서는 보장되지 않아요.",
        "The difference a - b keeps elements only in a. Only lee is the intersection (a & b), only choi is b - a, and all three is the symmetric difference (a ^ b). Sets are unordered, so element order is not guaranteed."
      ],
      "concept": "set-difference",
      "reference": "https://docs.python.org/3/library/stdtypes.html#frozenset.difference"
    },
    {
      "prompt": [
        "dict(zip([\"a\", \"b\"], [1, 2, 3]))의 결과는?",
        "What is dict(zip([\"a\", \"b\"], [1, 2, 3]))?"
      ],
      "choices": [
        [
          "{'a': 1, 'b': 2}",
          "{'a': 1, 'b': 2}"
        ],
        [
          "길이가 달라 ValueError",
          "ValueError because the lengths differ"
        ],
        [
          "{'a': 1, 'b': 2, None: 3}",
          "{'a': 1, 'b': 2, None: 3}"
        ],
        [
          "{'a': [1, 2, 3], 'b': [1, 2, 3]}",
          "{'a': [1, 2, 3], 'b': [1, 2, 3]}"
        ]
      ],
      "explanation": [
        "zip은 기본적으로 가장 짧은 입력에서 멈추므로 3은 조용히 버려져요. 오류가 나지 않는 점이 데이터 누락 버그의 원인이 될 수 있어요. 빈칸을 None으로 채우는 것은 itertools.zip_longest예요.",
        "By default zip stops at the shortest input, so 3 is silently dropped. Because no error is raised, this can hide data-loss bugs. Filling gaps with None is what itertools.zip_longest does."
      ],
      "concept": "zip-shortest",
      "reference": "https://docs.python.org/3/library/functions.html#zip"
    }
  ]
} satisfies AuthoredLesson;
