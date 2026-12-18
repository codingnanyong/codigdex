import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "공유 모듈을 승격하면서 환경별 상태·신원·자격 증명 경계가 실제로 유지되는지 진단한다",
    "Diagnose whether shared modules are promoted safely while state, identity and credentials stay separated per environment"
  ],
  "example": "module \"net\" { source = \"git::https://example.com/infra.git//net?ref=v3.2.0\" }\nbackend prod: key = \"prod/net.tfstate\"  role = prod-deployer\nplan(prod): 0 to add, 1 to change, 1 to destroy",
  "questions": [
    {
      "prompt": [
        "staging과 prod가 모두 모듈 source `git::…//net?ref=main`을 쓴다. 병합 뒤 prod가 staging에서 시험되지 않은 코드로 apply됐다. 안전한 승격 경로를 되살리는 변경은?",
        "Staging and prod both use module source `git::…//net?ref=main`. After a merge, prod applied code staging never tested. Which change restores a safe promotion path?"
      ],
      "choices": [
        [
          "ref에 변경되지 않는 태그나 커밋을 고정하고 같은 ref를 staging에서 prod로 승격한다",
          "Pin an immutable tag or commit in ref and promote that same ref from staging to prod"
        ],
        [
          "모듈 폴더를 환경마다 복사해 수정이 각 환경에 머물게 한다",
          "Copy the module folder into each environment so edits stay local"
        ],
        [
          "ref=main은 유지하고 운영 apply를 업무 시간에만 실행한다",
          "Keep ref=main but run prod applies only during business hours"
        ],
        [
          "운영 apply 전마다 `tofu init -upgrade`로 최신 모듈을 받는다",
          "Run `tofu init -upgrade` before every prod apply to fetch the newest module"
        ]
      ],
      "explanation": [
        "브랜치 ref는 계속 움직여 환경마다 다른 코드가 해석될 수 있습니다. 모듈 복사는 다시 drift를 만들고, -upgrade는 더 새 코드를 받아 재현성과 반대로 갑니다.",
        "A branch ref moves, so environments can resolve different code. Copying modules reintroduces drift, and -upgrade fetches newer code, the opposite of reproducibility."
      ],
      "concept": "module-version-pinning",
      "reference": "https://opentofu.org/docs/language/modules/sources/"
    },
    {
      "prompt": [
        "팀이 CLI workspace dev와 prod를 하나의 backend와 둘 다 쓸 수 있는 CI 역할 하나로 운영한다. 보안팀이 환경이 격리됐는지 묻는다. 올바른 평가는?",
        "A team uses CLI workspaces dev and prod with one backend and one CI role that can write both. Security asks whether environments are isolated. Best assessment?"
      ],
      "choices": [
        [
          "불충분하다. workspace는 backend 설정과 자격 증명을 공유하므로 환경별 backend와 역할을 분리한다",
          "Not sufficient: workspaces share backend configuration and credentials, so use separate backends and roles per environment"
        ],
        [
          "충분하다. workspace마다 상태 스냅샷이 따로 있으므로 접근도 격리된다",
          "Sufficient: each workspace has its own state snapshot, so access is isolated too"
        ],
        [
          "apply 전 스크립트가 workspace 이름을 검사하면 충분하다",
          "Sufficient if a pre-apply script validates the workspace name"
        ],
        [
          "불충분하지만 잠금 테이블을 하나 더 두면 해결된다",
          "Not sufficient, but adding a second lock table fixes it"
        ]
      ],
      "explanation": [
        "workspace는 상태 인스턴스만 나눕니다. 문서는 별도 자격 증명과 접근 통제가 필요한 배포에는 적합하지 않다고 설명합니다. 이름 검사나 잠금은 누가 prod에 쓸 수 있는지를 제한하지 못합니다.",
        "Workspaces separate state instances only. The docs note they don't suit deployments needing separate credentials and access control. Name checks or locks don't limit who can write prod."
      ],
      "concept": "workspace-credential-isolation",
      "reference": "https://opentofu.org/docs/language/state/workspaces/"
    },
    {
      "prompt": [
        "로그: 14:02에 CI apply와 노트북 apply가 prod에서 동시에 실행됐고, state serial이 건너뛰며 리소스 하나가 상태에서 사라졌다. 재발을 막는 조치는?",
        "Log: at 14:02 a CI apply and a laptop apply ran on prod together; the state serial jumped and a resource vanished from state. What prevents recurrence?"
      ],
      "choices": [
        [
          "상태 잠금을 지원하는 backend를 쓰고 prod apply는 파이프라인 역할만 허용한다",
          "Use a backend with state locking and allow prod applies only from the pipeline role"
        ],
        [
          "상태 파일을 Git에 커밋해 리뷰에서 충돌을 드러낸다",
          "Commit the state file to Git so conflicts surface in review"
        ],
        [
          "두 머신 모두 -parallelism=1로 apply한다",
          "Run apply with -parallelism=1 on both machines"
        ],
        [
          "apply 전마다 `force-unlock`으로 오래된 잠금을 지운다",
          "Run `force-unlock` before each apply to clear stale locks"
        ]
      ],
      "explanation": [
        "-parallelism은 한 실행 안의 동시 작업만 줄이며 프로세스 간 경쟁은 막지 못합니다. Git 상태는 비밀을 노출하고 직렬화도 못 하며, force-unlock은 잠금을 무력화합니다.",
        "-parallelism limits operations within one run, not between processes. State in Git leaks secrets and doesn't serialize writes, and force-unlock defeats the lock."
      ],
      "concept": "state-locking",
      "reference": "https://opentofu.org/docs/language/state/locking/"
    },
    {
      "prompt": [
        "prod plan: 입력 `db_identifier`가 staging과 달라 `# aws_db_instance.main must be replaced`가 나왔다. staging apply는 문제가 없었다. 다음 조치는?",
        "Prod plan: `# aws_db_instance.main must be replaced` because input `db_identifier` differs from staging. Staging applied cleanly. What should happen?"
      ],
      "choices": [
        [
          "승격을 멈추고 입력을 고치거나 데이터 이전을 계획하며, 상태 저장 리소스에 prevent_destroy를 둔다",
          "Block promotion, fix the input or plan a data migration, and protect stateful resources with prevent_destroy"
        ],
        [
          "같은 모듈 버전이 staging을 통과했으므로 apply한다",
          "Apply, since the same module version passed staging"
        ],
        [
          "-refresh=false로 apply해 교체를 건너뛴다",
          "Apply with -refresh=false so the replacement is skipped"
        ],
        [
          "다른 리소스만 -target으로 적용하고 DB 교체는 밤에 한다",
          "Apply other resources with -target and replace the DB at night"
        ]
      ],
      "explanation": [
        "교체는 삭제 후 생성이라 데이터 손실로 이어집니다. staging 성공은 prod 입력값을 검증하지 않았고, -refresh=false로도 설정 차이는 사라지지 않습니다.",
        "Replacement means destroy then create, which loses data. Staging success didn't test the prod input, and -refresh=false doesn't remove a configuration difference."
      ],
      "concept": "stateful-replacement-guard",
      "reference": "https://opentofu.org/docs/language/meta-arguments/lifecycle/"
    },
    {
      "prompt": [
        "모듈이 `db_password`를 sensitive로 표시했다. 그런데 prod 상태 버킷을 읽을 수 있는 개발자가 여전히 값을 볼 수 있다. 수정 방향은?",
        "A module marks `db_password` as sensitive, yet developers with read access to the prod state bucket can still see it. Which statement guides the fix?"
      ],
      "choices": [
        [
          "sensitive는 CLI 출력만 가리고 상태에는 남는다. 환경별 상태 접근을 제한하고 암호화한다",
          "sensitive hides values in CLI output but not in state; restrict and encrypt state access per environment"
        ],
        [
          "sensitive는 상태에서 값을 지운다. 버킷이 예전 스냅샷을 보여 주는 것이다",
          "sensitive removes the value from state; the bucket shows an old snapshot"
        ],
        [
          "비밀번호를 output으로 옮기면 상태에서도 가려진다",
          "Moving the password into an output masks it in state as well"
        ],
        [
          "비밀로 감지되지 않도록 변수 이름을 바꾼다",
          "Rename the variable so it isn't detected as a secret"
        ]
      ],
      "explanation": [
        "상태 파일에는 sensitive 값도 평문으로 저장될 수 있습니다. 따라서 상태 자체를 민감 정보로 다뤄 접근과 암호화를 통제해야 합니다.",
        "State can store sensitive values in plain text, so the state itself must be treated as sensitive, with controlled access and encryption."
      ],
      "concept": "sensitive-state-handling",
      "reference": "https://opentofu.org/docs/language/state/sensitive-data/"
    },
    {
      "prompt": [
        "prod plan에 어떤 커밋도 만들지 않은 보안 그룹 규칙 삭제가 보인다. 콘솔 감사 로그에는 수동 편집이 있다. 올바른 대응은?",
        "Prod plan shows a security-group rule removal no commit introduced; the console audit log shows a manual edit. What is the sound response?"
      ],
      "choices": [
        [
          "편집의 담당자를 찾아 코드로 반영하거나 apply로 되돌리고, prod 수동 쓰기 권한을 없앤다",
          "Find the edit's owner, codify it or let apply revert it, and remove manual write access to prod"
        ],
        [
          "apply -refresh-only로 상태를 맞추고 티켓을 닫는다",
          "Run apply -refresh-only so state matches, then close the ticket"
        ],
        [
          "보안 그룹을 `state rm`으로 빼서 plan을 깨끗하게 만든다",
          "Run `state rm` on the security group so the plan is clean"
        ],
        [
          "그룹의 모든 속성에 ignore_changes를 둔다",
          "Add ignore_changes for all attributes of the group"
        ]
      ],
      "explanation": [
        "refresh-only는 drift를 상태에만 기록하고 코드는 그대로라 다음 변경에서 다시 충돌합니다. state rm은 관리 대상에서 빼고, ignore_changes는 앞으로의 drift를 숨깁니다.",
        "refresh-only records drift in state but not in code, so the next change conflicts again. state rm unmanages the resource, and ignore_changes hides future drift."
      ],
      "concept": "drift-reconciliation",
      "reference": "https://opentofu.org/docs/cli/commands/plan/"
    },
    {
      "prompt": [
        "모듈 계약상 prod는 `min_replicas >= 2`, dev는 1이 허용된다. prod tfvars가 1로 리뷰를 통과했다. 이 계약을 어디서 강제해야 하나?",
        "Module contract: prod needs `min_replicas >= 2`, dev may use 1. A prod tfvars set 1 and passed review. Where should the contract be enforced?"
      ],
      "choices": [
        [
          "prod 설정이 2 미만이면 plan을 실패시키는 validation 규칙",
          "A validation rule that fails plan when prod sets it below 2"
        ],
        [
          "prod 최소값을 설명하는 README 문구",
          "A README note explaining the prod minimum"
        ],
        [
          "모든 환경에서 모듈 안에 2를 하드코딩",
          "Hardcode 2 inside the module for every environment"
        ],
        [
          "실행 중인 복제본 수를 월 1회 감사",
          "A monthly audit of running replica counts"
        ]
      ],
      "explanation": [
        "계약은 변경 전에 기계적으로 검사돼야 합니다. 문서나 사후 감사는 이미 적용된 뒤에 발견하고, 하드코딩은 dev에 허용된 차이까지 없앱니다.",
        "A contract should be checked mechanically before the change. Docs and later audits catch it after apply, and hardcoding removes the difference dev is allowed."
      ],
      "concept": "input-validation-contract",
      "reference": "https://opentofu.org/docs/language/values/variables/"
    },
    {
      "prompt": [
        "prod 변경은 10:00 plan 출력으로 리뷰됐다. 10:30 작업은 다른 병합 뒤 `tofu apply -auto-approve`로 다시 계획해 적용했다. apply를 리뷰 결과에 묶으려면?",
        "A prod change was reviewed from a 10:00 plan; at 10:30 the job ran `tofu apply -auto-approve`, re-planning after another merge. How should apply be bound to the review?"
      ],
      "choices": [
        [
          "리뷰한 계획을 `plan -out`으로 저장하고 그 계획 파일을 apply한다",
          "Save the reviewed plan with `plan -out` and apply that plan file"
        ],
        [
          "apply 직전에 plan을 다시 돌리고 -auto-approve는 유지한다",
          "Re-run plan right before apply and keep -auto-approve"
        ],
        [
          "리뷰 시점과 apply 시점의 커밋 메시지를 비교한다",
          "Compare commit messages between review and apply"
        ],
        [
          "10:30 작업에 리뷰어를 한 명 더 요구한다",
          "Require a second reviewer for the 10:30 job"
        ]
      ],
      "explanation": [
        "저장된 계획 파일은 리뷰한 동작만 적용합니다. 새로 계획하면 리뷰하지 않은 변경이 섞일 수 있고, 리뷰어를 더해도 실제 적용 내용은 바뀌지 않습니다.",
        "A saved plan applies only the reviewed actions. Re-planning can include unreviewed changes, and adding reviewers doesn't change what is actually applied."
      ],
      "concept": "saved-plan-promotion",
      "reference": "https://opentofu.org/docs/cli/commands/plan/"
    },
    {
      "prompt": [
        "staging 설정이 `terraform_remote_state`로 prod VPC ID를 읽어 staging 역할에 prod 상태 읽기 권한이 있다. 왜 경계 위험이며 무엇이 맞나?",
        "Staging config reads the prod VPC ID via `terraform_remote_state`, so the staging role can read prod state. Why is this a boundary risk, and what fits?"
      ],
      "choices": [
        [
          "원격 상태를 읽으려면 스냅샷 전체 접근이 필요하므로 필요한 값만 더 좁은 인터페이스로 공개한다",
          "Reading remote state needs access to the whole snapshot, so publish only needed values through a narrower interface"
        ],
        [
          "remote_state는 output만 노출하므로 읽기 권한은 무해하다",
          "remote_state exposes only outputs, so read access is harmless"
        ],
        [
          "prod 상태 파일을 매일 밤 staging backend로 복사한다",
          "Copy the prod state file into the staging backend nightly"
        ],
        [
          "일관성을 위해 staging에 쓰기 권한도 준다",
          "Grant staging write access too so both stay consistent"
        ]
      ],
      "explanation": [
        "data source가 output만 보여 줘도 호출자는 상태 스냅샷 전체를 읽을 권한이 필요하며, 거기에는 민감 값이 있을 수 있습니다. 복사나 쓰기 권한은 노출을 넓힙니다.",
        "Even though the data source exposes outputs, the caller needs access to the whole snapshot, which may hold sensitive values. Copying or granting write widens exposure."
      ],
      "concept": "remote-state-exposure",
      "reference": "https://opentofu.org/docs/language/state/remote-state-data/"
    },
    {
      "prompt": [
        "같은 모듈과 커밋인데 dev는 provider 5.40, prod는 6.2로 해석돼 plan이 다르다. `.terraform.lock.hcl`이 .gitignore에 있다. 해결책은?",
        "Same module and commit, but dev resolved provider 5.40, prod 6.2, and the plans differ. `.terraform.lock.hcl` is in .gitignore. Fix?"
      ],
      "choices": [
        [
          "의존성 잠금 파일을 커밋하고 provider 업그레이드는 의도적으로 해 새 잠금을 환경 순서대로 승격한다",
          "Commit the dependency lock file, upgrade providers deliberately and promote the new lock through environments"
        ],
        [
          "CI에서 잠금 파일을 지워 매번 최신 provider를 받는다",
          "Delete the lock file in CI so each run gets the newest provider"
        ],
        [
          "모듈 버전만 고정한다. provider 버전은 plan에 영향이 없다",
          "Pin only the module version; provider versions don't affect plans"
        ],
        [
          "버그를 일찍 찾도록 환경마다 다른 provider 버전을 쓴다",
          "Use a different provider version per environment to catch bugs early"
        ]
      ],
      "explanation": [
        "잠금 파일이 provider 선택을 고정합니다. 커밋하지 않으면 실행 시점마다 다른 버전이 선택될 수 있고, provider 변경은 plan 결과를 바꿀 수 있습니다.",
        "The lock file fixes provider selection. Without it, each run can pick a different version, and provider changes can alter plan results."
      ],
      "concept": "provider-lock-promotion",
      "reference": "https://opentofu.org/docs/language/files/dependency-lock/"
    }
  ]
} satisfies AuthoredLesson;
