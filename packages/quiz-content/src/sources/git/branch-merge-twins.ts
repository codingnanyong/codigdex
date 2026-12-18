import type { QuizQuestion } from "@codigdex/game-core/domain/chapters/types";
import { question } from "../question";

const questions = [
  question(
    [
      "main에서 branch feature만 실행했다. 현재 브랜치는?\n\ngit branch feature",
      "From main, only branch feature was run. Which branch is current?\n\ngit branch feature"
    ],
    [
      [
        "main",
        "main"
      ],
      [
        "feature",
        "feature"
      ],
      [
        "origin",
        "origin"
      ],
      [
        "HEAD~1",
        "HEAD~1"
      ]
    ],
    0,
    [
      "branch는 이름을 만들며 이동하지 않습니다.",
      "Branch creates a name without switching."
    ]
  ),
  question(
    [
      "기존 feature로 이동할 명령은?\n\nCurrent main; clean working tree; feature already exists.",
      "Which command switches to existing feature?\n\nCurrent main; clean working tree; feature already exists."
    ],
    [
      [
        "git switch feature",
        "git switch feature"
      ],
      [
        "git switch -c feature",
        "git switch -c feature"
      ],
      [
        "git branch feature",
        "git branch feature"
      ],
      [
        "git merge feature",
        "git merge feature"
      ]
    ],
    0,
    [
      "기존 브랜치로 이동할 때 switch를 씁니다.",
      "Use switch for an existing branch."
    ]
  ),
  question(
    [
      "새 fix를 만들고 즉시 이동하려면?\n\nNo fix branch exists.",
      "How can a new fix branch be created and checked out?\n\nNo fix branch exists."
    ],
    [
      [
        "git switch -c fix",
        "git switch -c fix"
      ],
      [
        "git branch -d fix",
        "git branch -d fix"
      ],
      [
        "git merge fix",
        "git merge fix"
      ],
      [
        "git switch fix",
        "git switch fix"
      ]
    ],
    0,
    [
      "-c는 생성과 이동을 함께 수행합니다.",
      "-c creates and switches."
    ]
  ),
  question(
    [
      "다음 목록에서 현재 브랜치는?\n\n  main\n* feature\n  fix",
      "Which branch is current in this output?\n\n  main\n* feature\n  fix"
    ],
    [
      [
        "feature",
        "feature"
      ],
      [
        "main",
        "main"
      ],
      [
        "fix",
        "fix"
      ],
      [
        "origin",
        "origin"
      ]
    ],
    0,
    [
      "별표가 현재 브랜치를 표시합니다.",
      "The asterisk marks the current branch."
    ]
  ),
  question(
    [
      "main에 feature를 합쳐야 한다. 올바른 순서는?\n\nBoth branches committed; clean working tree.",
      "Which sequence integrates feature into main?\n\nBoth branches committed; clean working tree."
    ],
    [
      [
        "switch main 후 merge feature",
        "Switch main then merge feature"
      ],
      [
        "switch feature 후 merge main",
        "Switch feature then merge main"
      ],
      [
        "branch main 후 fetch feature",
        "Branch main then fetch feature"
      ],
      [
        "switch main 후 branch feature",
        "Switch main then branch feature"
      ]
    ],
    0,
    [
      "merge는 현재 브랜치를 갱신합니다.",
      "Merge updates the current branch."
    ]
  ),
  question(
    [
      "main에서 feature 병합 후 feature ref도 자동 이동하는가?\n\nmain=A--M; feature=A--F; normal merge creates C on main.",
      "Does feature's ref automatically move when merged into main?\n\nmain=A--M; feature=A--F; normal merge creates C on main."
    ],
    [
      [
        "아니며 feature는 F 유지",
        "No; feature remains at F"
      ],
      [
        "C로 함께 이동",
        "It also moves to C"
      ],
      [
        "A로 되돌아감",
        "It returns to A"
      ],
      [
        "자동 삭제",
        "It is deleted"
      ]
    ],
    0,
    [
      "병합 대상인 현재 브랜치가 갱신됩니다.",
      "The current destination branch is updated."
    ]
  ),
  question(
    [
      "main A, feature A--F에서 기본 merge가 fast-forward면 main은?\n\nNo special merge options.",
      "With main A and feature A--F, where does main move after a default fast-forward merge?\n\nNo special merge options."
    ],
    [
      [
        "F",
        "F"
      ],
      [
        "A",
        "A"
      ],
      [
        "새로운 부모 두 개 커밋",
        "A new two-parent commit"
      ],
      [
        "저장소 밖",
        "Outside the repository"
      ]
    ],
    0,
    [
      "기존 후손으로 포인터만 이동할 수 있습니다.",
      "Its pointer can move to the existing descendant."
    ]
  ),
  question(
    [
      "main A--M, feature A--F가 갈라졌다. 정상 병합으로 보통 생기는 것은?\n\nNo conflict; ordinary merge without squash.",
      "main A--M and feature A--F diverged. What normally results from merging?\n\nNo conflict; ordinary merge without squash."
    ],
    [
      [
        "양쪽을 부모로 둔 병합 커밋",
        "A merge commit with both parents"
      ],
      [
        "항상 fast-forward",
        "Always fast-forward"
      ],
      [
        "원격 삭제",
        "Remote deletion"
      ],
      [
        "F 내용 폐기",
        "Discard F's content"
      ]
    ],
    0,
    [
      "갈라진 이력은 병합 커밋으로 연결합니다.",
      "A merge commit joins divergent histories."
    ]
  ),
  question(
    [
      "동료가 로컬 fix를 찾으려 한다. 삭제 아닌 이름 변경 명령은?\n\nCurrent branch fix.",
      "Which command renames current fix to hotfix without deleting its commits?\n\nCurrent branch fix."
    ],
    [
      [
        "git branch -m hotfix",
        "git branch -m hotfix"
      ],
      [
        "git branch -d fix",
        "git branch -d fix"
      ],
      [
        "git switch -c hotfix",
        "git switch -c hotfix"
      ],
      [
        "git tag hotfix",
        "git tag hotfix"
      ]
    ],
    0,
    [
      "-m은 브랜치 이름을 바꿉니다.",
      "-m renames a branch."
    ]
  ),
  question(
    [
      "feature 삭제 전 마지막 커밋 F를 main이 포함하는지 확인해야 한다. 이유는?\n\nF is currently reachable only from feature.",
      "Why check that main contains F before deleting feature?\n\nF is currently reachable only from feature."
    ],
    [
      [
        "미병합 작업의 참조를 잃지 않으려고",
        "To avoid losing the reference to unmerged work"
      ],
      [
        "삭제하면 main 파일도 항상 삭제",
        "Deletion always deletes main files"
      ],
      [
        "브랜치가 디렉터리 복사라서",
        "Branches are directory copies"
      ],
      [
        "삭제가 push와 같아서",
        "Deletion is the same as push"
      ]
    ],
    0,
    [
      "브랜치 이름은 작업 이력을 찾는 참조입니다.",
      "A branch name is a reference for locating work history."
    ]
  ),
  question(
    [
      "현재 main에서 git branch feature를 만들었다. feature의 시작 커밋은?\n\nHEAD -> main -> C",
      "A feature branch is created from current main. Which commit does it start at?\n\nHEAD -> main -> C"
    ],
    [
      [
        "C",
        "C"
      ],
      [
        "저장소 최초 커밋",
        "The first commit"
      ],
      [
        "항상 origin/main",
        "Always origin/main"
      ],
      [
        "빈 커밋",
        "An empty commit"
      ]
    ],
    0,
    [
      "별도 시작점을 주지 않으면 현재 HEAD에서 시작합니다.",
      "Without another start point, it starts at current HEAD."
    ]
  ),
  question(
    [
      "main을 움직이지 않고 과거 C를 확인한 뒤 수정 보존용 review 브랜치를 만들려면?\n\nCommit C exists; review does not.",
      "How can work based on old C be preserved on review without moving main?\n\nCommit C exists; review does not."
    ],
    [
      [
        "git switch -c review C",
        "git switch -c review C"
      ],
      [
        "git branch -f main C",
        "git branch -f main C"
      ],
      [
        "git reset --hard C",
        "git reset --hard C"
      ],
      [
        "git merge C",
        "git merge C"
      ]
    ],
    0,
    [
      "새 브랜치를 C에서 시작하면 main을 유지합니다.",
      "Starting a new branch at C leaves main intact."
    ]
  ),
  question(
    [
      "정상 브랜치 상태에서 HEAD -> feature, feature -> F다. 새 커밋 G 후 무엇이 움직이는가?\n\nNo detached HEAD.",
      "With HEAD -> feature -> F, what moves after commit G?\n\nNo detached HEAD."
    ],
    [
      [
        "feature가 G를 가리킴",
        "feature points to G"
      ],
      [
        "main도 G로 이동",
        "main also moves to G"
      ],
      [
        "모든 태그 이동",
        "All tags move"
      ],
      [
        "origin 자동 갱신",
        "origin updates automatically"
      ]
    ],
    0,
    [
      "현재 브랜치가 새 커밋을 가리킵니다.",
      "The current branch advances to the new commit."
    ]
  ),
  question(
    [
      "파일 변경이 커밋되지 않아 switch가 덮어쓰기 경고를 냈다. 우선 대응은?\n\nThe local edits are needed.",
      "Switch warns it would overwrite uncommitted changes. What should happen first?\n\nThe local edits are needed."
    ],
    [
      [
        "변경 확인 후 commit 또는 stash로 보존",
        "Inspect and preserve edits by commit or stash"
      ],
      [
        "즉시 강제 덮기",
        "Immediately force overwrite"
      ],
      [
        "경고 무시",
        "Ignore warning"
      ],
      [
        "저장소 새 init",
        "Reinitialize repository"
      ]
    ],
    0,
    [
      "이동 전에 필요한 작업을 보존합니다.",
      "Preserve required work before switching."
    ]
  ),
  question(
    [
      "main이 이미 feature F의 후손이다. feature를 main에 다시 merge하면?\n\nmain=A--F--M; feature=F",
      "main already descends from feature F. What does merging feature again normally do?\n\nmain=A--F--M; feature=F"
    ],
    [
      [
        "Already up to date, 새 커밋 없음",
        "Already up to date; no new commit"
      ],
      [
        "F가 반드시 두 번 적용",
        "F always applies twice"
      ],
      [
        "M 삭제",
        "M is deleted"
      ],
      [
        "feature 자동 삭제",
        "feature auto-deletes"
      ]
    ],
    0,
    [
      "현재 이력에 이미 포함된 조상은 다시 적용하지 않습니다.",
      "An included ancestor does not need applying again."
    ]
  ),
  question(
    [
      "각자 서로 다른 파일만 변경했는데 merge가 성공했다. 여전히 필요한 것은?\n\nOne file changed an API; another calls it.",
      "Changes to separate files merge cleanly. What remains necessary?\n\nOne file changed an API; another calls it."
    ],
    [
      [
        "결합 동작 테스트",
        "Test the combined behavior"
      ],
      [
        "충돌 없으니 동작 보장",
        "No conflict guarantees behavior"
      ],
      [
        "원격 삭제",
        "Delete remote"
      ],
      [
        "태그 이름만 확인",
        "Only check tag name"
      ]
    ],
    0,
    [
      "텍스트 병합 성공이 의미적 호환성 보장은 아닙니다.",
      "A clean text merge does not prove semantic compatibility."
    ]
  ),
  question(
    [
      "브랜치 이름 fix가 있어 switch -c fix가 실패했다. 기존 작업을 보려면?\n\nNo need for a new branch.",
      "switch -c fix fails because fix exists. How can its existing work be viewed?\n\nNo need for a new branch."
    ],
    [
      [
        "git switch fix",
        "git switch fix"
      ],
      [
        "git branch -D fix",
        "git branch -D fix"
      ],
      [
        "git init fix",
        "git init fix"
      ],
      [
        "git merge -c fix",
        "git merge -c fix"
      ]
    ],
    0,
    [
      "기존 브랜치 이동은 생성 옵션 없이 수행합니다.",
      "Switch to an existing branch without creation."
    ]
  ),
  question(
    [
      "feature에서 main을 merge했다. 이 명령만으로 main의 포인터가 움직였는가?\n\nCurrent branch feature throughout.",
      "main was merged while on feature. Did this alone advance main?\n\nCurrent branch feature throughout."
    ],
    [
      [
        "아니며 feature만 대상",
        "No; feature is the destination"
      ],
      [
        "main만 이동",
        "Only main moves"
      ],
      [
        "모든 브랜치 이동",
        "All branches move"
      ],
      [
        "원격만 이동",
        "Only remote moves"
      ]
    ],
    0,
    [
      "merge 대상은 명령을 실행한 현재 브랜치입니다.",
      "The current branch is the merge destination."
    ]
  ),
  question(
    [
      "같은 커밋을 가리키는 브랜치 두 개 중 하나만 삭제하면?\n\nmain=C; temporary=C; currently on main.",
      "What happens when one of two branches pointing to C is deleted?\n\nmain=C; temporary=C; currently on main."
    ],
    [
      [
        "main으로 C를 계속 찾을 수 있음",
        "C remains reachable from main"
      ],
      [
        "C 즉시 소멸",
        "C immediately disappears"
      ],
      [
        "main도 삭제",
        "main is deleted too"
      ],
      [
        "서버도 초기화",
        "Server is reset"
      ]
    ],
    0,
    [
      "다른 참조가 같은 커밋을 계속 보존합니다.",
      "Another reference still retains the commit."
    ]
  ),
  question(
    [
      "분기와 병합 관계를 확인할 로그는?\n\nNeed parent graph and all local branch tips.",
      "Which log helps inspect branching and merging relationships?\n\nNeed parent graph and all local branch tips."
    ],
    [
      [
        "git log --graph --oneline --all",
        "git log --graph --oneline --all"
      ],
      [
        "git status --short",
        "git status --short"
      ],
      [
        "git remote -v",
        "git remote -v"
      ],
      [
        "git diff --stat",
        "git diff --stat"
      ]
    ],
    0,
    [
      "graph와 all로 커밋 연결 및 여러 ref를 볼 수 있습니다.",
      "Graph and all show commit relationships across refs."
    ]
  )
] satisfies readonly QuizQuestion[];

export default questions;
