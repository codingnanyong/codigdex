import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "try/except/else/finally의 실행 순서, 예외 계층, 재시도 한계 같은 경계 상황을 실행 결과로 검증한다.",
    "Verify exception-handling edge cases, such as try/except/else/finally order, the exception hierarchy and retry limits, from actual results."
  ],
  "example": "except ValueError as e:\n    log.warning(\"bad input: %s\", e)\n    raise   # original type and traceback kept",
  "questions": [
    {
      "prompt": [
        "print(f())의 출력 순서는?\ndef f():\n    try:\n        return \"try\"\n    finally:\n        print(\"cleanup\")",
        "In what order does print(f()) output?\ndef f():\n    try:\n        return \"try\"\n    finally:\n        print(\"cleanup\")"
      ],
      "choices": [
        [
          "cleanup 다음 try",
          "cleanup, then try"
        ],
        [
          "try 다음 cleanup",
          "try, then cleanup"
        ],
        [
          "try만 출력된다",
          "Only try"
        ],
        [
          "cleanup만 출력된다",
          "Only cleanup"
        ]
      ],
      "explanation": [
        "return이 실행돼도 함수가 실제로 끝나기 전에 finally가 먼저 실행돼요. 그다음 반환값이 호출자에게 전달돼 print돼요. return이 finally를 건너뛰지 않아요.",
        "Even after return executes, finally runs before the function actually exits. Then the return value reaches the caller and is printed. return does not skip finally."
      ],
      "concept": "finally-before-return",
      "reference": "https://docs.python.org/3/reference/compound_stmts.html#the-try-statement"
    },
    {
      "prompt": [
        "출력은?\ntry:\n    n = int(\"42\")\nexcept ValueError:\n    print(\"bad\")\nelse:\n    print(\"ok\", n)\nfinally:\n    print(\"done\")",
        "What is printed?\ntry:\n    n = int(\"42\")\nexcept ValueError:\n    print(\"bad\")\nelse:\n    print(\"ok\", n)\nfinally:\n    print(\"done\")"
      ],
      "choices": [
        [
          "ok 42, done",
          "ok 42, done"
        ],
        [
          "done만",
          "Only done"
        ],
        [
          "bad, done",
          "bad, done"
        ],
        [
          "ok 42만",
          "Only ok 42"
        ]
      ],
      "explanation": [
        "예외가 없으면 except는 건너뛰고 else가 실행된 다음 finally가 실행돼요. finally는 항상 실행되므로 'ok 42만'은 틀려요.",
        "With no exception, except is skipped, else runs, and then finally runs. finally always runs, so 'only ok 42' is wrong."
      ],
      "concept": "try-else-finally-order",
      "reference": "https://docs.python.org/3/tutorial/errors.html#handling-exceptions"
    },
    {
      "prompt": [
        "int(\"x\")의 출력은?\ntry:\n    int(\"x\")\nexcept Exception:\n    print(\"general\")\nexcept ValueError:\n    print(\"value\")",
        "For int(\"x\"), what is printed?\ntry:\n    int(\"x\")\nexcept Exception:\n    print(\"general\")\nexcept ValueError:\n    print(\"value\")"
      ],
      "choices": [
        [
          "general",
          "general"
        ],
        [
          "value",
          "value"
        ],
        [
          "general, value",
          "general, value"
        ],
        [
          "처리되지 않은 ValueError",
          "An unhandled ValueError"
        ]
      ],
      "explanation": [
        "except 절은 위에서부터 검사하고, 처음 일치하는 하나만 실행돼요. ValueError는 Exception의 하위 클래스라 첫 절에서 잡혀요. 그래서 아래 ValueError 절은 영영 실행되지 않아요. 구체적인 예외를 먼저 써야 해요.",
        "except clauses are checked top to bottom, and only the first match runs. ValueError subclasses Exception, so the first clause catches it and the ValueError clause below is unreachable. Put the more specific exception first."
      ],
      "concept": "handler-order-hierarchy",
      "reference": "https://docs.python.org/3/library/exceptions.html#exception-hierarchy"
    },
    {
      "prompt": [
        "트레이스백 중간에 'The above exception was the direct cause of the following exception:'이 보여요. ConfigError를 일으킨 코드는?",
        "A traceback shows 'The above exception was the direct cause of the following exception:'. Which code raised the ConfigError?"
      ],
      "choices": [
        [
          "except KeyError as err: raise ConfigError(...) from err",
          "except KeyError as err: raise ConfigError(...) from err"
        ],
        [
          "except KeyError: raise ConfigError(...)",
          "except KeyError: raise ConfigError(...)"
        ],
        [
          "except KeyError: raise ConfigError(...) from None",
          "except KeyError: raise ConfigError(...) from None"
        ],
        [
          "except KeyError: pass 후 함수 밖에서 raise ConfigError(...)",
          "except KeyError: pass, then raise ConfigError(...) outside the handler"
        ]
      ],
      "explanation": [
        "from err는 __cause__를 설정해 'direct cause' 문구를 만들어요. from 없이 except 안에서 던지면 'During handling of the above exception...'이 나와요. from None은 앞 예외 표시를 숨기고, 핸들러 밖에서 던지면 연결이 없어요.",
        "from err sets __cause__, which produces the 'direct cause' wording. Raising inside except without from shows 'During handling of the above exception...'. from None hides the earlier exception, and raising outside the handler links nothing."
      ],
      "concept": "exception-chaining-cause",
      "reference": "https://docs.python.org/3/library/exceptions.html#exception-context"
    },
    {
      "prompt": [
        "작업 루프 전체를 try: ... except Exception: log() 로 감쌌어요. 실행 중 Ctrl+C를 누르면?",
        "A work loop is wrapped in try: ... except Exception: log(). What happens on Ctrl+C during the run?"
      ],
      "choices": [
        [
          "KeyboardInterrupt는 Exception의 하위가 아니라 잡히지 않고 전파된다",
          "KeyboardInterrupt is not an Exception subclass, so it is not caught and propagates"
        ],
        [
          "except Exception에 잡혀 로그만 남고 루프가 계속된다",
          "It is caught by except Exception, logged, and the loop continues"
        ],
        [
          "RuntimeError로 변환돼 잡힌다",
          "It is converted to RuntimeError and caught"
        ],
        [
          "Python이 Ctrl+C를 조용히 무시한다",
          "Python silently ignores Ctrl+C"
        ]
      ],
      "explanation": [
        "KeyboardInterrupt와 SystemExit은 BaseException을 직접 상속해요. 그래서 except Exception으로는 잡히지 않아요. 이 덕분에 Exception을 넓게 잡아도 사용자가 프로그램을 멈출 수 있어요.",
        "KeyboardInterrupt and SystemExit inherit directly from BaseException, so except Exception does not catch them. That is why a broad except Exception still lets the user stop the program."
      ],
      "concept": "baseexception-vs-exception",
      "reference": "https://docs.python.org/3/library/exceptions.html#KeyboardInterrupt"
    },
    {
      "prompt": [
        "parse(None)의 결과는?\ndef parse(v):\n    try:\n        return int(v)\n    except ValueError:\n        return 0",
        "What does parse(None) do?\ndef parse(v):\n    try:\n        return int(v)\n    except ValueError:\n        return 0"
      ],
      "choices": [
        [
          "int(None)이 TypeError를 내고, 잡히지 않아 호출자로 전파된다",
          "int(None) raises TypeError, which is not caught and propagates to the caller"
        ],
        [
          "0을 반환한다",
          "It returns 0"
        ],
        [
          "None을 반환한다",
          "It returns None"
        ],
        [
          "ValueError가 전파된다",
          "ValueError propagates"
        ]
      ],
      "explanation": [
        "int()에 None처럼 타입이 맞지 않는 값을 주면 ValueError가 아니라 TypeError예요. except ValueError만 있으므로 그대로 전파돼요. 잘못된 형식의 문자열(\"x\")만 ValueError예요.",
        "Passing a wrong type such as None to int() raises TypeError, not ValueError. With only except ValueError, it propagates. Only a badly formatted string like \"x\" gives ValueError."
      ],
      "concept": "typeerror-vs-valueerror-boundary",
      "reference": "https://docs.python.org/3/library/functions.html#int"
    },
    {
      "prompt": [
        "마지막 줄의 출력은?\ntry:\n    with open(\"log.txt\", \"w\") as f:\n        raise RuntimeError(\"boom\")\nexcept RuntimeError:\n    pass\nprint(f.closed)",
        "What does the last line print?\ntry:\n    with open(\"log.txt\", \"w\") as f:\n        raise RuntimeError(\"boom\")\nexcept RuntimeError:\n    pass\nprint(f.closed)"
      ],
      "choices": [
        [
          "True",
          "True"
        ],
        [
          "False",
          "False"
        ],
        [
          "NameError: f가 없다",
          "NameError: f is not defined"
        ],
        [
          "ValueError: 닫힌 파일",
          "ValueError: closed file"
        ]
      ],
      "explanation": [
        "with 블록은 예외로 빠져나가도 __exit__을 호출해 파일을 닫아요. 이름 f는 with 밖에서도 남아 있어 closed를 읽을 수 있어요. closed 속성 읽기는 닫힌 파일에서도 오류가 아니에요.",
        "A with block calls __exit__ and closes the file even when an exception leaves it. The name f still exists after the with, so closed is readable. Reading the closed attribute is not an error on a closed file."
      ],
      "concept": "with-closes-on-exception",
      "reference": "https://docs.python.org/3/reference/compound_stmts.html#the-with-statement"
    },
    {
      "prompt": [
        "fetch()가 처음 두 번은 TimeoutError, 세 번째에 성공해요. 출력과 결과는?\nfor attempt in range(3):\n    try:\n        fetch(); break\n    except TimeoutError:\n        print(\"retry\", attempt)\nelse:\n    raise RuntimeError(\"gave up\")",
        "fetch() times out twice, then succeeds on the third call. Output and outcome?\nfor attempt in range(3):\n    try:\n        fetch(); break\n    except TimeoutError:\n        print(\"retry\", attempt)\nelse:\n    raise RuntimeError(\"gave up\")"
      ],
      "choices": [
        [
          "retry 0, retry 1이 출력되고 RuntimeError는 없다",
          "retry 0 and retry 1 are printed, and there is no RuntimeError"
        ],
        [
          "retry 0, retry 1, retry 2 후 RuntimeError",
          "retry 0, retry 1, retry 2, then RuntimeError"
        ],
        [
          "retry 0, retry 1 후 RuntimeError",
          "retry 0 and retry 1, then RuntimeError"
        ],
        [
          "retry 1, retry 2가 출력되고 RuntimeError는 없다",
          "retry 1 and retry 2 are printed, and there is no RuntimeError"
        ]
      ],
      "explanation": [
        "세 번째 시도(attempt 2)에서 성공해 break하므로 for의 else는 실행되지 않아요. 루프의 else는 break 없이 끝났을 때만 실행돼요. attempt는 0부터 시작해요.",
        "The third try (attempt 2) succeeds and breaks, so the for-else does not run. A loop's else runs only when the loop ends without break. attempt starts at 0."
      ],
      "concept": "retry-for-else-boundary",
      "reference": "https://docs.python.org/3/reference/compound_stmts.html#the-for-statement"
    },
    {
      "prompt": [
        "마지막 줄의 결과는?\ntry:\n    int(\"x\")\nexcept ValueError as e:\n    pass\nprint(e)",
        "What does the last line do?\ntry:\n    int(\"x\")\nexcept ValueError as e:\n    pass\nprint(e)"
      ],
      "choices": [
        [
          "NameError: except 절이 끝나면 e가 삭제된다",
          "NameError: e is deleted when the except clause ends"
        ],
        [
          "ValueError 메시지를 출력한다",
          "It prints the ValueError message"
        ],
        [
          "None을 출력한다",
          "It prints None"
        ],
        [
          "ValueError를 다시 일으킨다",
          "It re-raises the ValueError"
        ]
      ],
      "explanation": [
        "as로 바인딩한 이름은 except 절이 끝날 때 자동으로 삭제돼요. 트레이스백과의 참조 순환을 막기 위해서예요. 나중에 쓰려면 절 안에서 다른 변수에 담아야 해요.",
        "A name bound with as is deleted automatically when the except clause ends, to avoid a reference cycle with the traceback. To keep it, assign it to another variable inside the clause."
      ],
      "concept": "except-as-name-cleared",
      "reference": "https://docs.python.org/3/reference/compound_stmts.html#except-clause"
    },
    {
      "prompt": [
        "호출자가 except KeyError에 의존해요. 로그를 남긴 뒤 ??? 자리에 넣어야 할 줄은?\ntry:\n    user = users[uid]\nexcept KeyError:\n    log.error(\"missing %s\", uid)\n    ???",
        "The caller relies on except KeyError. After logging, what goes in ????\ntry:\n    user = users[uid]\nexcept KeyError:\n    log.error(\"missing %s\", uid)\n    ???"
      ],
      "choices": [
        [
          "raise",
          "raise"
        ],
        [
          "raise Exception(\"missing user\")",
          "raise Exception(\"missing user\")"
        ],
        [
          "return None",
          "return None"
        ],
        [
          "pass",
          "pass"
        ]
      ],
      "explanation": [
        "except 안의 단독 raise는 지금 처리 중인 예외를 원래 타입과 트레이스백 그대로 다시 던져요. Exception으로 바꾸면 호출자의 except KeyError가 못 잡아요. return None과 pass는 오류를 삼켜요.",
        "A bare raise inside except re-raises the current exception with its original type and traceback. Wrapping it in Exception means the caller's except KeyError no longer matches. return None and pass swallow the error."
      ],
      "concept": "bare-reraise-preserves-type",
      "reference": "https://docs.python.org/3/tutorial/errors.html#raising-exceptions"
    }
  ]
} satisfies AuthoredLesson;
