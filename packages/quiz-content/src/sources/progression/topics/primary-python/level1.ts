import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "들여쓰기가 블록의 범위와 실행 흐름을 어떻게 결정하는지 실제 코드로 구분한다.",
    "Use real code to tell how indentation decides block extent and execution flow."
  ],
  "example": "for n in [1, 2]:\n    print(\"in\")\nprint(\"out\")   # in, in, out",
  "questions": [
    {
      "prompt": [
        "다음 코드의 출력은?\nfor n in [1, 2]:\n    print(\"a\")\nprint(\"b\")",
        "What does this print?\nfor n in [1, 2]:\n    print(\"a\")\nprint(\"b\")"
      ],
      "choices": [
        [
          "a, a, b",
          "a, a, b"
        ],
        [
          "a, b, a, b",
          "a, b, a, b"
        ],
        [
          "a, b",
          "a, b"
        ],
        [
          "IndentationError",
          "IndentationError"
        ]
      ],
      "explanation": [
        "들여쓴 줄만 반복 블록이에요. 내어쓴 print(\"b\")는 반복이 끝난 뒤 한 번만 실행돼요. 'a, b, a, b'는 b까지 본문으로 착각한 경우예요.",
        "Only the indented line is the loop body. The dedented print(\"b\") runs once, after the loop. 'a, b, a, b' wrongly treats b as part of the body."
      ],
      "concept": "indent-loop-body",
      "reference": "https://docs.python.org/3/reference/compound_stmts.html#the-for-statement"
    },
    {
      "prompt": [
        "a=True, b=False일 때 출력은?\nif a:\n    if b:\n        print(1)\nelse:\n    print(2)",
        "With a=True and b=False, what is printed?\nif a:\n    if b:\n        print(1)\nelse:\n    print(2)"
      ],
      "choices": [
        [
          "아무것도 출력되지 않는다",
          "Nothing is printed"
        ],
        [
          "2",
          "2"
        ],
        [
          "1",
          "1"
        ],
        [
          "IndentationError",
          "IndentationError"
        ]
      ],
      "explanation": [
        "else는 같은 열의 바깥 if a에 붙어요. a가 True이므로 else는 건너뛰고, 안쪽 if b에는 else가 없어요. '2'는 else가 가장 가까운 if에 붙는다고 착각한 답이에요.",
        "The else is aligned with the outer `if a`, so it belongs to that if. a is True, so the else is skipped, and the inner `if b` has no else. '2' assumes else pairs with the nearest if."
      ],
      "concept": "else-attachment-by-column",
      "reference": "https://docs.python.org/3/reference/compound_stmts.html#the-if-statement"
    },
    {
      "prompt": [
        "이 두 줄을 실행하면?\nx = 1\n    y = 2",
        "What happens when these two lines run?\nx = 1\n    y = 2"
      ],
      "choices": [
        [
          "IndentationError(unexpected indent)가 난다",
          "IndentationError (unexpected indent) is raised"
        ],
        [
          "y가 x의 블록으로 들어가 정상 실행된다",
          "It runs; y becomes part of x's block"
        ],
        [
          "TabError가 난다",
          "TabError is raised"
        ],
        [
          "경고만 출력되고 실행된다",
          "It runs with only a warning"
        ]
      ],
      "explanation": [
        "들여쓰기는 콜론으로 끝나는 블록 시작 줄 다음에만 깊어질 수 있어요. 단순 대입문 뒤에는 블록이 없으니 이유 없는 들여쓰기 오류예요. TabError는 탭과 공백을 섞었을 때의 오류예요.",
        "Indentation may only deepen after a block-opening line that ends in a colon. A plain assignment opens no block, so the indent is unexpected. TabError is for mixing tabs and spaces."
      ],
      "concept": "unexpected-indent",
      "reference": "https://docs.python.org/3/reference/lexical_analysis.html#indentation"
    },
    {
      "prompt": [
        "def todo(): 아래에 아직 본문이 없어요. 문법적으로 유효하게 만드는 최소 수정은?",
        "def todo(): has no body yet. What is the minimal change that makes it valid?"
      ],
      "choices": [
        [
          "def 아래 들여쓴 줄에 pass를 둔다",
          "Add an indented `pass` line under def"
        ],
        [
          "def 아래 들여쓴 줄에 # TODO 주석만 둔다",
          "Add only an indented `# TODO` comment under def"
        ],
        [
          "def와 같은 열에 pass를 둔다",
          "Put `pass` at the same column as def"
        ],
        [
          "def 아래에 빈 줄을 하나 둔다",
          "Leave one blank line under def"
        ]
      ],
      "explanation": [
        "주석과 빈 줄은 문장이 아니라서 블록이 여전히 비어 있어요. def와 같은 열의 pass는 함수 밖 문장이 돼요. 들여쓴 pass만 빈 본문을 채워요.",
        "Comments and blank lines are not statements, so the block stays empty. A `pass` at def's column is outside the function. Only an indented `pass` fills the empty body."
      ],
      "concept": "pass-empty-block",
      "reference": "https://docs.python.org/3/reference/simple_stmts.html#the-pass-statement"
    },
    {
      "prompt": [
        "오류가 나는 줄과 이유는? (앞 공백 수: 0, 4, 8, 6)\ndef f():\n    if True:\n        a = 1\n      b = 2",
        "Which line fails and why? (leading spaces: 0, 4, 8, 6)\ndef f():\n    if True:\n        a = 1\n      b = 2"
      ],
      "choices": [
        [
          "4번째 줄: 6칸은 바깥 어느 들여쓰기 수준(0, 4, 8)과도 맞지 않는다",
          "Line 4: six spaces match no enclosing level (0, 4, 8)"
        ],
        [
          "3번째 줄: 8칸은 너무 깊다",
          "Line 3: eight spaces is too deep"
        ],
        [
          "2번째 줄: if 블록에는 중괄호가 필요하다",
          "Line 2: the if block needs braces"
        ],
        [
          "1번째 줄: def 끝에 세미콜론이 필요하다",
          "Line 1: def needs a trailing semicolon"
        ]
      ],
      "explanation": [
        "Python은 들여쓰기 수준을 스택으로 기억해요. 내어쓰기는 그 스택의 값 중 하나로 돌아가야 해요. 6칸은 어느 값과도 맞지 않아 'unindent does not match' 오류가 나요. 8칸 자체는 if 아래 정상 깊이예요.",
        "Python keeps a stack of indentation levels, and a dedent must return to one of them. Six spaces matches none, so you get 'unindent does not match'. Eight spaces is a normal depth under the if."
      ],
      "concept": "dedent-level-stack",
      "reference": "https://docs.python.org/3/reference/lexical_analysis.html#indentation"
    },
    {
      "prompt": [
        "다음 코드의 결과는?\ntotal = (1 +\n              2)\nprint(total)",
        "What is the result?\ntotal = (1 +\n              2)\nprint(total)"
      ],
      "choices": [
        [
          "3이 출력된다",
          "It prints 3"
        ],
        [
          "IndentationError가 난다",
          "IndentationError is raised"
        ],
        [
          "SyntaxError가 난다",
          "SyntaxError is raised"
        ],
        [
          "1이 출력된다",
          "It prints 1"
        ]
      ],
      "explanation": [
        "괄호 안에서는 줄이 암묵적으로 이어지고, 이어진 줄의 들여쓰기는 블록 규칙에 쓰이지 않아요. 그래서 깊게 들여써도 오류가 아니에요.",
        "Inside parentheses, lines join implicitly, and the continuation's indentation is not checked by block rules. The deep indent is therefore legal."
      ],
      "concept": "implicit-line-joining",
      "reference": "https://docs.python.org/3/reference/lexical_analysis.html#implicit-line-joining"
    },
    {
      "prompt": [
        "스크립트로 실행하면 출력은?\ndef greet():\n    print(\"hi\")\nprint(\"bye\")",
        "Run as a script, what is printed?\ndef greet():\n    print(\"hi\")\nprint(\"bye\")"
      ],
      "choices": [
        [
          "bye만 출력된다",
          "Only bye"
        ],
        [
          "hi, bye",
          "hi, bye"
        ],
        [
          "hi만 출력된다",
          "Only hi"
        ],
        [
          "아무것도 출력되지 않는다",
          "Nothing"
        ]
      ],
      "explanation": [
        "들여쓴 print(\"hi\")는 함수 본문이라 greet()를 호출해야 실행돼요. 내어쓴 print(\"bye\")는 함수 정의가 끝난 뒤의 최상위 문장이에요.",
        "The indented print(\"hi\") is the function body and only runs when greet() is called. The dedented print(\"bye\") is a top-level statement after the definition ends."
      ],
      "concept": "def-body-extent",
      "reference": "https://docs.python.org/3/reference/compound_stmts.html#function-definitions"
    },
    {
      "prompt": [
        "한 블록에서 첫 줄은 탭 1개, 다음 줄은 공백 8칸으로 들여썼어요. Python 3의 결과는?",
        "In one block, the first line is indented with one tab and the next with eight spaces. What does Python 3 do?"
      ],
      "choices": [
        [
          "탭 폭에 따라 의미가 달라지므로 TabError를 낸다",
          "It raises TabError, because the meaning depends on tab width"
        ],
        [
          "탭을 공백 8칸으로 보고 정상 실행한다",
          "It runs, treating the tab as eight spaces"
        ],
        [
          "탭을 공백 4칸으로 바꾼 뒤 정상 실행한다",
          "It converts the tab to four spaces and runs"
        ],
        [
          "SyntaxWarning만 출력한다",
          "It prints only a SyntaxWarning"
        ]
      ],
      "explanation": [
        "탭 폭을 몇 칸으로 보느냐에 따라 같은 블록인지가 달라지는 섞어 쓰기는 일관성이 없다고 보고 TabError를 내요. 편집기에서 보기에 맞아 보여도 안전하지 않아요.",
        "When mixing tabs and spaces makes the block structure depend on tab width, Python 3 rejects it as inconsistent with TabError. Looking aligned in an editor does not make it safe."
      ],
      "concept": "taberror-mixed-indent",
      "reference": "https://docs.python.org/3/library/exceptions.html#TabError"
    },
    {
      "prompt": [
        "다음 코드는 어떻게 동작하나?\ni = 0\nwhile i < 3:\n    print(i)\ni += 1",
        "How does this behave?\ni = 0\nwhile i < 3:\n    print(i)\ni += 1"
      ],
      "choices": [
        [
          "i += 1이 반복 밖이라 0을 끝없이 출력한다",
          "i += 1 is outside the loop, so it prints 0 forever"
        ],
        [
          "0, 1, 2를 출력하고 끝난다",
          "It prints 0, 1, 2 and stops"
        ],
        [
          "0을 한 번 출력하고 끝난다",
          "It prints 0 once and stops"
        ],
        [
          "IndentationError가 난다",
          "IndentationError is raised"
        ]
      ],
      "explanation": [
        "내어쓴 i += 1은 while 본문이 아니라서 반복 중에 i가 바뀌지 않아요. 조건이 계속 참이라 무한 반복이에요. '0, 1, 2'는 i += 1을 본문으로 착각한 답이에요.",
        "The dedented i += 1 is not part of the while body, so i never changes inside the loop. The condition stays true forever. '0, 1, 2' wrongly reads i += 1 as part of the body."
      ],
      "concept": "while-body-extent",
      "reference": "https://docs.python.org/3/reference/compound_stmts.html#the-while-statement"
    },
    {
      "prompt": [
        "실행 결과는?\nclass Dog:\n    name = \"Rex\"\ndef bark(self):\n    return \"woof\"\nDog().bark()",
        "What is the result?\nclass Dog:\n    name = \"Rex\"\ndef bark(self):\n    return \"woof\"\nDog().bark()"
      ],
      "choices": [
        [
          "AttributeError: Dog에 bark가 없다",
          "AttributeError: Dog has no attribute bark"
        ],
        [
          "\"woof\"를 반환한다",
          "It returns \"woof\""
        ],
        [
          "IndentationError가 난다",
          "IndentationError is raised"
        ],
        [
          "NameError: self가 정의되지 않았다",
          "NameError: self is not defined"
        ]
      ],
      "explanation": [
        "bark가 열 0에 있어서 클래스 본문이 아니라 모듈 수준 함수예요. 그래서 Dog 인스턴스에는 bark 속성이 없어요. 메서드가 되려면 class 아래로 들여써야 해요.",
        "bark sits at column 0, so it is a module-level function, not part of the class body, and Dog instances have no bark attribute. To be a method it must be indented under class."
      ],
      "concept": "class-body-extent",
      "reference": "https://docs.python.org/3/tutorial/classes.html#class-definition-syntax"
    }
  ]
} satisfies AuthoredLesson;
