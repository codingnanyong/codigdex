import type { QuizQuestion } from "@codigdex/game-core/domain/chapters/types";
import { question } from "../question";

const questions = [
  question(
    [
      "fetch 직후 로컬 main과 작업 파일은 무엇을 가리키는가?\n\nBefore: main=A; origin/main=A. Server main advances to B. Run git fetch origin only.",
      "After fetching, what do local main and its working files still represent?\n\nBefore: main=A; origin/main=A. Server main advances to B. Run git fetch origin only."
    ],
    [
      [
        "main=A, origin/main=B",
        "main=A, origin/main=B"
      ],
      [
        "main=B, origin/main=B",
        "main=B, origin/main=B"
      ],
      [
        "main=B, origin/main=A",
        "main=B, origin/main=A"
      ],
      [
        "main=A, origin/main=A",
        "main=A, origin/main=A"
      ]
    ],
    0,
    [
      "fetch는 추적 정보를 갱신하지만 현재 브랜치를 자동 병합하지 않습니다.",
      "Fetch updates tracking information without merging the current branch."
    ]
  ),
  question(
    [
      "분기된 이력에서 pull --ff-only를 실행하면?\n\nLocal: A--L; origin/main: A--R; clean working tree.",
      "What does pull --ff-only do with divergent histories?\n\nLocal: A--L; origin/main: A--R; clean working tree."
    ],
    [
      [
        "L을 보존하고 갱신 거부",
        "Preserve L and refuse the update"
      ],
      [
        "L을 R 위로 자동 rebase",
        "Automatically rebase L onto R"
      ],
      [
        "병합 커밋 생성",
        "Create a merge commit"
      ],
      [
        "L을 삭제하고 R로 이동",
        "Delete L and move to R"
      ]
    ],
    0,
    [
      "분기된 이력은 fast-forward만으로 통합할 수 없습니다.",
      "Divergent histories cannot be integrated with a fast-forward alone."
    ]
  ),
  question(
    [
      "명시적 lease가 X인데 서버 ref는 Y다. 예상 결과는?\n\ngit push --force-with-lease=refs/heads/feature:X origin feature; Y != X",
      "The explicit lease expects X but the server ref is Y. What is expected?\n\ngit push --force-with-lease=refs/heads/feature:X origin feature; Y != X"
    ],
    [
      [
        "갱신 거부",
        "Reject the update"
      ],
      [
        "Y 덮어쓰기",
        "Overwrite Y"
      ],
      [
        "Y를 로컬에 병합",
        "Merge Y locally"
      ],
      [
        "서버 브랜치 삭제",
        "Delete the server branch"
      ]
    ],
    0,
    [
      "기대한 원격 OID와 실제 값이 다르면 갱신을 막습니다.",
      "The lease rejects an update when the actual remote OID differs."
    ]
  ),
  question(
    [
      "암시적 force-with-lease가 동료 변경을 보호하지 못할 수 있는 이유는?\n\nA background fetch updated origin/feature to the teammate's commit; your rewritten branch excludes it.",
      "Why can implicit force-with-lease fail to protect a teammate's unseen work?\n\nA background fetch updated origin/feature to the teammate's commit; your rewritten branch excludes it."
    ],
    [
      [
        "기대값인 추적 ref도 갱신됐기 때문",
        "The tracking ref used as the expectation was updated too"
      ],
      [
        "lease는 암호화만 하기 때문",
        "A lease only encrypts traffic"
      ],
      [
        "fetch가 동료 커밋을 삭제했기 때문",
        "Fetch deleted their commit"
      ],
      [
        "rebase가 서버를 잠그기 때문",
        "Rebase locks the server"
      ]
    ],
    0,
    [
      "검토한 원격 OID를 명시하면 백그라운드 fetch에 기대값이 바뀌지 않습니다.",
      "An explicitly reviewed expected OID prevents background fetch from changing the expectation."
    ]
  ),
  question(
    [
      "충돌 표시를 고쳤지만 rebase continue가 미해결 파일을 보고한다. 다음 단계는?\n\ngit status: app.ts both modified; intended resolution reviewed.",
      "Conflict markers are gone, but rebase still reports unresolved paths. What next?\n\ngit status: app.ts both modified; intended resolution reviewed."
    ],
    [
      [
        "git add app.ts 후 rebase --continue",
        "Stage app.ts, then rebase --continue"
      ],
      [
        "즉시 force push",
        "Immediately force-push"
      ],
      [
        "중첩 merge 시작",
        "Start a nested merge"
      ],
      [
        "fetch만 실행",
        "Only fetch"
      ]
    ],
    0,
    [
      "해결 내용을 인덱스에 기록해야 다음 커밋을 진행합니다.",
      "Stage the resolved content before continuing."
    ]
  ),
  question(
    [
      "진행 중 rebase를 취소하고 시작 전으로 돌아가려면?\n\nStopped at conflict; no separate uncommitted work existed before rebase.",
      "How can an in-progress rebase restore the pre-rebase state?\n\nStopped at conflict; no separate uncommitted work existed before rebase."
    ],
    [
      [
        "git rebase --abort",
        "git rebase --abort"
      ],
      [
        "git rebase --continue",
        "git rebase --continue"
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
      "abort는 진행 중 rebase를 중단하고 원래 브랜치 상태로 복구합니다.",
      "Abort stops the rebase and restores the original branch state."
    ]
  ),
  question(
    [
      "fetch --prune 뒤 없어지는 항목은?\n\nServer deleted feature. Local refs: heads/feature and remotes/origin/feature. Standard fetch refspec.",
      "Which reference disappears after fetch --prune?\n\nServer deleted feature. Local refs: heads/feature and remotes/origin/feature. Standard fetch refspec."
    ],
    [
      [
        "origin/feature 추적 ref만",
        "Only origin/feature tracking ref"
      ],
      [
        "로컬 feature만",
        "Only local feature"
      ],
      [
        "두 브랜치 모두",
        "Both branches"
      ],
      [
        "서버 main도",
        "Server main too"
      ]
    ],
    0,
    [
      "prune은 사라진 원격 브랜치의 추적 ref를 정리하며 로컬 브랜치는 남깁니다.",
      "Prune removes stale remote-tracking refs, not local work branches."
    ]
  ),
  question(
    [
      "F를 M 위로 rebase할 때 OID가 달라지는 이유는?\n\nA--M (main); A--F (feature); clean replay of F on M.",
      "Why does rebasing F onto M change its OID?\n\nA--M (main); A--F (feature); clean replay of F on M."
    ],
    [
      [
        "커밋의 부모가 달라지기 때문",
        "The commit's parent changes"
      ],
      [
        "파일 이름만 달라지기 때문",
        "Only filenames change"
      ],
      [
        "main을 삭제하기 때문",
        "main is deleted"
      ],
      [
        "원격 이름을 바꾸기 때문",
        "The remote is renamed"
      ]
    ],
    0,
    [
      "커밋 객체는 부모도 포함하므로 재적용한 커밋은 새 ID를 가집니다.",
      "Commit identity includes its parent, so replay creates a different identity."
    ]
  ),
  question(
    [
      "non-fast-forward push 거절 후 동료 변경을 보존할 첫 단계는?\n\nRemote gained unknown commits; local work committed.",
      "After non-fast-forward rejection, what first protects a teammate's changes?\n\nRemote gained unknown commits; local work committed."
    ],
    [
      [
        "fetch 후 양쪽 이력 검토",
        "Fetch and inspect both histories"
      ],
      [
        "즉시 --force",
        "Immediately use --force"
      ],
      [
        "원격 브랜치 삭제",
        "Delete the remote branch"
      ],
      [
        "origin 이름만 변경",
        "Only rename origin"
      ]
    ],
    0,
    [
      "원격 변경을 먼저 확인하고 통합 방법을 선택합니다.",
      "Inspect remote changes before choosing integration."
    ]
  ),
  question(
    [
      "remote URL만 바꿨는데 origin/main은 옛 이력이다. 이유는?\n\nOnly git remote set-url origin NEW_URL ran; no fetch.",
      "After changing only the remote URL, why does origin/main retain old history?\n\nOnly git remote set-url origin NEW_URL ran; no fetch."
    ],
    [
      [
        "설정 변경은 새 이력을 받지 않음",
        "Changing configuration does not fetch history"
      ],
      [
        "set-url이 자동 병합",
        "set-url automatically merges"
      ],
      [
        "main은 실시간 서버 조회",
        "main queries the server live"
      ],
      [
        "URL은 표시 전용",
        "The URL is cosmetic"
      ]
    ],
    0,
    [
      "연결 설정과 실제 데이터 갱신은 별개입니다.",
      "Connection configuration and fetching data are separate operations."
    ]
  ),
  question(
    [
      "upstream 없는 feature를 origin/feature에 올리고 추적하려면?\n\nCurrent branch feature; origin permits a new branch.",
      "How can feature be pushed to and track origin/feature?\n\nCurrent branch feature; origin permits a new branch."
    ],
    [
      [
        "git push -u origin feature",
        "git push -u origin feature"
      ],
      [
        "git fetch -u feature origin",
        "git fetch -u feature origin"
      ],
      [
        "git remote -u origin feature",
        "git remote -u origin feature"
      ],
      [
        "git branch -d origin/feature",
        "git branch -d origin/feature"
      ]
    ],
    0,
    [
      "성공한 push -u는 해당 브랜치 upstream도 설정합니다.",
      "A successful push with -u establishes the branch upstream."
    ]
  ),
  question(
    [
      "pull은 항상 merge commit을 만든다는 주장이 틀린 이유는?\n\npull.rebase=true; local unique commit and updated upstream.",
      "Why is 'pull always creates a merge commit' false?\n\npull.rebase=true; local unique commit and updated upstream."
    ],
    [
      [
        "fetch 후 로컬 커밋을 재적용할 수 있음",
        "It can fetch then replay local commits"
      ],
      [
        "pull은 항상 읽기 전용",
        "Pull is always read-only"
      ],
      [
        "rebase 설정은 push만 제어",
        "The setting controls only push"
      ],
      [
        "pull은 원격 커밋 삭제",
        "Pull deletes remote commits"
      ]
    ],
    0,
    [
      "pull 통합 방식은 설정과 옵션에 따라 달라집니다.",
      "Pull integration depends on configuration and options."
    ]
  ),
  question(
    [
      "합의된 공유 이력 재작성에서 단순 force 외 필요한 것은?\n\nTeammates have branches based on old commits.",
      "What is needed beyond force for an agreed shared-history rewrite?\n\nTeammates have branches based on old commits."
    ],
    [
      [
        "기대 OID·복구 ref·동료 재동기화 절차",
        "Expected OID, recovery refs, teammate resynchronization"
      ],
      [
        "긴 커밋 메시지만",
        "Only longer commit messages"
      ],
      [
        "같은 브랜치 이름만",
        "Only the same branch name"
      ],
      [
        "동료 fetch 영구 금지",
        "Permanently ban teammate fetch"
      ]
    ],
    0,
    [
      "공유 이력의 경계와 복구 절차를 함께 관리합니다.",
      "Coordinate shared-history boundaries and recovery."
    ]
  ),
  question(
    [
      "fork origin만 fetch하면 원본 프로젝트 변경이 없는 이유는?\n\norigin points to your fork; original repository is a separate remote.",
      "Why does fetching only a fork's origin miss original-project changes?\n\norigin points to your fork; original repository is a separate remote."
    ],
    [
      [
        "원본 remote의 ref도 받아야 함",
        "The original remote's refs must also be fetched"
      ],
      [
        "fork는 항상 원본과 자동 동기화",
        "Forks always synchronize automatically"
      ],
      [
        "origin을 main으로 바꾸면 해결",
        "Rename origin to main"
      ],
      [
        "init이 원본 변경을 다운로드",
        "init downloads original changes"
      ]
    ],
    0,
    [
      "fork와 원본은 별도 원격이므로 필요한 쪽을 fetch합니다.",
      "A fork and its original are distinct remotes."
    ]
  ),
  question(
    [
      "얕은 clone에서 merge-base가 없다. 먼저 할 확인은?\n\nCI depth=1; shared ancestors are older than the fetched history.",
      "A shallow clone finds no merge base. What should be checked first?\n\nCI depth=1; shared ancestors are older than the fetched history."
    ],
    [
      [
        "필요한 이력을 deepen/unshallow",
        "Fetch deeper history or unshallow"
      ],
      [
        "공통 조상이 없다고 확정",
        "Conclude histories are unrelated"
      ],
      [
        "두 브랜치 삭제",
        "Delete both branches"
      ],
      [
        "파일 내용으로 OID 재사용",
        "Reuse OIDs from file content"
      ]
    ],
    0,
    [
      "로컬에 없는 조상이 전체 이력에도 없는 것은 아닙니다.",
      "Missing local ancestry does not prove no ancestor exists."
    ]
  ),
  question(
    [
      "ahead 2가 현재 서버 상태를 확정하지 못하는 이유는?\n\nLast fetch was yesterday.",
      "Why does 'ahead 2' not establish the current server state?\n\nLast fetch was yesterday."
    ],
    [
      [
        "마지막 추적 ref와 비교하기 때문",
        "It compares against the last fetched tracking ref"
      ],
      [
        "ahead는 줄 수이기 때문",
        "Ahead counts lines"
      ],
      [
        "서버는 불변이기 때문",
        "The server cannot change"
      ],
      [
        "커밋이 자동 업로드되기 때문",
        "Commits upload automatically"
      ]
    ],
    0,
    [
      "ahead/behind는 로컬이 알고 있는 정보 기준입니다.",
      "Ahead/behind uses locally known tracking information."
    ]
  ),
  question(
    [
      "인자 없는 pull이 다른 브랜치를 통합한다. 확인할 설정은?\n\nMultiple remotes and upstream branches exist.",
      "A bare pull integrates the wrong branch. What setting matters?\n\nMultiple remotes and upstream branches exist."
    ],
    [
      [
        "현재 브랜치 upstream",
        "Current branch upstream"
      ],
      [
        "사용자 이메일만",
        "Only user email"
      ],
      [
        ".gitignore 패턴 수",
        "Ignore-pattern count"
      ],
      [
        "태그 설명",
        "Tag description"
      ]
    ],
    0,
    [
      "인자 없는 pull은 브랜치 추적 설정에 영향을 받습니다.",
      "A bare pull depends on branch tracking configuration."
    ]
  ),
  question(
    [
      "필수 검증 변경이 담긴 충돌 커밋에 --skip을 쓰면?\n\nRebase is stopped while replaying that commit.",
      "What can --skip do to a conflicted commit containing required validation?\n\nRebase is stopped while replaying that commit."
    ],
    [
      [
        "필수 변경이 빠질 수 있음",
        "The required change can be omitted"
      ],
      [
        "변경이 반드시 두 번 적용",
        "The change always applies twice"
      ],
      [
        "서버가 자동 복원",
        "Server restores it automatically"
      ],
      [
        "충돌을 의미적으로 해결",
        "It semantically resolves the conflict"
      ]
    ],
    0,
    [
      "skip은 그 커밋 재적용을 건너뛰므로 의도를 확인해야 합니다.",
      "Skip omits replaying the commit; check the intended effect."
    ]
  ),
  question(
    [
      "배포 태그가 나중에 이동했다. 재현을 위해 함께 기록할 것은?\n\nv2 pointed to A and now points to B.",
      "A deployment tag later moves. What record preserves reproducibility?\n\nv2 pointed to A and now points to B."
    ],
    [
      [
        "배포 커밋 OID와 산출물 digest",
        "Deployed commit OID and artifact digest"
      ],
      [
        "현재 태그 이름만",
        "Only the current tag name"
      ],
      [
        "브랜치 이름 길이",
        "Branch name length"
      ],
      [
        "작성자 닉네임",
        "Author nickname"
      ]
    ],
    0,
    [
      "이동 가능한 이름 외 실제 코드와 바이트의 식별자가 필요합니다.",
      "Record actual code and byte identities in addition to movable names."
    ]
  ),
  question(
    [
      "공개 feature에 main을 반영하되 공유 커밋 ID를 보존하려면?\n\nTeammates depend on feature commits; no rewrite agreement.",
      "How can main be integrated into public feature while preserving shared commit IDs?\n\nTeammates depend on feature commits; no rewrite agreement."
    ],
    [
      [
        "main을 feature에 merge 후 검증",
        "Merge main into feature and validate"
      ],
      [
        "공유 feature rebase 후 force",
        "Rebase shared feature and force-push"
      ],
      [
        "feature 삭제 후 이름 재생성",
        "Delete feature and recreate its name"
      ],
      [
        "main을 feature로 강제 덮기",
        "Overwrite main with feature"
      ]
    ],
    0,
    [
      "병합은 합의 없는 공개 이력 재작성을 피합니다.",
      "Merging avoids an uncoordinated rewrite of published history."
    ]
  )
] satisfies readonly QuizQuestion[];

export default questions;
