import type { QuizQuestion } from "@codigdex/game-core/domain/chapters/types";
import { question } from "../question";

const questions = [
  question(
    [
      "현재 /home/kim/app에서 cd ../logs 후 경로는?\n\nDirectories exist; no symlinks.",
      "From /home/kim/app, where does cd ../logs go?\n\nDirectories exist; no symlinks."
    ],
    [
      [
        "/home/kim/logs",
        "/home/kim/logs"
      ],
      [
        "/home/logs",
        "/home/logs"
      ],
      [
        "/home/kim/app/logs",
        "/home/kim/app/logs"
      ],
      [
        "/logs",
        "/logs"
      ]
    ],
    0,
    [
      "..는 현재 디렉터리의 부모입니다.",
      ".. is the current directory's parent."
    ]
  ),
  question(
    [
      "현재 경로와 무관하게 /var/log/app.log를 읽으려면?\n\nFile exists and is readable.",
      "How can /var/log/app.log be read regardless of current directory?\n\nFile exists and is readable."
    ],
    [
      [
        "cat /var/log/app.log",
        "cat /var/log/app.log"
      ],
      [
        "cat var/log/app.log",
        "cat var/log/app.log"
      ],
      [
        "cat ../var/log/app.log",
        "cat ../var/log/app.log"
      ],
      [
        "cat ./var/log/app.log",
        "cat ./var/log/app.log"
      ]
    ],
    0,
    [
      "/로 시작하는 절대 경로는 루트 기준입니다.",
      "An absolute path beginning with / starts at root."
    ]
  ),
  question(
    [
      "공백 있는 notes final.txt 하나를 복사하려면?\n\nBash; destination backup/ exists.",
      "Which command copies the single file notes final.txt?\n\nBash; destination backup/ exists."
    ],
    [
      [
        "cp 'notes final.txt' backup/",
        "cp 'notes final.txt' backup/"
      ],
      [
        "cp notes final.txt backup/",
        "cp notes final.txt backup/"
      ],
      [
        "cp notes final.txt",
        "cp notes final.txt"
      ],
      [
        "cp notes*final* backup/extra",
        "cp notes*final* backup/extra"
      ]
    ],
    0,
    [
      "인용해야 공백이 인자 경계로 나뉘지 않습니다.",
      "Quoting prevents spaces from splitting arguments."
    ]
  ),
  question(
    [
      "data/와 그 안 파일들을 새 backup/으로 복사하려면?\n\nGNU cp; backup does not exist.",
      "How can data/ and its files be copied into a new backup/?\n\nGNU cp; backup does not exist."
    ],
    [
      [
        "cp -R data backup",
        "cp -R data backup"
      ],
      [
        "cp data backup",
        "cp data backup"
      ],
      [
        "mv data backup",
        "mv data backup"
      ],
      [
        "touch backup",
        "touch backup"
      ]
    ],
    0,
    [
      "디렉터리 복사는 재귀 옵션이 필요하며 mv는 이동입니다.",
      "Recursive copying needs -R; mv moves instead."
    ]
  ),
  question(
    [
      "이름만 old.txt에서 new.txt로 바꾸려면?\n\nSame directory; new.txt absent.",
      "How can old.txt be renamed new.txt?\n\nSame directory; new.txt absent."
    ],
    [
      [
        "mv old.txt new.txt",
        "mv old.txt new.txt"
      ],
      [
        "cp old.txt new.txt",
        "cp old.txt new.txt"
      ],
      [
        "mkdir new.txt",
        "mkdir new.txt"
      ],
      [
        "cat old.txt new.txt",
        "cat old.txt new.txt"
      ]
    ],
    0,
    [
      "mv는 같은 경로 안에서 이름을 바꿀 수 있습니다.",
      "mv can rename within a directory."
    ]
  ),
  question(
    [
      "없는 부모까지 /tmp/a/b를 만들려면?\n\n/tmp exists; a absent.",
      "How can /tmp/a/b be created including missing parents?\n\n/tmp exists; a absent."
    ],
    [
      [
        "mkdir -p /tmp/a/b",
        "mkdir -p /tmp/a/b"
      ],
      [
        "mkdir /tmp/a/b",
        "mkdir /tmp/a/b"
      ],
      [
        "touch /tmp/a/b",
        "touch /tmp/a/b"
      ],
      [
        "cd /tmp/a/b",
        "cd /tmp/a/b"
      ]
    ],
    0,
    [
      "-p는 필요한 부모 디렉터리도 만듭니다.",
      "-p creates required parent directories."
    ]
  ),
  question(
    [
      "기존 파일에 touch를 쓰면 내용은?\n\nFile contains hello; no unusual options.",
      "What happens to existing file contents after touch?\n\nFile contains hello; no unusual options."
    ],
    [
      [
        "유지되며 시각 갱신",
        "Preserved; timestamps updated"
      ],
      [
        "빈 파일로 초기화",
        "Truncated to empty"
      ],
      [
        "자동 삭제",
        "Deleted"
      ],
      [
        "파일명 변경",
        "Renamed"
      ]
    ],
    0,
    [
      "touch는 기본적으로 내용을 덮어쓰지 않습니다.",
      "Touch does not normally overwrite contents."
    ]
  ),
  question(
    [
      "숨김 .env도 현재 목록에 포함하려면?\n\nGNU ls; file exists.",
      "How can .env be included in the current listing?\n\nGNU ls; file exists."
    ],
    [
      [
        "ls -a",
        "ls -a"
      ],
      [
        "ls",
        "ls"
      ],
      [
        "pwd",
        "pwd"
      ],
      [
        "cat .",
        "cat ."
      ]
    ],
    0,
    [
      "-a는 점으로 시작하는 이름도 표시합니다.",
      "-a includes names beginning with a dot."
    ]
  ),
  question(
    [
      "텍스트 로그 마지막 20줄만 확인하려면?\n\napp.log has 10000 lines.",
      "How can only the last twenty log lines be viewed?\n\napp.log has 10000 lines."
    ],
    [
      [
        "tail -n 20 app.log",
        "tail -n 20 app.log"
      ],
      [
        "head -n 20 app.log",
        "head -n 20 app.log"
      ],
      [
        "cat -n 20 app.log",
        "cat -n 20 app.log"
      ],
      [
        "wc -l app.log",
        "wc -l app.log"
      ]
    ],
    0,
    [
      "tail은 끝부분을 읽습니다.",
      "Tail reads the end of a file."
    ]
  ),
  question(
    [
      "문자열 ERROR가 있는 줄만 읽으려면?\n\nCase-sensitive literal text.",
      "How can only lines containing ERROR be read?\n\nCase-sensitive literal text."
    ],
    [
      [
        "grep -F 'ERROR' app.log",
        "grep -F 'ERROR' app.log"
      ],
      [
        "wc -l app.log",
        "wc -l app.log"
      ],
      [
        "sort app.log",
        "sort app.log"
      ],
      [
        "head app.log",
        "head app.log"
      ]
    ],
    0,
    [
      "grep -F는 고정 문자열을 매칭합니다.",
      "grep -F matches a fixed string."
    ]
  ),
  question(
    [
      "정규식 점이 아닌 실제 a.b를 검색하려면?\n\nFile also contains axb.",
      "How can literal a.b be searched without treating the dot as regex?\n\nFile also contains axb."
    ],
    [
      [
        "grep -F 'a.b' file",
        "grep -F 'a.b' file"
      ],
      [
        "grep 'a.b' file",
        "grep 'a.b' file"
      ],
      [
        "grep -v 'a.b' file",
        "grep -v 'a.b' file"
      ],
      [
        "wc -c file",
        "wc -c file"
      ]
    ],
    0,
    [
      "-F는 점을 정규식 wildcard로 해석하지 않습니다.",
      "-F does not interpret the dot as a regex wildcard."
    ]
  ),
  question(
    [
      "현재 디렉터리 아래 .ts 파일을 찾으려면?\n\nGNU find; shell should not expand the pattern first.",
      "Which command finds .ts files below the current directory?\n\nGNU find; shell should not expand the pattern first."
    ],
    [
      [
        "find . -type f -name '*.ts'",
        "find . -type f -name '*.ts'"
      ],
      [
        "find . -type f -name *.ts",
        "find . -type f -name *.ts"
      ],
      [
        "ls '*.ts'",
        "ls '*.ts'"
      ],
      [
        "pwd '*.ts'",
        "pwd '*.ts'"
      ]
    ],
    0,
    [
      "패턴을 인용해 find가 직접 평가하게 합니다.",
      "Quote the pattern so find evaluates it."
    ]
  ),
  question(
    [
      "-draft 이름 파일을 읽을 때 옵션 오해를 막으려면?\n\nGNU cat; file in current directory.",
      "How can a file named -draft be read without option confusion?\n\nGNU cat; file in current directory."
    ],
    [
      [
        "cat -- -draft",
        "cat -- -draft"
      ],
      [
        "cat -draft",
        "cat -draft"
      ],
      [
        "cat --help -draft",
        "cat --help -draft"
      ],
      [
        "cat /draft",
        "cat /draft"
      ]
    ],
    0,
    [
      "--는 옵션 해석을 끝냅니다.",
      "-- ends option parsing."
    ]
  ),
  question(
    [
      "link가 target.txt를 가리킨다. link만 지우면 target 내용은?\n\nSymbolic link; target has its own path.",
      "link points to target.txt. What happens to target's contents when only link is removed?\n\nSymbolic link; target has its own path."
    ],
    [
      [
        "유지",
        "Preserved"
      ],
      [
        "자동 삭제",
        "Deleted automatically"
      ],
      [
        "빈 파일",
        "Emptied"
      ],
      [
        "디렉터리로 변환",
        "Converted to directory"
      ]
    ],
    0,
    [
      "심볼릭 링크 제거는 대상 자체 제거가 아닙니다.",
      "Removing a symlink does not remove its target."
    ]
  ),
  question(
    [
      "일반 cp로 복사한 뒤 원본을 수정했다. 복사본은?\n\nRegular files; no hardlinks/reflink sharing semantics relevant.",
      "The original is edited after an ordinary independent copy. What happens to the copy?\n\nRegular files; no hardlinks/reflink sharing semantics relevant."
    ],
    [
      [
        "그대로 유지",
        "Remains unchanged"
      ],
      [
        "자동 동기화",
        "Automatically synchronized"
      ],
      [
        "자동 삭제",
        "Automatically deleted"
      ],
      [
        "원본 이름으로 이동",
        "Renamed to original"
      ]
    ],
    0,
    [
      "일반 복사는 별도 파일을 만듭니다.",
      "An ordinary copy creates an independent file."
    ]
  ),
  question(
    [
      "a.txt와 b.txt 차이를 줄 단위로 보려면?\n\nBoth are text files.",
      "How can line-level differences between a.txt and b.txt be inspected?\n\nBoth are text files."
    ],
    [
      [
        "diff a.txt b.txt",
        "diff a.txt b.txt"
      ],
      [
        "mv a.txt b.txt",
        "mv a.txt b.txt"
      ],
      [
        "cat > b.txt",
        "cat > b.txt"
      ],
      [
        "touch a.txt b.txt",
        "touch a.txt b.txt"
      ]
    ],
    0,
    [
      "diff는 파일 차이를 비교합니다.",
      "Diff compares file differences."
    ]
  ),
  question(
    [
      "파일명이 아니라 파일 내용에서 'error'를 찾으려면?\n\nSearch app.log.",
      "Which command searches file contents rather than filenames for error?\n\nSearch app.log."
    ],
    [
      [
        "grep -F 'error' app.log",
        "grep -F 'error' app.log"
      ],
      [
        "find . -name '*error*'",
        "find . -name '*error*'"
      ],
      [
        "ls '*error*'",
        "ls '*error*'"
      ],
      [
        "pwd error",
        "pwd error"
      ]
    ],
    0,
    [
      "grep은 내용, find -name은 이름을 검사합니다.",
      "Grep checks contents; find -name checks names."
    ]
  ),
  question(
    [
      "현재 경로가 바뀌어도 홈으로 돌아가려면?\n\nHOME correctly set.",
      "How can the shell return to the user's home from any current directory?\n\nHOME correctly set."
    ],
    [
      [
        "cd \"$HOME\"",
        "cd \"$HOME\""
      ],
      [
        "cd .",
        "cd ."
      ],
      [
        "cd ..",
        "cd .."
      ],
      [
        "cd /",
        "cd /"
      ]
    ],
    0,
    [
      "HOME은 사용자 홈을 가리킵니다.",
      "HOME identifies the user's home directory."
    ]
  ),
  question(
    [
      "빈 디렉터리만 제거하고 안에 파일이 있으면 실패하게 하려면?\n\nPath cache is known; contents must not be recursively deleted.",
      "Which command removes a directory only when it is empty?\n\nPath cache is known; contents must not be recursively deleted."
    ],
    [
      [
        "rmdir cache",
        "rmdir cache"
      ],
      [
        "rm -rf cache",
        "rm -rf cache"
      ],
      [
        "touch cache",
        "touch cache"
      ],
      [
        "mkdir -p cache",
        "mkdir -p cache"
      ]
    ],
    0,
    [
      "rmdir는 비어 있지 않으면 제거하지 않습니다.",
      "Rmdir refuses a nonempty directory."
    ]
  ),
  question(
    [
      "대소문자 구분 파일시스템에서 Readme와 README는?\n\nBoth names exist in the same directory.",
      "How are Readme and README treated on a case-sensitive filesystem?\n\nBoth names exist in the same directory."
    ],
    [
      [
        "서로 다른 이름",
        "Distinct names"
      ],
      [
        "항상 같은 파일",
        "Always the same file"
      ],
      [
        "둘 다 숨김 파일",
        "Both hidden"
      ],
      [
        "둘 다 디렉터리",
        "Both directories"
      ]
    ],
    0,
    [
      "대소문자 구분 환경에서는 이름이 다릅니다.",
      "Case-sensitive environments distinguish these names."
    ]
  )
] satisfies readonly QuizQuestion[];

export default questions;
