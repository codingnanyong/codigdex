import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "오류 메시지와 실행 결과를 근거로 함수·모듈 문제의 원인과 올바른 수정을 진단한다.",
    "Diagnose function and module problems, and the right fix, from error messages and run results."
  ],
  "example": "Traceback (most recent call last):\n  File \"app.py\", line 1, in <module>\n    import helpers\nModuleNotFoundError: No module named 'helpers'",
  "questions": [
    {
      "prompt": [
        "add(1) 후 print(add(2))가 [1, 2]를 출력했어요. 원인과 수정은?\ndef add(item, bag=[]):\n    bag.append(item)\n    return bag",
        "After add(1), print(add(2)) shows [1, 2]. Cause and fix?\ndef add(item, bag=[]):\n    bag.append(item)\n    return bag"
      ],
      "choices": [
        [
          "기본값 리스트가 def 실행 때 한 번만 만들어져 호출 간 공유된다. 기본값을 None으로 두고 함수 안에서 새 리스트를 만든다",
          "The default list is created once when def runs and is shared between calls. Default to None and create a new list inside"
        ],
        [
          "Python이 이전 호출의 반환값을 캐시해 재사용한다",
          "Python caches the previous call's return value and reuses it"
        ],
        [
          "기본값이 있는 매개변수는 전역 변수가 된다",
          "A parameter with a default becomes a global variable"
        ],
        [
          "append가 모든 호출의 리스트를 합친다",
          "append merges the lists of every call"
        ]
      ],
      "explanation": [
        "기본값 식은 함수 정의 시 한 번만 평가돼요. 그래서 같은 리스트 객체가 계속 쓰여요. 반환값 캐시나 전역 변수 때문이 아니에요.",
        "Default expressions are evaluated once, at definition time, so the same list object keeps being used. It is not return-value caching or a global variable."
      ],
      "concept": "mutable-default-diagnosis",
      "reference": "https://docs.python.org/3/tutorial/controlflow.html#default-argument-values"
    },
    {
      "prompt": [
        "inc()에서 UnboundLocalError가 났어요. 원인은?\ncount = 0\ndef inc():\n    count += 1\ninc()",
        "inc() raises UnboundLocalError. Why?\ncount = 0\ndef inc():\n    count += 1\ninc()"
      ],
      "choices": [
        [
          "함수 안에 count 대입이 있어 count 전체가 지역 변수가 되는데, 읽는 시점에는 아직 값이 없다",
          "An assignment to count inside the function makes count local throughout, and it has no value yet when read"
        ],
        [
          "count가 어디에도 정의되지 않았다",
          "count is not defined anywhere"
        ],
        [
          "정수에는 += 연산을 쓸 수 없다",
          "+= is not supported for integers"
        ],
        [
          "함수는 전역 변수를 읽을 수 없다",
          "Functions cannot read global variables"
        ]
      ],
      "explanation": [
        "count는 전역에 정의돼 있고 함수도 전역을 읽을 수 있어요. 하지만 함수 안 어디든 대입이 있으면 그 이름은 지역으로 컴파일돼요. 값을 반환하도록 바꾸거나, 꼭 필요하면 global을 선언해요.",
        "count is defined globally, and functions can read globals. But any assignment in the function body makes the name local at compile time. Return the new value instead, or declare global if truly needed."
      ],
      "concept": "unboundlocal-scope",
      "reference": "https://docs.python.org/3/faq/programming.html#why-am-i-getting-an-unboundlocalerror-when-the-variable-has-a-value"
    },
    {
      "prompt": [
        "로그: TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'\ndef total(xs):\n    s = sum(xs)\nresult = total([1, 2]) + 1\n원인은?",
        "Log: TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'\ndef total(xs):\n    s = sum(xs)\nresult = total([1, 2]) + 1\nCause?"
      ],
      "choices": [
        [
          "total에 return이 없어 None을 반환한다",
          "total has no return, so it returns None"
        ],
        [
          "sum은 리스트를 더할 수 없다",
          "sum cannot add a list"
        ],
        [
          "xs가 지역 변수라 함수 밖에서 사라진다",
          "xs is local, so it disappears outside the function"
        ],
        [
          "정수 1을 문자열로 바꿔야 한다",
          "The integer 1 must be converted to a string"
        ]
      ],
      "explanation": [
        "return 문이 없는 함수는 None을 반환해요. 그래서 None + 1이 실패해요. sum([1, 2])는 정상적으로 3을 계산하지만 그 값이 반환되지 않아요.",
        "A function without a return statement returns None, so None + 1 fails. sum([1, 2]) does compute 3, but the value is never returned."
      ],
      "concept": "implicit-none-return",
      "reference": "https://docs.python.org/3/tutorial/controlflow.html#defining-functions"
    },
    {
      "prompt": [
        "python a.py 실행 로그:\nImportError: cannot import name 'helper' from partially initialized module 'a' (most likely due to a circular import)\na.py와 b.py가 서로를 맨 위에서 import해요. 적절한 수정은?",
        "Running python a.py logs:\nImportError: cannot import name 'helper' from partially initialized module 'a' (most likely due to a circular import)\na.py and b.py import each other at the top. Best fix?"
      ],
      "choices": [
        [
          "둘이 공유하는 helper를 제3의 모듈로 옮겨 순환을 끊는다",
          "Move the shared helper into a third module to break the cycle"
        ],
        [
          "pip install a로 모듈을 다시 설치한다",
          "Reinstall the module with pip install a"
        ],
        [
          "두 파일 모두에 from a import *를 쓴다",
          "Use from a import * in both files"
        ],
        [
          "a.py의 이름을 main.py로 바꾸기만 한다",
          "Just rename a.py to main.py"
        ]
      ],
      "explanation": [
        "a가 초기화되는 도중에 b가 a에서 아직 정의되지 않은 이름을 가져오려 해서 실패해요. 공유 코드를 별도 모듈로 분리하면 순환이 사라져요. 이름 변경이나 * import로는 순환이 그대로예요.",
        "b tries to take a name from a while a is still initializing, before that name exists. Moving the shared code into its own module removes the cycle. Renaming or using * imports keeps the cycle."
      ],
      "concept": "circular-import",
      "reference": "https://docs.python.org/3/faq/programming.html#what-are-the-best-practices-for-using-import-in-a-module"
    },
    {
      "prompt": [
        "game.py 옆에 random.py를 만들었더니 random.randint(1, 6)에서 AttributeError: module 'random' has no attribute 'randint'가 났어요. 원인은?",
        "With random.py next to game.py, random.randint(1, 6) raises AttributeError: module 'random' has no attribute 'randint'. Cause?"
      ],
      "choices": [
        [
          "스크립트 디렉터리가 sys.path 앞에 있어 로컬 random.py가 표준 라이브러리를 가린다",
          "The script's directory comes first on sys.path, so the local random.py shadows the standard library"
        ],
        [
          "randint가 표준 라이브러리에서 제거됐다",
          "randint was removed from the standard library"
        ],
        [
          "random은 pip install random으로 설치해야 한다",
          "random must be installed with pip install random"
        ],
        [
          "from random import randint로만 쓸 수 있다",
          "It only works as from random import randint"
        ]
      ],
      "explanation": [
        "import는 sys.path 순서대로 찾고, 실행한 스크립트의 디렉터리가 먼저예요. 그래서 내 random.py가 import돼요. 파일 이름을 바꾸고 남은 __pycache__도 지워야 해요. from import로 바꿔도 같은 파일을 찾아요.",
        "Imports search sys.path in order, and the running script's directory comes first, so your random.py is imported. Rename the file and remove its stale __pycache__. Switching to from-import still finds the same file."
      ],
      "concept": "stdlib-shadowing",
      "reference": "https://docs.python.org/3/tutorial/modules.html#the-module-search-path"
    },
    {
      "prompt": [
        "def connect(host, *, timeout=5): 를 connect(\"db\", 10)으로 호출하면 TypeError: connect() takes 1 positional argument but 2 were given. 올바른 수정 호출은?",
        "def connect(host, *, timeout=5): called as connect(\"db\", 10) raises TypeError: connect() takes 1 positional argument but 2 were given. Correct call?"
      ],
      "choices": [
        [
          "connect(\"db\", timeout=10)",
          "connect(\"db\", timeout=10)"
        ],
        [
          "connect(\"db\", *10)",
          "connect(\"db\", *10)"
        ],
        [
          "connect(host=\"db\", 10)",
          "connect(host=\"db\", 10)"
        ],
        [
          "connect(\"db\", [10])",
          "connect(\"db\", [10])"
        ]
      ],
      "explanation": [
        "* 뒤의 매개변수는 키워드 전용이라 위치 인자로 줄 수 없어요. connect(host=\"db\", 10)은 키워드 인자 뒤에 위치 인자가 와서 SyntaxError예요. [10]도 여전히 두 번째 위치 인자예요.",
        "Parameters after * are keyword-only and cannot be passed positionally. connect(host=\"db\", 10) is a SyntaxError, because a positional argument follows a keyword argument. [10] is still a second positional argument."
      ],
      "concept": "keyword-only-params",
      "reference": "https://docs.python.org/3/tutorial/controlflow.html#keyword-only-arguments"
    },
    {
      "prompt": [
        "fs = [lambda: i for i in range(3)]\nprint([f() for f in fs])\n출력이 [2, 2, 2]였어요. 원인과 수정은?",
        "fs = [lambda: i for i in range(3)]\nprint([f() for f in fs])\nThe output is [2, 2, 2]. Cause and fix?"
      ],
      "choices": [
        [
          "람다가 호출 시점에 i를 조회해 마지막 값 2를 본다. lambda i=i: i로 현재 값을 묶는다",
          "Each lambda looks up i when called and sees the last value, 2. Bind the current value with lambda i=i: i"
        ],
        [
          "range(3)이 2만 세 번 만든다",
          "range(3) produces 2 three times"
        ],
        [
          "리스트 컴프리헨션이 람다를 하나만 만든다",
          "The comprehension creates only one lambda"
        ],
        [
          "람다는 인자 없이 값을 반환할 수 없다",
          "A lambda cannot return a value without arguments"
        ]
      ],
      "explanation": [
        "람다는 서로 다른 객체 세 개지만, 모두 같은 변수 i를 늦게 조회해요. 기본값 인자는 정의 시점에 평가되므로 각 값을 고정해요.",
        "There are three distinct lambdas, but they all look up the same variable i late. A default argument is evaluated at definition time, so it captures each value."
      ],
      "concept": "late-binding-closure",
      "reference": "https://docs.python.org/3/faq/programming.html#why-do-lambdas-defined-in-a-loop-with-different-values-all-return-the-same-result"
    },
    {
      "prompt": [
        "app.py가 import utils만 했는데 로그에 'running tests'가 찍히고 테스트가 돌아요. utils.py 맨 아래에 print(\"running tests\"); run_tests()가 있어요. 수정은?",
        "app.py only does import utils, yet the log shows 'running tests' and tests run. utils.py ends with print(\"running tests\"); run_tests(). Fix?"
      ],
      "choices": [
        [
          "그 두 줄을 if __name__ == \"__main__\": 블록 안으로 옮긴다",
          "Move those two lines into an if __name__ == \"__main__\": block"
        ],
        [
          "app.py에서 import utils를 함수 안으로 옮긴다",
          "Move import utils inside a function in app.py"
        ],
        [
          "run_tests 이름을 _run_tests로 바꾼다",
          "Rename run_tests to _run_tests"
        ],
        [
          "utils.py 맨 위에 pass를 추가한다",
          "Add pass at the top of utils.py"
        ]
      ],
      "explanation": [
        "import는 모듈의 최상위 코드를 실행해요. __name__ 가드 안의 코드는 직접 실행할 때만 돌아요. import를 함수 안으로 옮기면 실행 시점만 늦어지고, 밑줄 이름은 실행 여부와 무관해요.",
        "Importing runs the module's top-level code. Code under the __name__ guard runs only when the file is executed directly. Moving the import into a function only delays the run, and an underscore name does not change whether it runs."
      ],
      "concept": "main-guard-diagnosis",
      "reference": "https://docs.python.org/3/library/__main__.html"
    },
    {
      "prompt": [
        "실행 중인 REPL에서 config.py의 DEBUG를 False로 고치고 다시 import config 했는데 config.DEBUG는 여전히 True예요. 이유는?",
        "In a running REPL you changed DEBUG to False in config.py and ran import config again, but config.DEBUG is still True. Why?"
      ],
      "choices": [
        [
          "모듈은 sys.modules에 캐시돼 두 번째 import가 파일을 다시 실행하지 않는다",
          "Modules are cached in sys.modules, so the second import does not re-run the file"
        ],
        [
          "파일 저장이 Python에 반영되려면 재부팅이 필요하다",
          "The computer must reboot before Python sees saved files"
        ],
        [
          "DEBUG는 대문자라 상수로 고정된다",
          "DEBUG is uppercase, so it is locked as a constant"
        ],
        [
          "import는 항상 __pycache__만 읽고 .py를 무시한다",
          "import always reads __pycache__ and ignores the .py file"
        ]
      ],
      "explanation": [
        "같은 프로세스에서 이미 import한 모듈은 캐시된 객체를 재사용해요. importlib.reload(config)를 쓰거나 인터프리터를 다시 시작해요. 대문자 이름은 관례일 뿐 고정되지 않고, 바뀐 .py가 있으면 캐시 바이트코드는 다시 만들어져요.",
        "An already imported module is reused from the cache within the same process. Use importlib.reload(config) or restart the interpreter. Uppercase names are only a convention, and stale bytecode is rebuilt when the .py changes."
      ],
      "concept": "import-cache-reload",
      "reference": "https://docs.python.org/3/library/importlib.html#importlib.reload"
    },
    {
      "prompt": [
        "$ python pkg/tools.py\nImportError: attempted relative import with no known parent package\ntools.py에는 from .helpers import parse가 있어요. 올바른 실행 방법은?",
        "$ python pkg/tools.py\nImportError: attempted relative import with no known parent package\ntools.py contains from .helpers import parse. Correct way to run it?"
      ],
      "choices": [
        [
          "프로젝트 루트에서 python -m pkg.tools로 패키지 모듈로 실행한다",
          "From the project root, run it as a package module with python -m pkg.tools"
        ],
        [
          "from .helpers를 from ..helpers로 바꾼다",
          "Change from .helpers to from ..helpers"
        ],
        [
          "pkg 디렉터리를 지운다",
          "Delete the pkg directory"
        ],
        [
          "python pkg/helpers.py를 먼저 실행한다",
          "Run python pkg/helpers.py first"
        ]
      ],
      "explanation": [
        "파일 경로로 실행하면 그 파일은 패키지 없는 __main__이 돼서 상대 import의 기준이 없어요. -m으로 실행하면 pkg를 부모 패키지로 인식해요. 점을 더 붙이면 존재하지 않는 상위 패키지를 찾게 돼요.",
        "Run by file path, the file becomes __main__ with no package, so a relative import has nothing to resolve against. Running with -m makes pkg the parent package. Adding dots looks for a parent package that does not exist."
      ],
      "concept": "relative-import-run-mode",
      "reference": "https://docs.python.org/3/tutorial/modules.html#intra-package-references"
    }
  ]
} satisfies AuthoredLesson;
