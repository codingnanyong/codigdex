import type { QuizQuestion } from "@codigdex/game-core/domain/chapters/types";
import { question } from "../question";

const questions = [
  question(
    [
      "두 리다이렉션에서 stderr 목적지는 각각 어디인가?\n\nBash; initially terminal.\nA: cmd >out 2>&1\nB: cmd 2>&1 >out",
      "Where does stderr go in these two redirections?\n\nBash; initially terminal.\nA: cmd >out 2>&1\nB: cmd 2>&1 >out"
    ],
    [
      [
        "A 파일, B 터미널",
        "A file, B terminal"
      ],
      [
        "둘 다 파일",
        "Both file"
      ],
      [
        "둘 다 터미널",
        "Both terminal"
      ],
      [
        "A 터미널, B 파일",
        "A terminal, B file"
      ]
    ],
    0,
    [
      "왼쪽부터 적용하며 2>&1은 그 순간 stdout을 복제합니다.",
      "Redirections apply left to right; 2>&1 duplicates stdout at that point."
    ]
  ),
  question(
    [
      "첫 명령 7, 마지막 명령 0이면 파이프라인 종료 값은?\n\nBash; pipefail off; producer | consumer; no negation.",
      "First command exits 7, last exits 0. What is the pipeline status?\n\nBash; pipefail off; producer | consumer; no negation."
    ],
    [
      [
        "0",
        "0"
      ],
      [
        "7",
        "7"
      ],
      [
        "1",
        "1"
      ],
      [
        "127",
        "127"
      ]
    ],
    0,
    [
      "기본 파이프라인 상태는 마지막 명령의 상태입니다.",
      "A default pipeline returns the last command's status."
    ]
  ),
  question(
    [
      "pipefail에서 세 단계 종료 값이 3,5,0이다. 최종 상태는?\n\nBash: set -o pipefail; a | b | c",
      "With pipefail, three stages exit 3,5,0. What is the final status?\n\nBash: set -o pipefail; a | b | c"
    ],
    [
      [
        "5",
        "5"
      ],
      [
        "0",
        "0"
      ],
      [
        "3",
        "3"
      ],
      [
        "8",
        "8"
      ]
    ],
    0,
    [
      "가장 오른쪽의 0 아닌 상태인 5입니다.",
      "It is the rightmost nonzero status: 5."
    ]
  ),
  question(
    [
      "yes | head -n 1에서 producer의 SIGPIPE는 무엇을 뜻할 수 있는가?\n\nThe consumer intentionally exits after one line; no readers remain.",
      "What can producer SIGPIPE mean in yes | head -n 1?\n\nThe consumer intentionally exits after one line; no readers remain."
    ],
    [
      [
        "의도된 조기 종료 결과",
        "Result of intended early consumer exit"
      ],
      [
        "반드시 OOM",
        "Necessarily OOM"
      ],
      [
        "반드시 디스크 부족",
        "Necessarily full disk"
      ],
      [
        "커널 종료",
        "Kernel shutdown"
      ]
    ],
    0,
    [
      "닫힌 파이프에 쓰면 SIGPIPE가 발생할 수 있습니다.",
      "Writing after readers close can produce SIGPIPE."
    ]
  ),
  question(
    [
      "stderr도 filter의 입력에 포함할 Bash 표현은?\n\ncmd produces both streams; filter reads stdin.",
      "Which Bash form includes stderr in filter input?\n\ncmd produces both streams; filter reads stdin."
    ],
    [
      [
        "cmd 2>&1 | filter",
        "cmd 2>&1 | filter"
      ],
      [
        "cmd | filter 2>err",
        "cmd | filter 2>err"
      ],
      [
        "cmd >out | filter",
        "cmd >out | filter"
      ],
      [
        "cmd 2>err | filter",
        "cmd 2>err | filter"
      ]
    ],
    0,
    [
      "파이프 왼쪽에서 stderr를 stdout으로 합칩니다.",
      "Combine stderr with stdout on the pipe's left side."
    ]
  ),
  question(
    [
      "여러 작업 중 특정 백그라운드 작업을 기다리려면?\n\nworker &\npid=$!\nOther jobs may also run.",
      "How should one particular background task be awaited?\n\nworker &\npid=$!\nOther jobs may also run."
    ],
    [
      [
        "wait \"$pid\"",
        "wait \"$pid\""
      ],
      [
        "sleep 1",
        "sleep 1"
      ],
      [
        "jobs | wc -l",
        "jobs | wc -l"
      ],
      [
        "echo \"$?\"",
        "echo \"$?\""
      ]
    ],
    0,
    [
      "$!의 PID를 wait하면 해당 완료 상태를 얻습니다.",
      "Wait for the PID captured in $! to obtain its completion status."
    ]
  ),
  question(
    [
      "nohup만으로 재부팅 후 복구되지 않는 이유는?\n\nPower loss; no service supervisor configured.",
      "Why does nohup alone not recover after reboot?\n\nPower loss; no service supervisor configured."
    ],
    [
      [
        "hangup 처리와 재시작 감독은 다름",
        "Hangup handling differs from restart supervision"
      ],
      [
        "nohup은 전원 손실을 막음",
        "nohup prevents power loss"
      ],
      [
        "프로세스는 RAM에 영구 유지",
        "Processes persist in RAM forever"
      ],
      [
        "nohup은 부트로더 생성",
        "nohup creates a bootloader"
      ]
    ],
    0,
    [
      "SIGHUP 처리만으로 부팅 실행이나 장애 재시작은 생기지 않습니다.",
      "Handling SIGHUP does not provide startup or crash recovery."
    ]
  ),
  question(
    [
      "TERM 정리 중 바로 KILL하면 어떤 위험이 있는가?\n\nTERM handler is flushing buffered work.",
      "What risk comes from KILL during TERM cleanup?\n\nTERM handler is flushing buffered work."
    ],
    [
      [
        "handler를 거치지 않아 flush 중단 가능",
        "It bypasses handlers and can interrupt flushing"
      ],
      [
        "TERM handler 두 번 실행",
        "Runs TERM handler twice"
      ],
      [
        "정리 완료까지 자동 대기",
        "Automatically waits for cleanup"
      ],
      [
        "두 신호는 동일",
        "Signals are identical"
      ]
    ],
    0,
    [
      "SIGKILL은 포착해 정리할 수 없습니다.",
      "SIGKILL cannot be caught for cleanup."
    ]
  ),
  question(
    [
      "줄바꿈·공백 파일 이름을 정확히 전달할 방법은?\n\nGNU find/xargs; inspect accepts filename arguments.",
      "Which pipeline handles filenames containing spaces and newlines?\n\nGNU find/xargs; inspect accepts filename arguments."
    ],
    [
      [
        "find . -type f -print0 | xargs -0 inspect",
        "find . -type f -print0 | xargs -0 inspect"
      ],
      [
        "ls | xargs inspect",
        "ls | xargs inspect"
      ],
      [
        "find . -type f | xargs inspect",
        "find . -type f | xargs inspect"
      ],
      [
        "echo * | xargs inspect",
        "echo * | xargs inspect"
      ]
    ],
    0,
    [
      "NUL 구분으로 파일 경계를 유지합니다.",
      "NUL delimiters preserve filename boundaries."
    ]
  ),
  question(
    [
      "uniq 뒤에도 a가 두 번 남는 이유는?\n\nInput lines: a, b, a; no sorting.",
      "Why can uniq leave two occurrences of a?\n\nInput lines: a, b, a; no sorting."
    ],
    [
      [
        "인접 중복만 제거",
        "Only adjacent duplicates collapse"
      ],
      [
        "내용 검사 안 함",
        "It does not inspect content"
      ],
      [
        "마지막 줄만 출력",
        "Only prints last line"
      ],
      [
        "세 줄씩 묶음",
        "Groups every three lines"
      ]
    ],
    0,
    [
      "전역 중복 제거는 정렬 또는 집합 처리가 필요합니다.",
      "Global deduplication needs sorting or set processing."
    ]
  ),
  question(
    [
      "이 명령에서 recover는 어느 실패에 실행되는가?\n\nbuild && deploy || recover; either build or deploy can fail.",
      "Which failures can run recover in this chain?\n\nbuild && deploy || recover; either build or deploy can fail."
    ],
    [
      [
        "build 또는 deploy 실패",
        "Either build or deploy failure"
      ],
      [
        "build 실패만",
        "Only build failure"
      ],
      [
        "deploy 성공만",
        "Only deploy success"
      ],
      [
        "항상 실행",
        "Always"
      ]
    ],
    0,
    [
      "OR 분기는 앞 AND 목록 전체의 실패를 봅니다.",
      "The OR branch sees failure of the preceding AND-list."
    ]
  ),
  question(
    [
      "파이프 안 count 증가가 부모 셸에 남지 않는 이유는?\n\nBash, lastpipe off: count=0; printf 'x\\n' | while read -r x; do count=$((count+1)); done",
      "Why does count increment inside this pipe not persist in the parent?\n\nBash, lastpipe off: count=0; printf 'x\\n' | while read -r x; do count=$((count+1)); done"
    ],
    [
      [
        "루프가 서브셸에서 실행",
        "The loop runs in a subshell"
      ],
      [
        "read는 항상 실패",
        "read always fails"
      ],
      [
        "printf는 입력 삭제",
        "printf deletes input"
      ],
      [
        "Bash는 숫자 미지원",
        "Bash does not support numbers"
      ]
    ],
    0,
    [
      "서브셸 변수 변경은 부모에 전파되지 않습니다.",
      "Subshell variable changes do not propagate to the parent."
    ]
  ),
  question(
    [
      "이 순서 뒤 $? 값은?\n\ntask exits 4; echo done exits 0; inspect $? immediately afterward.",
      "What is $? after this sequence?\n\ntask exits 4; echo done exits 0; inspect $? immediately afterward."
    ],
    [
      [
        "0",
        "0"
      ],
      [
        "4",
        "4"
      ],
      [
        "1",
        "1"
      ],
      [
        "127",
        "127"
      ]
    ],
    0,
    [
      "$?는 가장 최근 명령 상태이므로 필요한 값은 즉시 저장합니다.",
      "$? is the most recent status; capture the needed value immediately."
    ]
  ),
  question(
    [
      "stderr만 버리고 stdout은 filter에 보내려면?\n\ncmd produces both streams.",
      "How can stderr be discarded while stdout reaches filter?\n\ncmd produces both streams."
    ],
    [
      [
        "cmd 2>/dev/null | filter",
        "cmd 2>/dev/null | filter"
      ],
      [
        "cmd >/dev/null | filter",
        "cmd >/dev/null | filter"
      ],
      [
        "cmd 2>&1 | filter",
        "cmd 2>&1 | filter"
      ],
      [
        "cmd | filter >/dev/null",
        "cmd | filter >/dev/null"
      ]
    ],
    0,
    [
      "2번 스트림만 버리면 stdout 파이프는 유지됩니다.",
      "Discarding descriptor 2 preserves the stdout pipe."
    ]
  ),
  question(
    [
      "ps aux | grep node에서 grep도 보이는 이유는?\n\nProcess command lines are included.",
      "Why can grep itself appear in ps aux | grep node?\n\nProcess command lines are included."
    ],
    [
      [
        "grep 명령줄에도 node가 있음",
        "The grep command line contains node"
      ],
      [
        "ps가 node 생성",
        "ps creates node"
      ],
      [
        "grep이 PID 복제",
        "grep clones PIDs"
      ],
      [
        "셸 결과 캐시",
        "Shell result caching"
      ]
    ],
    0,
    [
      "문자열 매칭은 실제 대상만 식별하는 것과 다릅니다.",
      "Text matching does not identify only intended processes."
    ]
  ),
  question(
    [
      "tee의 로그 쓰기는 실패했지만 마지막 consumer는 성공했다. 로그도 필수라면?\n\nproducer | tee locked.log | consumer; Bash pipefail off.",
      "tee fails to write the log but the final consumer succeeds. If logging is required, what must change?\n\nproducer | tee locked.log | consumer; Bash pipefail off."
    ],
    [
      [
        "필수 단계 상태에 로그 실패 반영",
        "Include log-write failure in required stage checks"
      ],
      [
        "마지막 0만 성공 기준",
        "Use only the last zero status"
      ],
      [
        "로그 이름만 출력",
        "Only print log filename"
      ],
      [
        "오류 문구 숨김",
        "Hide error text"
      ]
    ],
    0,
    [
      "마지막 성공은 중간 파일 저장의 성공을 보장하지 않습니다.",
      "Last-stage success does not prove an intermediate file write."
    ]
  ),
  question(
    [
      "한 시간 전 PID로 종료하려 한다. 새 프로세스를 잘못 죽이지 않으려면?\n\nPID reuse is possible.",
      "How can terminating an hour-old PID avoid killing an unrelated new process?\n\nPID reuse is possible."
    ],
    [
      [
        "현재 시작 시각·소유자·명령 확인",
        "Check current start time, owner, and command"
      ],
      [
        "번호만 보고 kill",
        "Kill by the number alone"
      ],
      [
        "같은 사용자 전체 종료",
        "Kill all processes of that user"
      ],
      [
        "오래된 알림 이름만 확인",
        "Only check the old alert name"
      ]
    ],
    0,
    [
      "PID 번호는 시간에 걸친 동일성을 보장하지 않습니다.",
      "A PID does not guarantee identity across time."
    ]
  ),
  question(
    [
      "run >log가 실행 전 권한 오류다. 실패한 단계는?\n\nShell cannot open the destination log.",
      "run >log fails on permission before execution. Which stage failed?\n\nShell cannot open the destination log."
    ],
    [
      [
        "셸 리다이렉션 준비",
        "Shell redirection setup"
      ],
      [
        "run의 정상 완료",
        "Successful completion of run"
      ],
      [
        "커널 부팅",
        "Kernel boot"
      ],
      [
        "파이프 용량 검사",
        "Pipe capacity check"
      ]
    ],
    0,
    [
      "셸은 명령 실행 전에 리다이렉션을 준비합니다.",
      "The shell prepares redirections before running the command."
    ]
  ),
  question(
    [
      "리터럴 $HOME을 출력하려면?\n\nNo variable expansion wanted.",
      "Which Bash form prints literal $HOME?\n\nNo variable expansion wanted."
    ],
    [
      [
        "printf '%s\\n' '$HOME'",
        "printf '%s\\n' '$HOME'"
      ],
      [
        "printf '%s\\n' \"$HOME\"",
        "printf '%s\\n' \"$HOME\""
      ],
      [
        "echo $HOME",
        "echo $HOME"
      ],
      [
        "printf \"$HOME\"",
        "printf \"$HOME\""
      ]
    ],
    0,
    [
      "작은따옴표는 변수 확장을 막습니다.",
      "Single quotes prevent variable expansion."
    ]
  ),
  question(
    [
      "& 직후 제어가 돌아왔지만 worker는 나중에 6으로 종료했다. 성공 판정에 필요한 것은?\n\nBackground launch and completion are different events.",
      "Control returned after &, but worker later exited 6. What establishes completion success?\n\nBackground launch and completion are different events."
    ],
    [
      [
        "해당 작업 wait 상태와 출력 검증",
        "Its wait status and output checks"
      ],
      [
        "프롬프트 복귀만",
        "Only prompt return"
      ],
      [
        "셸 생존만",
        "Only shell liveness"
      ],
      [
        "PID 양수만",
        "Only positive PID"
      ]
    ],
    0,
    [
      "시작 성공은 완료 성공이 아닙니다.",
      "Successful launch is not successful completion."
    ]
  )
] satisfies readonly QuizQuestion[];

export default questions;
