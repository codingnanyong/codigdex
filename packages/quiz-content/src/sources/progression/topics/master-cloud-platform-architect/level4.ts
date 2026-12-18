import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "RPO·RTO 목표를 실제 복원 증거로 측정하고 복구 범위·격리·전환 결정의 허점을 찾아낸다",
    "Measure RPO and RTO targets with real restore evidence and find gaps in recovery scope, isolation and failover decisions"
  ],
  "example": "target: RPO 15m, RTO 60m\nbackup: daily snapshot 02:00 + WAL archive every 5m\ndrill: start 10:00 → DB ready 10:40 → app smoke OK 11:25",
  "questions": [
    {
      "prompt": [
        "예시 훈련: 10:00 시작, 10:40 DB 준비, 11:25 앱 스모크 테스트 통과. RTO 60분 목표 기준 판정은?",
        "Example drill: start 10:00, DB ready 10:40, app smoke test OK 11:25. Verdict against the 60-minute RTO?"
      ],
      "choices": [
        [
          "실패다. 사용자 경로가 복구된 11:25까지 85분이 걸렸다",
          "Missed: 85 minutes elapsed until the user journey worked at 11:25"
        ],
        [
          "통과다. DB가 40분 만에 준비됐다",
          "Met: the DB was ready in 40 minutes"
        ],
        [
          "통과다. RTO는 백업 완료 시각부터 잰다",
          "Met: RTO is measured from backup completion"
        ],
        [
          "판정할 수 없다. RPO를 먼저 알아야 한다",
          "Undeterminable: RPO must be known first"
        ]
      ],
      "explanation": [
        "RTO는 서비스가 사용자에게 다시 동작할 때까지의 시간입니다. DB 준비는 중간 단계일 뿐이며, RPO는 데이터 손실 목표라 RTO 판정과 별개입니다.",
        "RTO runs until the service works for users again. DB readiness is an intermediate step, and RPO is a separate data-loss target."
      ],
      "concept": "rto-measurement",
      "reference": "https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html"
    },
    {
      "prompt": [
        "WAL 보관이 꺼지고 02:00 일일 스냅샷만 남았다. RPO 15분 목표와 비교한 최악의 데이터 손실과 대책은?",
        "WAL archiving was disabled, leaving only the 02:00 daily snapshot. Worst-case data loss vs. the 15-minute RPO, and the remedy?"
      ],
      "choices": [
        [
          "최대 약 24시간 손실로 목표 위반이다. 연속 로그 보관으로 시점 복구를 되살린다",
          "Up to ~24 hours lost, violating the target; restore continuous log archiving for point-in-time recovery"
        ],
        [
          "최대 15분 손실로 목표를 만족한다",
          "At most 15 minutes lost, meeting the target"
        ],
        [
          "스냅샷이 있으므로 손실은 0이다",
          "No loss because a snapshot exists"
        ],
        [
          "손실은 최대 5분이다. WAL 주기가 그대로이기 때문이다",
          "At most 5 minutes, since the WAL interval is unchanged"
        ]
      ],
      "explanation": [
        "스냅샷 사이에 쓰인 데이터는 다음 스냅샷 전까지 보호되지 않습니다. 스냅샷 직전 장애면 거의 하루치를 잃습니다. WAL 보관이 꺼졌으므로 5분 주기는 더 이상 적용되지 않습니다.",
        "Writes between snapshots aren't protected until the next one, so a failure just before it loses almost a day. With archiving off, the 5-minute interval no longer applies."
      ],
      "concept": "rpo-point-in-time",
      "reference": "https://www.postgresql.org/docs/current/continuous-archiving.html"
    },
    {
      "prompt": [
        "공격자가 운영 계정 관리자 권한을 얻어 DB와 같은 계정의 백업을 모두 삭제했다. 복구 설계에서 빠진 것은?",
        "An attacker gained admin in the production account and deleted the DB and all backups in that same account. What was missing from the recovery design?"
      ],
      "choices": [
        [
          "운영 관리자가 지울 수 없도록 별도 계정이나 불변 잠금으로 격리한 백업 사본",
          "A backup copy isolated in a separate account or immutable lock that production admins cannot delete"
        ],
        [
          "더 자주 찍는 같은 계정 내 스냅샷",
          "More frequent snapshots in the same account"
        ],
        [
          "다른 영역에 있는 같은 계정 읽기 복제본",
          "A read replica in another zone of the same account"
        ],
        [
          "백업 파일 이름 암호화",
          "Encrypting backup file names"
        ]
      ],
      "explanation": [
        "같은 권한으로 지울 수 있는 백업은 같은 사고에 함께 사라집니다. 빈도를 높이거나 복제본을 둬도 같은 계정 관리자에게는 취약합니다.",
        "Backups deletable with the same privileges vanish in the same incident. More frequent snapshots or replicas in that account remain exposed to its admins."
      ],
      "concept": "isolated-immutable-backups",
      "reference": "https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html"
    },
    {
      "prompt": [
        "잘못된 배치 작업이 13:05에 주문 금액을 0으로 덮었고 몇 초 만에 다른 리전의 동기 복제본에도 반영됐다. 왜 복제본으로 복구할 수 없나?",
        "A bad batch job zeroed order amounts at 13:05, and within seconds the change reached a synchronous replica in another region. Why can't the replica restore it?"
      ],
      "choices": [
        [
          "복제는 잘못된 쓰기도 그대로 복사한다. 손상 이전 시점의 백업이 필요하다",
          "Replication copies bad writes too; a backup from before the corruption is needed"
        ],
        [
          "복제본은 읽기 전용이라 승격할 수 없다",
          "Replicas are read-only and can't be promoted"
        ],
        [
          "다른 리전이라 데이터 형식이 다르다",
          "The other region uses a different data format"
        ],
        [
          "동기 복제는 금액 열을 복제하지 않는다",
          "Synchronous replication skips numeric columns"
        ]
      ],
      "explanation": [
        "복제는 가용성을 위한 것으로 논리적 손상을 구별하지 않습니다. 복구하려면 과거 시점으로 되돌릴 수 있는 백업이 필요합니다.",
        "Replication serves availability and doesn't distinguish logical corruption. Recovery needs a backup that can return to an earlier point in time."
      ],
      "concept": "replication-is-not-backup",
      "reference": "https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html"
    },
    {
      "prompt": [
        "리전 장애 대비 목표가 RPO 15분, RTO 60분이며 상시 이중 운영 비용은 승인되지 않았다. 맞는 DR 전략은?",
        "Regional DR targets are RPO 15m and RTO 60m, and the cost of full active-active is not approved. Which DR strategy fits?"
      ],
      "choices": [
        [
          "데이터는 계속 복제하고 핵심 인프라는 최소로 둔 뒤 전환 시 확장하는 pilot light",
          "Pilot light: replicate data continuously, keep core infrastructure minimal and scale it up on failover"
        ],
        [
          "다른 리전에 일일 스냅샷 사본만 두는 backup and restore",
          "Backup and restore with only daily snapshot copies in another region"
        ],
        [
          "두 리전에서 전체 트래픽을 처리하는 multi-site active/active",
          "Multi-site active/active serving full traffic in both regions"
        ],
        [
          "한 리전 안의 다중 영역 배치만 유지",
          "Keep only a multi-zone deployment within one region"
        ]
      ],
      "explanation": [
        "일일 사본은 RPO를 못 맞추고, active/active는 승인되지 않은 비용입니다. 한 리전 안의 다중 영역은 리전 장애를 다루지 못합니다. 지속 복제와 최소 대기 인프라가 수십 분 RTO에 맞습니다.",
        "Daily copies miss the RPO, active/active exceeds the approved cost, and multi-zone in one region doesn't cover a regional failure. Continuous replication plus minimal standby fits a tens-of-minutes RTO."
      ],
      "concept": "dr-strategy-selection",
      "reference": "https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html"
    },
    {
      "prompt": [
        "DR 리전으로 DB 복원은 성공했지만 앱이 시작하지 못한다. 로그: `KMS key not found`, `secret db-cred not found`. 계획에서 빠진 것은?",
        "DB restore into the DR region succeeded, but the app won't start. Log: `KMS key not found`, `secret db-cred not found`. What did the plan miss?"
      ],
      "choices": [
        [
          "키·비밀·설정·IaC 같은 복구 의존성을 DR 목록에 넣고 훈련에 포함한다",
          "Include recovery dependencies such as keys, secrets, config and IaC in the DR inventory and drills"
        ],
        [
          "DB를 한 번 더 복원한다",
          "Restore the DB once more"
        ],
        [
          "앱 컨테이너 메모리를 늘린다",
          "Increase app container memory"
        ],
        [
          "DR 리전에서는 암호화를 끈다",
          "Disable encryption in the DR region"
        ]
      ],
      "explanation": [
        "데이터만으로는 서비스가 복구되지 않습니다. 암호화 키와 비밀이 없으면 복원된 데이터도 쓸 수 없습니다. 암호화를 끄면 보안 요구를 깨뜨립니다.",
        "Data alone doesn't restore a service; without keys and secrets the restored data can't be used. Disabling encryption breaks security requirements."
      ],
      "concept": "recovery-dependency-inventory",
      "reference": "https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html"
    },
    {
      "prompt": [
        "13:05부터 데이터가 손상됐고 14:00에 발견됐다. 시점 복구가 가능하다. 복구 대상 시점과 절차는?",
        "Corruption began at 13:05 and was found at 14:00; point-in-time recovery is available. Recovery target and procedure?"
      ],
      "choices": [
        [
          "13:05 직전으로 새 인스턴스에 복원하고, 그 뒤의 정상 쓰기를 따로 대조해 반영한다",
          "Restore to just before 13:05 on a new instance, then reconcile legitimate writes made afterward"
        ],
        [
          "14:00 시점으로 복원해 최신 데이터를 최대한 지킨다",
          "Restore to 14:00 to keep the most recent data"
        ],
        [
          "운영 인스턴스를 그 자리에서 02:00 스냅샷으로 덮는다",
          "Overwrite production in place with the 02:00 snapshot"
        ],
        [
          "손상 행만 수동으로 0이 아닌 값으로 바꾼다",
          "Manually change the zeroed rows to non-zero values"
        ]
      ],
      "explanation": [
        "14:00으로 되돌리면 손상도 함께 복원됩니다. 운영본을 바로 덮으면 이후 정상 쓰기와 조사 근거를 잃습니다. 손상 직전 시점을 별도로 복원해 비교하는 것이 안전합니다.",
        "Restoring to 14:00 brings back the corruption. Overwriting production in place loses later valid writes and evidence. Restoring just before the corruption separately and comparing is safer."
      ],
      "concept": "pitr-target-selection",
      "reference": "https://www.postgresql.org/docs/current/continuous-archiving.html"
    },
    {
      "prompt": [
        "자동 장애 전환이 health check 한 번 실패에 standby를 승격했다. 기존 primary도 살아 있어 두 노드가 모두 쓰기를 받았다. 고칠 설계는?",
        "Automatic failover promoted the standby after one failed health check; the old primary was still alive, and both nodes accepted writes. What design should change?"
      ],
      "choices": [
        [
          "지속된 실패 신호를 요구하고 승격 전에 기존 primary를 펜싱해 쓰기를 막는다",
          "Require a sustained failure signal and fence the old primary before promotion"
        ],
        [
          "health check 주기를 1초로 줄인다",
          "Shorten the health check interval to 1 second"
        ],
        [
          "두 노드의 쓰기를 나중에 타임스탬프로 병합한다",
          "Merge both nodes' writes later by timestamp"
        ],
        [
          "자동 전환을 유지하고 경보만 추가한다",
          "Keep automatic failover and just add an alert"
        ]
      ],
      "explanation": [
        "단일 실패로 승격하면 오탐과 split-brain이 생깁니다. 펜싱은 기존 primary가 계속 쓰지 못하게 합니다. 타임스탬프 병합은 충돌하는 쓰기를 안전하게 해결하지 못합니다.",
        "Promoting on one failure invites false positives and split-brain. Fencing stops the old primary from writing. Timestamp merges can't safely resolve conflicting writes."
      ],
      "concept": "failover-fencing",
      "reference": "https://www.postgresql.org/docs/current/warm-standby-failover.html"
    },
    {
      "prompt": [
        "리전 전환 뒤 이틀간 DR 리전이 운영을 맡았다. 원래 리전이 복구됐다. DNS만 되돌리면 되나?",
        "After a regional failover, the DR region served production for two days. The original region has recovered. Is switching DNS back enough?"
      ],
      "choices": [
        [
          "아니다. 이틀간의 쓰기를 원래 리전에 재동기화하고 검증한 뒤 계획된 전환으로 되돌린다",
          "No: resync two days of writes back to the original region, verify, then fail back as a planned change"
        ],
        [
          "그렇다. 원래 리전의 데이터는 그대로 유효하다",
          "Yes: the original region's data is still valid"
        ],
        [
          "그렇다. DNS TTL이 지나면 데이터도 맞춰진다",
          "Yes: data aligns once the DNS TTL expires"
        ],
        [
          "원래 리전을 폐기하고 DR 리전에 영구 정착한다",
          "Abandon the original region and stay in DR permanently"
        ]
      ],
      "explanation": [
        "원래 리전은 전환 이후의 쓰기를 갖고 있지 않아 그대로 되돌리면 이틀치 데이터가 사라진 것처럼 보입니다. DNS는 데이터를 동기화하지 않습니다.",
        "The original region lacks writes made since failover, so switching back makes two days of data appear lost. DNS doesn't synchronize data."
      ],
      "concept": "planned-failback",
      "reference": "https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html"
    },
    {
      "prompt": [
        "복원된 DB가 시작되고 스모크 테스트도 통과했지만, 복구 시점 기준으로 원본보다 orders 행이 12% 적다. 누락 행은 모두 일주일 이상 된 것이다. 판정은?",
        "The restored DB starts and smoke tests pass, but orders has 12% fewer rows than the source at the recovery point; all missing rows are over a week old. Verdict?"
      ],
      "choices": [
        [
          "훈련 실패로 보고 백업 범위나 대상 설정에서 데이터가 빠진 원인을 추적한다",
          "Fail the drill and trace why the backup scope or selection excluded data"
        ],
        [
          "RPO 15분 안이므로 통과다",
          "Pass, because it is within the 15-minute RPO"
        ],
        [
          "스모크 테스트가 통과했으므로 통과다",
          "Pass, because smoke tests passed"
        ],
        [
          "오래된 데이터이므로 손실을 허용하고 기록만 남긴다",
          "Accept the loss as old data and just note it"
        ]
      ],
      "explanation": [
        "누락 행이 오래된 것이므로 시간 기반 RPO 손실이 아니라 백업 범위 결함입니다. 기동과 스모크 테스트는 데이터 완전성을 증명하지 못하므로 행 수나 체크섬 대조가 필요합니다.",
        "Week-old missing rows aren't RPO-window loss but a backup-scope defect. Startup and smoke tests don't prove completeness; row counts or checksums do."
      ],
      "concept": "restore-data-integrity",
      "reference": "https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html"
    }
  ]
} satisfies AuthoredLesson;
