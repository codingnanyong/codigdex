import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "파이프라인 구성 요소의 역할과 기본 동작을 구체적으로 구별한다",
    "Distinguish the roles and basic behavior of pipeline parts concretely"
  ],
  "example": "stages:\n  train:\n    cmd: python train.py\n    deps: [data/clean.csv, train.py]\n    params: [train.lr]\n    outs: [model.pkl]",
  "questions": [
    {
      "prompt": [
        "dvc.yaml 예시의 train 단계에 `deps: [data/clean.csv, train.py]`가 있다. `deps`의 역할은?",
        "In the dvc.yaml example, the train stage lists `deps: [data/clean.csv, train.py]`. What role does `deps` play?"
      ],
      "choices": [
        [
          "바뀌면 단계를 다시 실행해야 하는 입력",
          "Inputs whose changes make the stage out of date"
        ],
        [
          "단계가 실행되며 만들어 내는 파일",
          "Files the stage creates when it runs"
        ],
        [
          "단계가 성공한 뒤 삭제되는 파일",
          "Files deleted after the stage succeeds"
        ],
        [
          "모델 저장소로 올리는 파일",
          "Files uploaded to the model registry"
        ]
      ],
      "explanation": [
        "deps는 추적되는 입력이라 하나라도 바뀌면 단계가 오래된 상태가 된다. 단계가 만들어 내는 파일은 deps가 아니라 outs에 속한다.",
        "deps are tracked inputs; a change to any of them marks the stage outdated. Files the stage produces belong in outs, not deps."
      ],
      "concept": "stage-dependencies",
      "reference": "https://dvc.org/doc/user-guide/project-structure/dvcyaml-files"
    },
    {
      "prompt": [
        "실행 후 DVC가 dvc.yaml 옆에 dvc.lock을 쓴다. dvc.lock은 dvc.yaml과 무엇이 다른가?",
        "After a run, DVC writes dvc.lock next to dvc.yaml. How does dvc.lock differ from dvc.yaml?"
      ],
      "choices": [
        [
          "실제로 쓴 deps·outs의 해시를 기록한다",
          "It records hashes of the deps and outs actually used"
        ],
        [
          "어떤 단계를 어떤 순서로 실행할지 선언한다",
          "It declares which stages run and in what order"
        ],
        [
          "학습된 모델 가중치 자체를 저장한다",
          "It stores the trained model weights themselves"
        ],
        [
          "다른 사용자가 파이프라인을 실행하지 못하게 잠근다",
          "It prevents other users from running the pipeline"
        ]
      ],
      "explanation": [
        "dvc.yaml은 사람이 쓰는 선언이고 dvc.lock은 실행 결과 상태를 담는다. 이름과 달리 lock은 접근 잠금을 뜻하지 않는다.",
        "dvc.yaml is the hand-written declaration; dvc.lock captures the resulting state. Despite the name, 'lock' is not an access lock."
      ],
      "concept": "lock-file-role",
      "reference": "https://dvc.org/doc/user-guide/project-structure/dvcyaml-files"
    },
    {
      "prompt": [
        "작업이 `trainer:1.4` 이미지를 쓴다. 다른 방법은 `trainer@sha256:9f…`이다. 다이제스트 형식이 보장하는 것은?",
        "A job uses image `trainer:1.4`. Another option is `trainer@sha256:9f…`. What does the digest form guarantee?"
      ],
      "choices": [
        [
          "받을 때마다 같은 이미지 내용",
          "The same image content every time it is pulled"
        ],
        [
          "1.4 버전 안의 최신 패치",
          "The newest patch release within version 1.4"
        ],
        [
          "더 작아서 빨리 내려받는 이미지",
          "A smaller image that downloads faster"
        ],
        [
          "보안 검사를 통과해 승인된 이미지",
          "An image that was scanned and approved"
        ]
      ],
      "explanation": [
        "다이제스트는 내용을 식별하므로 태그처럼 옮겨지지 않는다. 1.4 같은 태그는 다른 내용으로 다시 올라갈 수 있다.",
        "A digest identifies content, so it cannot move like a tag. A tag such as 1.4 can be re-pushed with different content."
      ],
      "concept": "image-digest-pinning",
      "reference": "https://docs.docker.com/reference/cli/docker/image/pull/#pull-an-image-by-digest-immutable-identifier"
    },
    {
      "prompt": [
        "같은 환경에서 동일한 X, y로 `train_test_split(X, y, test_size=0.2, random_state=42)`를 두 번 호출한다. random_state=42가 주는 것은?",
        "`train_test_split(X, y, test_size=0.2, random_state=42)` is called twice on identical X and y in the same environment. What does random_state=42 give?"
      ],
      "choices": [
        [
          "두 번 모두 같은 학습·평가 분할",
          "The same train/test split both times"
        ],
        [
          "y 기준 층화가 보장된 분할",
          "A split guaranteed to be stratified by y"
        ],
        [
          "시드 없는 분할보다 높은 평가 정확도",
          "Higher test accuracy than an unseeded split"
        ],
        [
          "앞으로의 모든 라이브러리 버전에서 같은 분할",
          "The same split in every future library version"
        ]
      ],
      "explanation": [
        "고정 시드는 같은 입력·환경에서 섞기를 반복한다. 층화는 stratify=y가 필요하고, 시드는 버전 간 같은 결과를 약속하지 않는다.",
        "A fixed seed repeats the shuffle for identical inputs and environment. Stratification needs stratify=y, and seeds do not promise identical results across versions."
      ],
      "concept": "seeded-split",
      "reference": "https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.train_test_split.html"
    },
    {
      "prompt": [
        "파이프라인 단계가 멱등하다고 한다. 이 설명에 맞는 동작은?",
        "A pipeline step is described as idempotent. Which behavior matches that description?"
      ],
      "choices": [
        [
          "같은 입력으로 두 번 실행해도 한 번 실행한 것과 최종 상태가 같다",
          "Running it twice on the same inputs leaves the same end state as once"
        ],
        [
          "첫 시도에서 절대 실패하지 않는다",
          "It never fails on its first attempt"
        ],
        [
          "한 번에 한 작업자에서만 실행된다",
          "It runs on only one worker at a time"
        ],
        [
          "오래된 결과를 피하려고 실행마다 출력이 달라진다",
          "Its output changes on every run to avoid staleness"
        ]
      ],
      "explanation": [
        "멱등성은 신뢰성이나 배타성이 아니라 반복 실행의 안전성이다. 그래서 그런 단계는 재시도와 재실행이 무해하다.",
        "Idempotency is about repeat safety, not reliability or exclusivity. That is why retrying or rerunning such a step is harmless."
      ],
      "concept": "idempotent-step",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html"
    },
    {
      "prompt": [
        "Airflow에서 `validate >> register`가 기본 trigger rule을 쓰고 validate가 실패했다. register는 어떻게 되는가?",
        "In Airflow, `validate >> register` uses the default trigger rule, and validate fails. What does register do?"
      ],
      "choices": [
        [
          "실행되지 않는다. 모든 상위 작업이 성공해야 하기 때문이다",
          "It does not run, because all upstream tasks must succeed"
        ],
        [
          "실행되며 validate 실패를 경고로 남긴다",
          "It runs and logs a warning about validate"
        ],
        [
          "validate를 자동으로 한 번 더 재시도한 뒤 실행된다",
          "It runs after validate is automatically retried once more"
        ],
        [
          "어쨌든 끝났으므로 실행된다",
          "It runs, because validate finished either way"
        ]
      ],
      "explanation": [
        "기본 규칙은 all_success라서 검증 실패가 등록을 막는다. '끝났으니 실행'은 따로 지정해야 하는 all_done의 동작이다.",
        "The default rule is all_success, so a failed validation blocks registration. 'Runs because it finished' is all_done, which must be set explicitly."
      ],
      "concept": "default-trigger-rule",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html#trigger-rules"
    },
    {
      "prompt": [
        "파이프라인이 단계 캐시를 켰다. 어떤 단계의 캐시 적중은 무엇을 뜻하는가?",
        "A pipeline has step caching enabled. What does a cache hit mean for a step?"
      ],
      "choices": [
        [
          "같은 단계·입력의 이전 실행이 있어 그 출력을 재사용한다",
          "A prior run had the same step and inputs, so its outputs are reused"
        ],
        [
          "입력과 상관없이 마지막 출력을 재사용한다",
          "The step's latest output is reused regardless of inputs"
        ],
        [
          "단계를 더 빠른 장비에서 다시 실행한다",
          "The step reruns on faster hardware"
        ],
        [
          "다음 단계를 위해 출력을 메모리에 보관한다",
          "The output is kept in memory for the next stage"
        ]
      ],
      "explanation": [
        "캐시는 단계 정의와 입력을 키로 삼는다. 입력과 상관없는 재사용은 캐시가 피해야 할 오래된 결과 문제 그 자체다.",
        "Caches are keyed on the step definition and its inputs. Reuse regardless of inputs is exactly the stale-result bug caching must avoid."
      ],
      "concept": "step-cache-hit",
      "reference": "https://www.kubeflow.org/docs/components/pipelines/user-guides/core-functions/caching/"
    },
    {
      "prompt": [
        "MLflow 실행이 학습률 0.01, 검증 정확도 0.91, model.pkl, 에폭별 손실을 남긴다. 매개변수로 기록할 것은?",
        "An MLflow run logs learning rate 0.01, validation accuracy 0.91, model.pkl and per-epoch loss. Which should be logged as a parameter?"
      ],
      "choices": [
        [
          "학습 전에 정한 학습률 0.01",
          "Learning rate 0.01, chosen before training"
        ],
        [
          "검증 정확도 0.91",
          "Validation accuracy 0.91"
        ],
        [
          "model.pkl 파일",
          "The model.pkl file"
        ],
        [
          "에폭마다 기록한 손실",
          "Loss recorded after each epoch"
        ]
      ],
      "explanation": [
        "매개변수는 실행의 입력이다. 정확도와 손실은 학습 중이나 후에 잰 지표이고 model.pkl은 결과물이다.",
        "Parameters are run inputs. Accuracy and loss are metrics measured during or after training, and model.pkl is an artifact."
      ],
      "concept": "params-metrics-artifacts",
      "reference": "https://mlflow.org/docs/latest/ml/tracking/"
    },
    {
      "prompt": [
        "파이프라인이 train → evaluate → train으로 선언되어 있고, 두 번째 train은 첫 번째와 같은 작업이다. DAG 기반 오케스트레이터가 이를 거부하는 이유는?",
        "A pipeline is declared as train → evaluate → train, where the second train is the same task as the first. Why do DAG-based orchestrators reject it?"
      ],
      "choices": [
        [
          "순환에서는 입력이 먼저 준비되는 단계가 없다",
          "A cycle leaves no stage whose inputs are ready first"
        ],
        [
          "두 단계가 같은 이름을 가질 수 없다",
          "Two stages cannot share one name"
        ],
        [
          "평가는 항상 첫 단계여야 한다",
          "Evaluation must always be the first stage"
        ],
        [
          "파이프라인은 최대 두 단계까지만 가질 수 있다",
          "A pipeline may have at most two stages"
        ]
      ],
      "explanation": [
        "실행 순서는 의존성에서 나오는데 순환에는 시작점이 없다. 반복 학습은 순환 간선이 아니라 별도 실행이나 명시적 반복으로 표현한다.",
        "Order comes from dependencies, and a cycle has no valid start. Repeated training is modeled as separate runs or explicit loop logic, not a cyclic edge."
      ],
      "concept": "acyclic-order",
      "reference": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html"
    },
    {
      "prompt": [
        "requirements.txt에 `numpy>=1.24`, `pandas>=2.0`이 있다. 나중에 설치해도 같은 버전이 선택되게 하는 변경은?",
        "requirements.txt lists `numpy>=1.24` and `pandas>=2.0`. Which change makes a later install select the same versions?"
      ],
      "choices": [
        [
          "간접 의존성까지 모든 패키지를 ==로 고정한다",
          "Pin every package, including transitive ones, with =="
        ],
        [
          "하한을 최신 버전으로 올린다",
          "Raise the minimums to the newest versions"
        ],
        [
          "numpy와 pandas만 ==로 고정한다",
          "Pin only numpy and pandas with =="
        ],
        [
          "범위는 두고 같은 Python 버전만 쓴다",
          "Keep the ranges but use the same Python version"
        ]
      ],
      "explanation": [
        "범위나 고정되지 않은 간접 의존성은 나중에 다르게 해석될 수 있다. pip의 반복 가능 설치 지침은 전체 집합을 고정한다.",
        "Ranges and unpinned transitive dependencies can resolve differently later. pip's repeatable-install guidance pins the full set."
      ],
      "concept": "full-dependency-pinning",
      "reference": "https://pip.pypa.io/en/stable/topics/repeatable-installs/"
    }
  ]
} satisfies AuthoredLesson;
