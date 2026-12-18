import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "MLflow 제약을 통합해 계획하고 검증한다.",
    "Plan and verify MLflow under combined constraints."
  ],
  "example": "version = client.get_model_version_by_alias('fraud', 'champion').version",
  "questions": [
    {
      "prompt": [
        "동일 평가셋에서 F1≥0.85와 p95≤40ms를 모두 충족해야 한다. 어느 버전을 승격 후보로 삼는가?\n\nv4: .89, 60ms\nv5: .86, 35ms\nv6: .83, 20ms\nv7: .84, 45ms",
        "On one evaluation set, both F1>=0.85 and p95<=40ms are required. Which version is eligible?\n\nv4: .89, 60ms\nv5: .86, 35ms\nv6: .83, 20ms\nv7: .84, 45ms"
      ],
      "choices": [
        [
          "v5",
          "v5"
        ],
        [
          "v4",
          "v4"
        ],
        [
          "v6",
          "v6"
        ],
        [
          "v7",
          "v7"
        ]
      ],
      "explanation": [
        "한 기준의 최고값보다 두 조건을 동시에 충족하는지가 중요합니다.",
        "Meeting both gates matters more than maximizing either alone."
      ],
      "concept": "mlflow-l5-q1",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "다른 팀이 세 달 뒤 실험을 재현해야 한다. run ID와 점수 외에 연결할 묶음은?\n\nData URI may change; preprocessing is separate; some environment versions affect results.",
        "Another team must reproduce an experiment in three months. Which bundle must connect beyond run ID and score?\n\nData URI may change; preprocessing is separate; some environment versions affect results."
      ],
      "choices": [
        [
          "코드·불변 입력·설정·전처리·환경·모델과 실제 복원 검증",
          "Code, immutable inputs, config, preprocessing, environment, model, and restoration evidence"
        ],
        [
          "작성자 이름과 날짜만",
          "Only author and date"
        ],
        [
          "현재 champion만",
          "Only current champion"
        ],
        [
          "실험 화면 스크린샷만",
          "Only experiment screenshots"
        ]
      ],
      "explanation": [
        "식별자와 실행에 필요한 실제 자료를 이어야 재현이 가능합니다.",
        "Connect identities to the actual materials required for execution."
      ],
      "concept": "mlflow-l5-q2",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "새 버전은 입력 단위가 다르고 장애 시 5분 내 복구해야 한다. 준비된 복구 경로는?\n\nPrevious model file exists, but the old adapter/environment has not been tested.",
        "A new version uses different input units and must recover within five minutes on failure. Which recovery path is ready?\n\nPrevious model file exists, but the old adapter/environment has not been tested."
      ],
      "choices": [
        [
          "이전 모델·전처리·입력 어댑터·환경을 함께 복원하고 시간·업무 결과를 측정",
          "Restore the previous model/preprocessing/input adapter/environment together and measure duration/business results"
        ],
        [
          "파일이 있으므로 준비 완료",
          "The file's presence proves readiness"
        ],
        [
          "alias만 이전 이름으로 변경하면 충분",
          "Only restoring the alias name is sufficient"
        ],
        [
          "오류를 정상 점수로 바꾸기",
          "Replace errors with normal scores"
        ]
      ],
      "explanation": [
        "모델 파일과 실행 가능한 복구 조합은 다릅니다.",
        "A model file differs from an executable recovery combination."
      ],
      "concept": "mlflow-l5-q3",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/workflow/"
    },
    {
      "prompt": [
        "개발자는 run 기록, 배포자는 승인 모델 승격만 해야 한다. 실제 역할 분리를 입증하는 시험은?\n\nRaw artifacts may contain sensitive data; different credentials exist.",
        "Developers may log runs; deployers may promote approved models only. Which test establishes role separation?\n\nRaw artifacts may contain sensitive data; different credentials exist."
      ],
      "choices": [
        [
          "각 역할의 허용과 금지 API·아티팩트 접근·승인 없는 승격 거부를 시험",
          "Test each role's allowed/denied APIs, artifact access, and rejection of unapproved promotion"
        ],
        [
          "관리자 계정으로 모든 작업 성공",
          "Test all operations as administrator"
        ],
        [
          "역할 이름만 확인",
          "Check only role names"
        ],
        [
          "UI 버튼만 숨김",
          "Only hide UI buttons"
        ]
      ],
      "explanation": [
        "계정 구분이 실제 권한과 승인 경계를 지키는지 확인해야 합니다.",
        "Verify that identities enforce actual authorization and approval boundaries."
      ],
      "concept": "mlflow-l5-q4",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "배치 100만 행 처리 중 champion이 바뀌어도 같은 모델을 써야 한다. 로딩·감사 전략은?\n\nAlias initially=v8 and later=v9; batch results must be reproducible.",
        "A million-row batch must use one model even if champion changes mid-run. Which loading/audit strategy fits?\n\nAlias initially=v8 and later=v9; batch results must be reproducible."
      ],
      "choices": [
        [
          "시작 시 버전을 해석·고정하고 그 버전·환경을 전체 배치 기록에 연결",
          "Resolve/pin the version at start and link its identity/environment to the whole batch"
        ],
        [
          "행마다 alias를 다시 해석",
          "Resolve the alias for every row"
        ],
        [
          "마지막 행 버전으로 전체를 기록",
          "Record the last row's version for the entire batch"
        ],
        [
          "현재 alias 이름만 보관",
          "Keep only the alias name"
        ]
      ],
      "explanation": [
        "가변 별칭을 실행 중 반복 해석하면 배치가 서로 다른 모델을 섞을 수 있습니다.",
        "Repeated resolution of a mutable alias can mix models within one batch."
      ],
      "concept": "mlflow-l5-q5",
      "reference": "https://mlflow.org/docs/latest/ml/model-registry/workflow/"
    },
    {
      "prompt": [
        "tracking 서버 이관에서 run 수는 같지만 모델 파일 일부가 없다. 이관 인수 기준은?\n\nRetained runs must reload from a clean authorized environment; version references must remain linked.",
        "Run counts match after tracking migration, but some model files are missing. What is the acceptance criterion?\n\nRetained runs must reload from a clean authorized environment; version references must remain linked."
      ],
      "choices": [
        [
          "메타데이터·파일 무결성·버전 연결·권한과 실제 clean load를 대조",
          "Reconcile metadata, file integrity, version links, authorization, and actual clean loading"
        ],
        [
          "run 개수 일치만",
          "Only equal run counts"
        ],
        [
          "새 URL 접속만",
          "Only opening the new URL"
        ],
        [
          "가장 최신 모델 한 개만",
          "Only one latest model"
        ]
      ],
      "explanation": [
        "기록 개수와 실행 아티팩트 보존은 별도의 검증 대상입니다.",
        "Record counts and preservation of executable artifacts require separate verification."
      ],
      "concept": "mlflow-l5-q6",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "오류 분석용 아티팩트에 개인정보가 포함될 수 있다. 연구 재현과 최소 보존을 함께 지키려면?\n\nSome fixtures can be sanitized; authorized raw retention has a limited term.",
        "Diagnostic artifacts may contain personal data. How can research reproduction and minimal retention both be preserved?\n\nSome fixtures can be sanitized; authorized raw retention has a limited term."
      ],
      "choices": [
        [
          "필요·허용된 자료만 버전화하고 비식별 fixture·접근·기한·복구 범위를 시험",
          "Version only necessary authorized data and test sanitized fixtures, access, retention, and recovery scope"
        ],
        [
          "모든 원문을 무기한 공개",
          "Publish all raw data indefinitely"
        ],
        [
          "모든 메타데이터를 삭제",
          "Delete all metadata"
        ],
        [
          "파일 이름에 private만 추가",
          "Only add private to filenames"
        ]
      ],
      "explanation": [
        "재현에 필요한 기록과 원문 보존 권한을 구분해 설계해야 합니다.",
        "Separate reproducibility requirements from permission to retain raw contents."
      ],
      "concept": "mlflow-l5-q7",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "F1≥0.90, p95≤50ms인 후보 중 GPU 비용을 최소화한다. 선택은?\n\nA: F1=.93, p95=45ms, cost=8\nB: .91, 40ms, cost=5\nC: .89, 20ms, cost=2\nD: .95, 70ms, cost=4",
        "Minimize GPU cost among candidates meeting F1>=0.90 and p95<=50ms. Which candidate is selected?\n\nA: F1=.93, p95=45ms, cost=8\nB: .91, 40ms, cost=5\nC: .89, 20ms, cost=2\nD: .95, 70ms, cost=4"
      ],
      "choices": [
        [
          "B",
          "B"
        ],
        [
          "A",
          "A"
        ],
        [
          "C",
          "C"
        ],
        [
          "D",
          "D"
        ]
      ],
      "explanation": [
        "기준 위반 후보를 제외한 뒤 비용을 비교하면 B입니다.",
        "Exclude gate failures before comparing costs; B is the least-cost eligible candidate."
      ],
      "concept": "mlflow-l5-q8",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "다른 승인 환경에서 모델 공유를 인수한다. 현재 개발자 노트북의 warm cache 성공만으로 부족한 이유는?\n\nThe new environment starts without local files and uses a separate permitted identity.",
        "Model sharing must work in another authorized environment. Why is success on the developer's warm cache insufficient?\n\nThe new environment starts without local files and uses a separate permitted identity."
      ],
      "choices": [
        [
          "원격 파일·권한·환경 의존성이 캐시에 가려질 수 있기 때문",
          "Cache can hide remote-file, authorization, and environment dependencies"
        ],
        [
          "모델 이름이 환경마다 달라야 하기 때문",
          "Model names must differ per environment"
        ],
        [
          "모든 모델은 공유가 불가능하기 때문",
          "All models are unshareable"
        ],
        [
          "warm cache면 자동 외부 업로드되기 때문",
          "A warm cache automatically uploads externally"
        ]
      ],
      "explanation": [
        "새 환경에서 실제 로드·대표 추론을 수행해 공유 경로를 확인해야 합니다.",
        "Verify the sharing path through actual loading and representative inference in the new environment."
      ],
      "concept": "mlflow-l5-q9",
      "reference": "https://mlflow.org/docs/latest/tracking/"
    },
    {
      "prompt": [
        "새 모델은 입력 스키마가 바뀌고 구 소비자·복구 버전을 14일 지원해야 한다. 승격 gate는?\n\nSignature checks alone pass for new clients; old clients omit a new field.",
        "A new model changes input schema while old consumers and recovery versions remain supported for fourteen days. What promotion gate fits?\n\nSignature checks alone pass for new clients; old clients omit a new field."
      ],
      "choices": [
        [
          "지원 소비자 계약·대표 추론·호환 어댑터·복구 조합과 기간을 검증",
          "Verify supported-consumer contracts, representative inference, compatible adapters, recovery combinations, and the support period"
        ],
        [
          "신규 signature 통과만",
          "Only a passing new signature"
        ],
        [
          "구 소비자 오류를 모두 정상으로 표시",
          "Show old-consumer errors as success"
        ],
        [
          "새 모델 점수만 최고면 승격",
          "Promote whenever the new score is highest"
        ]
      ],
      "explanation": [
        "형식 변경은 소비자와 복구 경로의 계약까지 영향을 줍니다.",
        "A schema change affects consumer and recovery-path contracts too."
      ],
      "concept": "mlflow-l5-q10",
      "reference": "https://mlflow.org/docs/latest/ml/model/signatures/"
    }
  ]
} satisfies AuthoredLesson;
