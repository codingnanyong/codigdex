import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "경계 조건, 설정 변경, 업그레이드, 권한 조합처럼 실패하기 쉬운 지점을 명확한 가정 아래 검증한다.",
    "Verify failure-prone boundaries such as permission combinations, config changes, upgrades and limits under explicit assumptions."
  ],
  "example": "RLS (Regular, role=Analyst): F1 region='EU' key=region | F2 region='US' key=region | F3 dept='Sales' key=dept",
  "questions": [
    {
      "prompt": [
        "SECRET_KEY를 새 값으로 바꾸려 한다. 저장된 DB 연결 비밀번호를 계속 쓰려면 확인할 절차는?",
        "You plan to change SECRET_KEY. Which procedure keeps stored database connection passwords usable?"
      ],
      "choices": [
        [
          "PREVIOUS_SECRET_KEY에 이전 키를 두고 superset re-encrypt-secrets를 실행한다",
          "Set PREVIOUS_SECRET_KEY to the old key and run superset re-encrypt-secrets"
        ],
        [
          "새 키로 바꾼 뒤 superset init만 실행한다",
          "Change the key and only run superset init"
        ],
        [
          "새 키로 바꾸고 캐시를 비운다",
          "Change the key and flush the cache"
        ],
        [
          "키는 비밀번호 암호화와 무관하므로 그냥 바꾼다",
          "Just change it; the key is unrelated to password encryption"
        ]
      ],
      "explanation": [
        "저장된 연결 정보는 SECRET_KEY로 암호화됩니다. 이전 키로 복호화해 새 키로 다시 암호화하지 않으면 읽을 수 없습니다. init은 역할·권한만 동기화합니다.",
        "Stored connection secrets are encrypted with SECRET_KEY; they must be decrypted with the old key and re-encrypted. init only syncs roles and permissions."
      ],
      "concept": "secret-key-rotation",
      "reference": "https://superset.apache.org/docs/configuration/configuring-superset"
    },
    {
      "prompt": [
        "예시의 세 일반 RLS 필터가 모두 Analyst 역할에 적용된다. 그룹 키 규칙상 최종 조건은?",
        "All three Regular RLS filters in the example apply to Analyst. Under group-key rules, what is the final predicate?"
      ],
      "choices": [
        [
          "(region='EU' OR region='US') AND dept='Sales'",
          "(region='EU' OR region='US') AND dept='Sales'"
        ],
        [
          "region='EU' AND region='US' AND dept='Sales'",
          "region='EU' AND region='US' AND dept='Sales'"
        ],
        [
          "region='EU' OR region='US' OR dept='Sales'",
          "region='EU' OR region='US' OR dept='Sales'"
        ],
        [
          "마지막에 만든 필터 하나만 적용",
          "Only the most recently created filter"
        ]
      ],
      "explanation": [
        "같은 그룹 키의 필터는 OR, 다른 그룹 키끼리는 AND로 결합됩니다. 모두 AND면 EU와 US가 동시에 참일 수 없어 결과가 비게 됩니다.",
        "Filters sharing a group key are ORed; different keys are ANDed. All-AND would require region to be both EU and US, returning nothing."
      ],
      "concept": "rls-group-key",
      "reference": "https://superset.apache.org/docs/security/",
      "includeExample": true
    },
    {
      "prompt": [
        "기본(Base) RLS 필터 is_public = true를 만들고 역할 목록에 Admin만 넣었다. Gamma 사용자와 Admin 사용자는 각각 무엇을 볼까?",
        "A Base RLS filter is_public = true lists only the Admin role. What do a Gamma user and an Admin user each see?"
      ],
      "choices": [
        [
          "Gamma는 공개 행만, Admin은 모든 행",
          "Gamma sees only public rows; Admin sees all rows"
        ],
        [
          "Gamma는 모든 행, Admin은 공개 행만",
          "Gamma sees all rows; Admin sees only public rows"
        ],
        [
          "둘 다 공개 행만",
          "Both see only public rows"
        ],
        [
          "둘 다 모든 행",
          "Both see all rows"
        ]
      ],
      "explanation": [
        "Base 필터는 목록에 있는 역할을 제외한 모든 쿼리에 적용됩니다. Regular 필터와 적용 방향이 반대입니다.",
        "A Base filter applies to every query except those of the listed roles, the opposite direction of a Regular filter."
      ],
      "concept": "rls-base-filter",
      "reference": "https://superset.apache.org/docs/security/"
    },
    {
      "prompt": [
        "Alert가 09:00에 발동했고 유예 기간(grace period)은 1시간, 점검은 30분마다다. 조건이 계속 참일 때 09:30 점검의 알림은?",
        "An alert fired at 09:00 with a 1-hour grace period, checked every 30 min. The condition stays true. Is a notification sent at the 09:30 check?"
      ],
      "choices": [
        [
          "보내지 않는다. 유예 기간 동안 추가 알림이 억제된다",
          "No; further notifications are suppressed during the grace period"
        ],
        [
          "보낸다. 조건이 참이면 매번 보낸다",
          "Yes; it sends whenever the condition is true"
        ],
        [
          "보내지 않고 Alert가 영구 비활성화된다",
          "No, and the alert is permanently disabled"
        ],
        [
          "보낸다. 유예 기간은 Report에만 적용된다",
          "Yes; grace periods apply only to Reports"
        ]
      ],
      "explanation": [
        "유예 기간은 발동 후 정해진 시간 동안 반복 알림을 막습니다. 기간이 지난 뒤에도 조건이 참이면 다시 알릴 수 있으며 비활성화되지는 않습니다.",
        "The grace period blocks repeat notifications for a set time after triggering; after it ends, a still-true condition can notify again, and the alert is not disabled."
      ],
      "concept": "alert-grace-period",
      "reference": "https://superset.apache.org/docs/configuration/alerts-reports"
    },
    {
      "prompt": [
        "대시보드를 ZIP으로 내보내 다른 Superset 인스턴스로 가져오려 한다. 연결 비밀번호에 대해 확인할 점은?",
        "You export a dashboard ZIP and import it into another Superset instance. What must be verified about connection passwords?"
      ],
      "choices": [
        [
          "내보내기에는 비밀번호가 없으므로 가져올 때 비밀번호를 따로 제공해야 한다",
          "Exports omit passwords, so they must be supplied during import"
        ],
        [
          "ZIP에 평문 비밀번호가 포함되므로 그대로 쓰면 된다",
          "The ZIP contains plaintext passwords ready to use"
        ],
        [
          "대상 인스턴스의 SECRET_KEY만 같으면 비밀번호가 복원된다",
          "Passwords are restored if the target SECRET_KEY matches"
        ],
        [
          "대시보드 ZIP에는 데이터베이스 정보가 전혀 없다",
          "Dashboard ZIPs contain no database information"
        ]
      ],
      "explanation": [
        "내보내기는 대시보드·차트·데이터셋·데이터베이스 설정을 포함하지만 비밀번호는 제외합니다. 가져올 때 비밀번호를 입력하지 않으면 연결이 실패합니다.",
        "Exports include dashboard, chart, dataset and database config but exclude passwords; without supplying them at import, connections fail."
      ],
      "concept": "export-import-secrets",
      "reference": "https://superset.apache.org/docs/configuration/configuring-superset"
    },
    {
      "prompt": [
        "저장 지표 revenue를 SUM(amount)에서 SUM(amount)-SUM(refund)로 바꿨다. 차트 A는 저장 지표를, 차트 B는 같은 식을 복사한 임시 지표를 쓴다. 바뀌는 것은?",
        "Saved metric revenue changes from SUM(amount) to SUM(amount)-SUM(refund). Chart A uses the saved metric; chart B uses a copied ad-hoc metric. Which changes?"
      ],
      "choices": [
        [
          "차트 A만 새 정의를 따른다",
          "Only chart A follows the new definition"
        ],
        [
          "두 차트 모두 바뀐다",
          "Both charts change"
        ],
        [
          "차트 B만 바뀐다",
          "Only chart B changes"
        ],
        [
          "둘 다 다시 저장하기 전에는 바뀌지 않는다",
          "Neither changes until both are re-saved"
        ]
      ],
      "explanation": [
        "저장 지표는 참조되므로 A는 즉시 새 정의를 씁니다. B의 임시 지표는 차트에 저장된 독립 식이라 그대로 남습니다.",
        "A saved metric is referenced, so A picks up the new definition; B's ad-hoc metric is an independent expression stored in the chart."
      ],
      "concept": "saved-metric-propagation",
      "reference": "https://superset.apache.org/docs/using-superset/exploring-data"
    },
    {
      "prompt": [
        "DB 설정에서 'Allow DML'이 꺼져 있다. sql_lab 역할 사용자가 SQL Lab에서 DELETE FROM orders를 실행하면?",
        "'Allow DML' is off for the database. A sql_lab user runs DELETE FROM orders in SQL Lab. What happens?"
      ],
      "choices": [
        [
          "Superset이 DML 문을 거부해 실행되지 않는다",
          "Superset rejects the DML statement and it does not run"
        ],
        [
          "sql_lab 역할이므로 실행된다",
          "It runs because the user has sql_lab"
        ],
        [
          "DB 계정 권한만 결정하므로 결과는 알 수 없다",
          "Unknowable; only DB account grants decide"
        ],
        [
          "실행되지만 대시보드에는 반영되지 않는다",
          "It runs but dashboards don't reflect it"
        ]
      ],
      "explanation": [
        "Allow DML이 꺼진 DB에서는 Superset이 SELECT 외 변경 문을 차단합니다. 그래도 방어를 겹치려면 DB 계정도 읽기 전용으로 두는 것이 좋습니다.",
        "With Allow DML off, Superset blocks non-SELECT data-changing statements. A read-only DB account is still a good second layer."
      ],
      "concept": "allow-dml",
      "reference": "https://superset.apache.org/docs/configuration/databases"
    },
    {
      "prompt": [
        "DB의 '비동기 쿼리 실행'을 켰지만 Celery 워커는 띄우지 않았다. SQL Lab 쿼리는 어떻게 될까?",
        "You enabled asynchronous query execution on a database but started no Celery workers. What happens to SQL Lab queries?"
      ],
      "choices": [
        [
          "처리할 워커가 없어 대기 상태에 머문다",
          "They stay pending because no worker picks them up"
        ],
        [
          "웹 서버가 자동으로 동기 실행한다",
          "The web server runs them synchronously instead"
        ],
        [
          "캐시에서 결과를 바로 반환한다",
          "Results return immediately from cache"
        ],
        [
          "쿼리가 웨어하우스에서 즉시 취소된다",
          "They are immediately cancelled in the warehouse"
        ]
      ],
      "explanation": [
        "비동기 모드는 쿼리를 Celery 작업으로 넘기고 결과를 결과 백엔드에 저장합니다. 워커가 없으면 작업이 소비되지 않습니다.",
        "Async mode hands queries to Celery tasks and stores results in a results backend; with no workers the tasks are never consumed."
      ],
      "concept": "async-queries-celery",
      "reference": "https://superset.apache.org/docs/configuration/async-queries-celery"
    },
    {
      "prompt": [
        "Superset 패키지를 새 버전으로 올렸다. 메타데이터 DB와 권한을 맞추기 위해 실행할 순서는?",
        "You upgraded the Superset package. Which order brings the metadata DB and permissions in line?"
      ],
      "choices": [
        [
          "superset db upgrade 후 superset init",
          "superset db upgrade, then superset init"
        ],
        [
          "superset init만 실행",
          "Only superset init"
        ],
        [
          "superset init 후 메타데이터 DB 삭제·재생성",
          "superset init, then drop and recreate the metadata DB"
        ],
        [
          "아무것도 하지 않아도 첫 요청 때 자동 이전된다",
          "Nothing; migration happens on first request"
        ]
      ],
      "explanation": [
        "db upgrade가 메타데이터 스키마를 새 버전에 맞추고, init이 기본 역할과 권한을 동기화합니다. 재생성은 기존 대시보드를 잃게 됩니다.",
        "db upgrade migrates the metadata schema and init syncs default roles and permissions; recreating the DB would lose existing dashboards."
      ],
      "concept": "upgrade-migrations",
      "reference": "https://superset.apache.org/docs/installation/upgrading-superset"
    },
    {
      "prompt": [
        "가상 데이터셋 SQL 끝에 ORDER BY created_at DESC LIMIT 100이 있다. 이 데이터셋으로 만든 SUM(amount) 큰 숫자는 무엇을 합산할까?",
        "A virtual dataset ends with ORDER BY created_at DESC LIMIT 100. What does a SUM(amount) Big Number on it total?"
      ],
      "choices": [
        [
          "가장 최근 100행만",
          "Only the 100 most recent rows"
        ],
        [
          "테이블의 모든 행",
          "Every row in the table"
        ],
        [
          "행 제한 기본값만큼의 행",
          "Rows up to the default row limit"
        ],
        [
          "LIMIT가 무시되어 정렬만 적용된 전체 행",
          "All rows; LIMIT is ignored and only sorting applies"
        ]
      ],
      "explanation": [
        "가상 데이터셋 SQL은 차트 쿼리의 하위 쿼리로 들어가므로 내부 LIMIT가 집계 전에 적용됩니다. 미리보기용 LIMIT를 데이터셋에 남기면 지표가 왜곡됩니다.",
        "The virtual dataset SQL becomes a subquery of the chart query, so its inner LIMIT applies before aggregation; a preview LIMIT left in the dataset distorts metrics."
      ],
      "concept": "virtual-dataset-subquery",
      "reference": "https://superset.apache.org/docs/using-superset/exploring-data"
    }
  ]
} satisfies AuthoredLesson;
