import type { QuizQuestion } from "@codigdex/game-core/domain/chapters/types";
import { question } from "../question";

const questions = [
  question(
    [
      "인덱스에 v2, 작업 파일에 v3다. 일반 commit이 담는 것은?\n\nHEAD=v1; git add captured v2; file edited to v3 afterward.",
      "Index has v2 and working file has v3. What does a normal commit record?\n\nHEAD=v1; git add captured v2; file edited to v3 afterward."
    ],
    [
      [
        "v2",
        "v2"
      ],
      [
        "v3",
        "v3"
      ],
      [
        "v1",
        "v1"
      ],
      [
        "둘 모두 자동 병합",
        "Both automatically merged"
      ]
    ],
    0,
    [
      "커밋은 인덱스 스냅샷을 사용합니다.",
      "Commit uses the index snapshot."
    ]
  ),
  question(
    [
      "실수로 stage했지만 작업 파일은 보존해야 한다. 명령은?\n\nHEAD exists; ordinary tracked file app.ts.",
      "A file was staged accidentally; its working edits must remain. Which command fits?\n\nHEAD exists; ordinary tracked file app.ts."
    ],
    [
      [
        "git restore --staged app.ts",
        "git restore --staged app.ts"
      ],
      [
        "git restore app.ts",
        "git restore app.ts"
      ],
      [
        "git reset --hard",
        "git reset --hard"
      ],
      [
        "git clean -fd",
        "git clean -fd"
      ]
    ],
    0,
    [
      "--staged는 인덱스를 되돌리며 작업 파일은 보존합니다.",
      "--staged restores the index while preserving working edits."
    ]
  ),
  question(
    [
      "stage는 v2, 작업 파일은 v3다. git restore app.ts 후 파일은?\n\nNo --source or --staged options.",
      "Index is v2 and worktree v3. After git restore app.ts, what is in the worktree?\n\nNo --source or --staged options."
    ],
    [
      [
        "v2",
        "v2"
      ],
      [
        "v1",
        "v1"
      ],
      [
        "v3",
        "v3"
      ],
      [
        "빈 파일",
        "Empty file"
      ]
    ],
    0,
    [
      "기본 restore는 인덱스에서 작업 파일을 복원합니다.",
      "Default restore copies from the index into the worktree."
    ]
  ),
  question(
    [
      "삭제한 tracked 파일을 HEAD에서 작업 파일과 stage 모두 복원하려면?\n\nDeletion was staged; HEAD contains app.ts.",
      "How can a deleted tracked file be restored from HEAD into both index and worktree?\n\nDeletion was staged; HEAD contains app.ts."
    ],
    [
      [
        "git restore --source=HEAD --staged --worktree app.ts",
        "git restore --source=HEAD --staged --worktree app.ts"
      ],
      [
        "git add app.ts",
        "git add app.ts"
      ],
      [
        "git restore --staged app.ts",
        "git restore --staged app.ts"
      ],
      [
        "git clean -f",
        "git clean -f"
      ]
    ],
    0,
    [
      "복원 원본과 두 대상을 명시해야 합니다.",
      "Specify the source and both restoration destinations."
    ]
  ),
  question(
    [
      "두 브랜치가 같은 줄을 다르게 고쳤다. 충돌 해결 기준은?\n\nBoth add required behavior; neither whole-file version alone is sufficient.",
      "Two branches changed the same line differently. What guides resolution?\n\nBoth add required behavior; neither whole-file version alone is sufficient."
    ],
    [
      [
        "양쪽 의도 통합 후 동작 검증",
        "Combine intended behavior and verify it"
      ],
      [
        "항상 ours 전체 선택",
        "Always select all ours"
      ],
      [
        "항상 theirs 전체 선택",
        "Always select all theirs"
      ],
      [
        "구분선만 남겨 commit",
        "Commit with separators"
      ]
    ],
    0,
    [
      "충돌 해결은 필요한 의미를 보존해야 합니다.",
      "Resolution must preserve the required semantics."
    ]
  ),
  question(
    [
      "충돌 표시를 지웠지만 두 기능 중 하나가 없어졌다. 왜 해결 완료가 아닌가?\n\nSyntax compiles; expected behavior includes both branches' requirements.",
      "Markers are gone but one required behavior disappeared. Why is resolution incomplete?\n\nSyntax compiles; expected behavior includes both branches' requirements."
    ],
    [
      [
        "문법 정리와 의미 보존은 다름",
        "Syntax cleanup differs from preserving behavior"
      ],
      [
        "표시 삭제면 항상 정확",
        "Removing markers guarantees correctness"
      ],
      [
        "컴파일이 모든 요구 보장",
        "Compilation proves every requirement"
      ],
      [
        "merge가 서버에서 자동 보완",
        "Merge auto-repairs on server"
      ]
    ],
    0,
    [
      "요구 동작의 회귀 검사도 필요합니다.",
      "Regression checks must cover required behavior."
    ]
  ),
  question(
    [
      "merge 충돌 중 시작 전으로 돌아가려면?\n\nClean tree before merge; no other work to preserve.",
      "How can an in-progress conflicted merge return to its starting state?\n\nClean tree before merge; no other work to preserve."
    ],
    [
      [
        "git merge --abort",
        "git merge --abort"
      ],
      [
        "git rebase --continue",
        "git rebase --continue"
      ],
      [
        "git commit --amend",
        "git commit --amend"
      ],
      [
        "git push",
        "git push"
      ]
    ],
    0,
    [
      "진행 중 merge는 merge --abort로 취소합니다.",
      "Use merge --abort for an in-progress merge."
    ]
  ),
  question(
    [
      "reset --soft HEAD~1 뒤 변경이 stage에 남는 이유는?\n\nLast commit contained app.ts changes.",
      "Why do changes remain staged after reset --soft HEAD~1?\n\nLast commit contained app.ts changes."
    ],
    [
      [
        "브랜치만 이동하고 인덱스·작업 파일 유지",
        "Only branch position moves; index/worktree remain"
      ],
      [
        "파일을 모두 삭제",
        "All files are deleted"
      ],
      [
        "원격도 자동 이동",
        "Remote moves automatically"
      ],
      [
        "stash로 자동 이동",
        "Changes automatically enter stash"
      ]
    ],
    0,
    [
      "soft reset은 인덱스와 작업 트리를 바꾸지 않습니다.",
      "Soft reset leaves index and worktree unchanged."
    ]
  ),
  question(
    [
      "기본 mixed reset HEAD~1 뒤 변경은 어디 남는가?\n\nNo unrelated edits; last commit changed app.ts.",
      "Where do changes remain after default mixed reset HEAD~1?\n\nNo unrelated edits; last commit changed app.ts."
    ],
    [
      [
        "작업 파일에 unstaged",
        "Unstaged in working files"
      ],
      [
        "stage만",
        "Only staged"
      ],
      [
        "원격만",
        "Only remote"
      ],
      [
        "무조건 소멸",
        "Always lost"
      ]
    ],
    0,
    [
      "mixed는 인덱스를 대상 커밋으로 맞추고 작업 파일은 유지합니다.",
      "Mixed resets the index to the target while keeping working files."
    ]
  ),
  question(
    [
      "필요한 미커밋 변경이 있는데 reset --hard를 쓰려 한다. 선행 조건은?\n\nNo other copy exists.",
      "Required uncommitted edits exist before reset --hard. What first?\n\nNo other copy exists."
    ],
    [
      [
        "diff 확인 후 별도 보존",
        "Inspect diff and preserve separately"
      ],
      [
        "바로 실행",
        "Run immediately"
      ],
      [
        "메시지 변경",
        "Change message"
      ],
      [
        "remote 이름 변경",
        "Rename remote"
      ]
    ],
    0,
    [
      "hard는 tracked 인덱스·작업 파일을 덮을 수 있습니다.",
      "Hard reset can overwrite tracked index/worktree edits."
    ]
  ),
  question(
    [
      "stash 후 untracked 파일이 남았다. 왜인가?\n\nDefault git stash; no -u or -a.",
      "Why did an untracked file remain after stash?\n\nDefault git stash; no -u or -a."
    ],
    [
      [
        "기본 stash는 untracked를 포함하지 않음",
        "Default stash excludes untracked files"
      ],
      [
        "stash는 tracked도 미지원",
        "Stash cannot store tracked edits"
      ],
      [
        "untracked는 이미 commit",
        "Untracked means committed"
      ],
      [
        "원격이 파일 복원",
        "Remote restored the file"
      ]
    ],
    0,
    [
      "필요하면 -u로 untracked 포함을 명시합니다.",
      "Use -u when untracked files must be included."
    ]
  ),
  question(
    [
      "stash pop이 충돌했다. stash 항목이 남은 이유는?\n\nApplication did not complete cleanly.",
      "Why can the stash entry remain after a conflicting stash pop?\n\nApplication did not complete cleanly."
    ],
    [
      [
        "충돌 때문에 자동 제거되지 않음",
        "It is not automatically dropped after conflict"
      ],
      [
        "pop은 항상 복사만",
        "Pop always only copies"
      ],
      [
        "stash는 원격 브랜치",
        "Stash is a remote branch"
      ],
      [
        "충돌이면 commit 자동 생성",
        "Conflict auto-creates a commit"
      ]
    ],
    0,
    [
      "충돌 해결 후 항목 처리 여부를 확인합니다.",
      "Resolve the conflict and deliberately handle the retained entry."
    ]
  ),
  question(
    [
      "마지막 커밋을 amend하면 ID가 바뀌는 이유는?\n\nIts message or content changes.",
      "Why can amending the last commit change its ID?\n\nIts message or content changes."
    ],
    [
      [
        "커밋 객체 내용이 달라짐",
        "Commit object contents differ"
      ],
      [
        "파일 이름이 항상 동일",
        "Filenames always identical"
      ],
      [
        "amend는 push와 같음",
        "Amend equals push"
      ],
      [
        "태그를 삭제함",
        "It deletes tags"
      ]
    ],
    0,
    [
      "커밋 ID는 객체 내용에 의존합니다.",
      "Commit identity depends on object contents."
    ]
  ),
  question(
    [
      "실수 reset 뒤 예전 tip을 찾을 로컬 근거는?\n\nRecent local branch move; reflog not expired.",
      "What local record can help find the old tip after accidental reset?\n\nRecent local branch move; reflog not expired."
    ],
    [
      [
        "git reflog",
        "git reflog"
      ],
      [
        "git remote -v",
        "git remote -v"
      ],
      [
        "git ignore",
        "git ignore"
      ],
      [
        "git clean",
        "git clean"
      ]
    ],
    0,
    [
      "reflog는 최근 로컬 ref 이동을 기록합니다.",
      "Reflog records recent local reference movements."
    ]
  ),
  question(
    [
      "reflog를 영구 백업으로 보면 안 되는 이유는?\n\nAnother computer needs recovery; local reflogs may expire.",
      "Why is reflog not a permanent backup?\n\nAnother computer needs recovery; local reflogs may expire."
    ],
    [
      [
        "로컬 기록이며 만료·GC 경계가 있음",
        "It is local and subject to expiry/GC"
      ],
      [
        "항상 서버에 복제",
        "Always replicated to server"
      ],
      [
        "파일 원본만 영구 저장",
        "Stores original files forever"
      ],
      [
        "모든 untracked 자동 저장",
        "Automatically stores all untracked files"
      ]
    ],
    0,
    [
      "장기 보존은 별도 참조와 백업 정책이 필요합니다.",
      "Long-term retention needs explicit references and backup policies."
    ]
  ),
  question(
    [
      "공유 커밋 C를 되돌리는 새 커밋을 만들었다. 이후 이력은?\n\ngit revert C succeeds.",
      "A new commit reverses shared C. What happens to existing history?\n\ngit revert C succeeds."
    ],
    [
      [
        "C는 남고 역변경 추가",
        "C remains and an inverse change is added"
      ],
      [
        "C가 모든 clone에서 삭제",
        "C disappears from every clone"
      ],
      [
        "원격 초기화",
        "Remote resets"
      ],
      [
        "모든 후속 커밋 제거",
        "All descendants disappear"
      ]
    ],
    0,
    [
      "revert는 이력을 재작성하지 않고 새 변경을 추가합니다.",
      "Revert adds a change without rewriting history."
    ]
  ),
  question(
    [
      "clean -fd 전에 삭제 대상을 확인할 방법은?\n\nUntracked build output and useful notes may coexist.",
      "How can clean -fd targets be previewed?\n\nUntracked build output and useful notes may coexist."
    ],
    [
      [
        "git clean -nd",
        "git clean -nd"
      ],
      [
        "git reset --hard",
        "git reset --hard"
      ],
      [
        "git clean -fd",
        "git clean -fd"
      ],
      [
        "git add .",
        "git add ."
      ]
    ],
    0,
    [
      "-n은 삭제 대신 대상을 보여줍니다.",
      "-n previews instead of deleting."
    ]
  ),
  question(
    [
      "파일을 .gitignore에 넣었는데 변경이 계속 보인다. 원인은?\n\nThe file was tracked in earlier commits.",
      "A newly ignored file still appears modified. Why?\n\nThe file was tracked in earlier commits."
    ],
    [
      [
        "ignore는 이미 tracked 파일을 해제하지 않음",
        "Ignore does not untrack existing files"
      ],
      [
        "ignore는 push 후만 작동",
        "Ignore works only after push"
      ],
      [
        "파일 크기가 작음",
        "File is too small"
      ],
      [
        "브랜치 이름 오류",
        "Wrong branch-name length"
      ]
    ],
    0,
    [
      "기존 추적 상태와 새 미추적 파일 제외는 다릅니다.",
      "Existing tracking differs from ignoring new untracked files."
    ]
  ),
  question(
    [
      "cherry-pick 충돌을 취소해야 한다. 맞는 명령은?\n\nClean worktree existed before cherry-pick.",
      "How can an in-progress conflicted cherry-pick be cancelled?\n\nClean worktree existed before cherry-pick."
    ],
    [
      [
        "git cherry-pick --abort",
        "git cherry-pick --abort"
      ],
      [
        "git merge --continue",
        "git merge --continue"
      ],
      [
        "git rebase --skip",
        "git rebase --skip"
      ],
      [
        "git commit --amend",
        "git commit --amend"
      ]
    ],
    0,
    [
      "작업 종류에 맞는 abort를 사용합니다.",
      "Use abort for the operation actually in progress."
    ]
  ),
  question(
    [
      "index diff는 비었지만 worktree diff는 있다. commit에 변경이 없는 이유는?\n\ngit diff --cached empty; git diff shows edits; no -a.",
      "Index diff is empty but worktree diff is not. Why does normal commit contain no change?\n\ngit diff --cached empty; git diff shows edits; no -a."
    ],
    [
      [
        "변경이 아직 stage되지 않음",
        "Edits are not staged"
      ],
      [
        "원격이 지웠음",
        "Remote deleted them"
      ],
      [
        "commit은 worktree 전체 자동 저장",
        "Commit auto-saves entire worktree"
      ],
      [
        "diff가 항상 거짓",
        "Diff is always false"
      ]
    ],
    0,
    [
      "작업 파일과 다음 커밋 인덱스는 별개입니다.",
      "Worktree edits and the next-commit index are separate."
    ]
  )
] satisfies readonly QuizQuestion[];

export default questions;
