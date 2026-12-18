import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "인터프리터·설치 위치·잠금 파일·플랫폼 제약을 함께 따져 재현 가능한 가상 환경 계획과 검증 방법을 고른다.",
    "Weigh interpreter, install location, lock files and platform limits to choose a reproducible virtual-environment plan and how to verify it."
  ],
  "example": "python -m venv .venv\n.venv/bin/python -m pip install -r requirements.lock\n.venv/bin/python -m pip check",
  "questions": [
    {
      "prompt": [
        "pip install requests는 성공했는데 python app.py에서 ModuleNotFoundError가 나요.\n$ pip --version → ... /usr/lib/python3/dist-packages/pip\n$ python -c \"import sys; print(sys.executable)\" → /home/dev/app/.venv/bin/python\n계획은?",
        "pip install requests succeeded, but python app.py raises ModuleNotFoundError.\n$ pip --version → ... /usr/lib/python3/dist-packages/pip\n$ python -c \"import sys; print(sys.executable)\" → /home/dev/app/.venv/bin/python\nPlan?"
      ],
      "choices": [
        [
          "python -m pip install requests로 venv 인터프리터에 설치하고, python -m pip show requests로 확인한다",
          "Install with python -m pip install requests into the venv interpreter, then confirm with python -m pip show requests"
        ],
        [
          "sudo pip install requests로 다시 설치한다",
          "Reinstall with sudo pip install requests"
        ],
        [
          "PYTHONPATH에 /usr/lib/python3/dist-packages를 추가한다",
          "Add /usr/lib/python3/dist-packages to PYTHONPATH"
        ],
        [
          "pip install --upgrade pip 후 같은 pip 명령을 다시 실행한다",
          "Run pip install --upgrade pip, then repeat the same pip command"
        ]
      ],
      "explanation": [
        "증거상 pip은 시스템 Python의 것이고 python은 venv의 것이에요. python -m pip는 실행한 인터프리터에 딸린 pip를 쓰므로 둘이 일치해요. sudo나 pip 업그레이드는 여전히 시스템에 설치하고, PYTHONPATH 추가는 격리를 깨요.",
        "The evidence shows pip belongs to system Python while python is the venv's. python -m pip uses the pip of the interpreter you run, so the two match. sudo or upgrading pip still installs into the system, and adding to PYTHONPATH breaks isolation."
      ],
      "concept": "pip-interpreter-mismatch",
      "reference": "https://packaging.python.org/en/latest/guides/installing-using-pip-and-virtual-environments/"
    },
    {
      "prompt": [
        "조건: 배포는 테스트한 것과 같은 전이 의존성 버전을 써야 하고, 개발자 PC의 무관한 전역 패키지는 섞이면 안 돼요. 계획은?",
        "Constraints: deploys must use the same transitive versions that were tested, and unrelated global packages from a dev PC must not leak in. Plan?"
      ],
      "choices": [
        [
          "새 venv에 직접 의존성만 설치해 pip freeze로 lock을 만들고, CI는 새 venv에 -r lock으로 설치해 테스트한다",
          "Install only direct deps in a fresh venv, pip freeze to a lock, and have CI install it with -r into a fresh venv and test"
        ],
        [
          ".venv 디렉터리를 Git에 커밋해 그대로 배포한다",
          "Commit the .venv directory to Git and deploy it as is"
        ],
        [
          "전역 인터프리터에서 pip freeze 해 lock을 만든다",
          "Run pip freeze in the global interpreter to create the lock"
        ],
        [
          "requirements.txt에 버전 없이 패키지 이름만 적는다",
          "List package names in requirements.txt without versions"
        ]
      ],
      "explanation": [
        "pip freeze는 현재 환경의 모든 패키지를 고정하므로, 깨끗한 venv에서 해야 무관한 패키지가 빠져요. .venv는 이동할 수 없고 플랫폼에 묶여 있어요. 버전 없는 이름은 설치할 때마다 버전이 달라져요.",
        "pip freeze pins everything in the current environment, so it must run in a clean venv to exclude unrelated packages. A .venv is not relocatable and is tied to its platform. Unversioned names resolve to different versions over time."
      ],
      "concept": "clean-freeze-lock",
      "reference": "https://pip.pypa.io/en/stable/cli/pip_freeze/"
    },
    {
      "prompt": [
        "OS 업그레이드로 Python 3.11이 지워지고 3.12만 남았어요. .venv/bin/python 실행 시 'No such file or directory'. venv에는 컴파일된 확장 패키지도 있어요. 계획은?",
        "An OS upgrade removed Python 3.11, leaving only 3.12. Running .venv/bin/python gives 'No such file or directory'. The venv includes compiled extension packages. Plan?"
      ],
      "choices": [
        [
          "venv를 지우고 python3.12 -m venv로 다시 만든 뒤 lock으로 재설치하고 테스트를 돌린다",
          "Delete the venv, recreate it with python3.12 -m venv, reinstall from the lock and run the tests"
        ],
        [
          "pyvenv.cfg의 home만 3.12 경로로 고치고 기존 site-packages를 쓴다",
          "Edit only home in pyvenv.cfg to the 3.12 path and keep the existing site-packages"
        ],
        [
          "lib/python3.11/site-packages를 새 3.12 venv로 복사한다",
          "Copy lib/python3.11/site-packages into a new 3.12 venv"
        ],
        [
          "패키지를 시스템 3.12에 전역 설치한다",
          "Install the packages globally into system 3.12"
        ]
      ],
      "explanation": [
        "venv는 특정 인터프리터에 묶인 일회용 환경이라 다시 만들어야 해요. 3.11용으로 빌드된 확장 모듈은 3.12에서 로드되지 않을 수 있어서 설정 수정이나 복사는 위험해요. 재설치 뒤 테스트로 호환성을 확인해요.",
        "A venv is a disposable environment tied to one interpreter, so recreate it. Extensions built for 3.11 may not load on 3.12, so editing config or copying files is unsafe. Run the tests after reinstalling to confirm compatibility."
      ],
      "concept": "recreate-venv-on-interpreter-change",
      "reference": "https://docs.python.org/3/library/venv.html"
    },
    {
      "prompt": [
        "모노레포에서 서비스 A는 pydantic<2, 서비스 B는 pydantic>=2가 필요해요. 둘 다 CI에서 검증해야 해요. 계획은?",
        "In a monorepo, service A needs pydantic<2 and service B needs pydantic>=2. Both must be verified in CI. Plan?"
      ],
      "choices": [
        [
          "서비스마다 별도 venv와 requirements를 두고, 각 venv에서 python -m pip check와 테스트를 돌린다",
          "Give each service its own venv and requirements, and run python -m pip check and tests in each venv"
        ],
        [
          "venv 하나에 B를 나중에 설치해 최신 버전이 이기게 한다",
          "Use one venv and install B last so the newer version wins"
        ],
        [
          "두 서비스 모두 pydantic==1.10으로 고정한다",
          "Pin pydantic==1.10 for both services"
        ],
        [
          "같은 venv에 두 버전을 함께 설치한다",
          "Install both versions in the same venv"
        ]
      ],
      "explanation": [
        "한 환경에는 한 패키지의 한 버전만 설치돼요. 그래서 상충하는 요구는 환경을 나눠야 해요. 나중에 설치한 쪽이 이기면 A가 깨지고, 1.10 고정은 B를 깨요. pip check는 설치된 패키지의 의존성 충돌을 보고해요.",
        "An environment holds one version of a package, so conflicting requirements need separate environments. Letting the last install win breaks A, and pinning 1.10 breaks B. pip check reports dependency conflicts among installed packages."
      ],
      "concept": "per-service-venv-conflict",
      "reference": "https://pip.pypa.io/en/stable/cli/pip_check/"
    },
    {
      "prompt": [
        "보안 정책: CI는 검토된 것과 내용이 다른 배포 파일을 설치하면 실패해야 해요. 계획은?",
        "Security policy: CI must fail if any installed distribution file differs in content from the reviewed one. Plan?"
      ],
      "choices": [
        [
          "전이 의존성까지 ==와 --hash로 고정하고, 새 venv에서 --require-hashes로 설치한다",
          "Pin every dependency, including transitive ones, with == and --hash, and install in a fresh venv with --require-hashes"
        ],
        [
          "최상위 패키지만 ==로 고정한다",
          "Pin only top-level packages with =="
        ],
        [
          ">= 범위를 유지하고 --require-hashes를 붙인다",
          "Keep >= ranges and add --require-hashes"
        ],
        [
          "HTTPS 인덱스만 쓰면 충분하다고 본다",
          "Treat using an HTTPS index as sufficient"
        ]
      ],
      "explanation": [
        "해시 검사 모드는 모든 요구사항이 ==로 고정되고 해시를 가져야 하므로, 전이 의존성도 포함해야 해요. 범위 지정은 이 모드에서 오류예요. HTTPS는 전송만 보호할 뿐, 검토한 파일과 같은지 확인하지 않아요.",
        "Hash-checking mode requires every requirement, transitive ones included, to be pinned with == and to carry a hash. Ranges are an error in this mode. HTTPS protects only the transfer and does not prove the file matches the reviewed one."
      ],
      "concept": "hash-checking-mode",
      "reference": "https://pip.pypa.io/en/stable/topics/secure-installs/"
    },
    {
      "prompt": [
        "플랫폼팀이 30개 프로젝트에 urllib3==2.2.2를 강제하려 해요. 단, urllib3를 쓰지 않는 프로젝트에는 설치되면 안 돼요. 계획은?",
        "A platform team wants urllib3==2.2.2 across 30 projects, but projects that do not use urllib3 must not get it installed. Plan?"
      ],
      "choices": [
        [
          "공용 constraints.txt에 고정하고 각 프로젝트에서 pip install -r requirements.txt -c constraints.txt로 설치한다",
          "Pin it in a shared constraints.txt and install each project with pip install -r requirements.txt -c constraints.txt"
        ],
        [
          "모든 requirements.txt에 urllib3==2.2.2를 추가한다",
          "Add urllib3==2.2.2 to every requirements.txt"
        ],
        [
          "각 프로젝트에서 pip install --upgrade urllib3를 실행한다",
          "Run pip install --upgrade urllib3 in every project"
        ],
        [
          "개발자에게 버전을 직접 확인하라고 공지한다",
          "Announce that developers should check the version themselves"
        ]
      ],
      "explanation": [
        "constraints 파일은 설치될 경우의 버전만 제한하고, 그 자체로 패키지를 설치하지 않아요. 그래서 두 조건을 동시에 만족해요. requirements에 추가하면 쓰지 않는 프로젝트에도 설치되고, --upgrade는 최신으로 올려 고정이 깨져요.",
        "A constraints file only limits a package's version if it gets installed; it never installs anything itself, so it meets both conditions. Adding to requirements installs it everywhere, and --upgrade moves to the newest version, breaking the pin."
      ],
      "concept": "constraints-file",
      "reference": "https://pip.pypa.io/en/stable/user_guide/#constraints-files"
    },
    {
      "prompt": [
        "cron 작업 python /srv/app/job.py가 ModuleNotFoundError로 실패해요. 터미널에서 source .venv/bin/activate 후에는 잘 돼요. 계획과 검증은?",
        "A cron job, python /srv/app/job.py, fails with ModuleNotFoundError, yet it works in a terminal after source .venv/bin/activate. Plan and check?"
      ],
      "choices": [
        [
          "cron에서 /srv/app/.venv/bin/python /srv/app/job.py로 직접 실행하고, 시작 시 sys.prefix != sys.base_prefix를 로그로 확인한다",
          "Run /srv/app/.venv/bin/python /srv/app/job.py from cron, and log sys.prefix != sys.base_prefix at startup"
        ],
        [
          "job.py 첫 줄에 source .venv/bin/activate를 넣는다",
          "Put source .venv/bin/activate on the first line of job.py"
        ],
        [
          "sudo로 패키지를 전역 설치한다",
          "Install the packages globally with sudo"
        ],
        [
          "PYTHONHOME을 .venv로 설정한다",
          "Set PYTHONHOME to .venv"
        ]
      ],
      "explanation": [
        "venv의 python을 경로로 직접 실행하면 활성화 없이도 그 환경을 써요. activate는 셸 스크립트라 Python 파일 안에서 쓸 수 없어요. PYTHONHOME은 표준 라이브러리 위치를 바꿔 인터프리터를 깨뜨릴 수 있어요.",
        "Running the venv's python by path uses that environment without activation. activate is a shell script and cannot be used inside a Python file. PYTHONHOME changes where the standard library is found and can break the interpreter."
      ],
      "concept": "venv-without-activation",
      "reference": "https://docs.python.org/3/library/venv.html#how-venvs-work"
    },
    {
      "prompt": [
        "팀은 Windows와 Linux를 함께 써요. Windows에만 pywin32가 필요한데, Linux CI에서 pip install -r requirements.txt가 pywin32 때문에 실패해요. 파일 하나를 유지하려면?",
        "The team uses Windows and Linux. Only Windows needs pywin32, and pip install -r requirements.txt fails on Linux CI because of it. To keep one file?"
      ],
      "choices": [
        [
          "pywin32==306; sys_platform == \"win32\" 마커를 달고, 두 OS의 새 venv 설치를 CI 매트릭스로 검증한다",
          "Add the marker pywin32==306; sys_platform == \"win32\", and verify fresh-venv installs on both OSes in a CI matrix"
        ],
        [
          "OS별로 브랜치를 나눠 requirements를 따로 관리한다",
          "Split branches per OS with separate requirements"
        ],
        [
          "pywin32를 빼고 Windows 사용자가 직접 설치하게 한다",
          "Drop pywin32 and have Windows users install it by hand"
        ],
        [
          "Linux에서 --ignore-installed 옵션을 붙인다",
          "Add --ignore-installed on Linux"
        ]
      ],
      "explanation": [
        "환경 마커가 붙은 요구사항은 조건이 맞는 플랫폼에서만 설치돼요. 그래서 파일 하나로 두 OS를 처리해요. 수동 설치는 재현성을 잃고, --ignore-installed는 플랫폼 조건과 무관해요.",
        "A requirement with an environment marker is installed only where the condition holds, so one file serves both OSes. Manual installs lose reproducibility, and --ignore-installed has nothing to do with platform conditions."
      ],
      "concept": "environment-markers",
      "reference": "https://packaging.python.org/en/latest/specifications/dependency-specifiers/"
    },
    {
      "prompt": [
        "CI 스크립트가 venv 밖에서 실행되면 즉시 실패해야 해요. venv의 python을 경로로 직접 실행하는 경우(활성화 없음)도 통과해야 해요. 어떤 검사를 쓰나요?",
        "A CI script must fail fast outside a venv, but must pass when the venv's python is run by path without activation. Which check?"
      ],
      "choices": [
        [
          "sys.prefix != sys.base_prefix",
          "sys.prefix != sys.base_prefix"
        ],
        [
          "환경 변수 VIRTUAL_ENV가 있는지",
          "Whether the VIRTUAL_ENV environment variable is set"
        ],
        [
          "PATH에서 pip을 찾을 수 있는지",
          "Whether pip is found on PATH"
        ],
        [
          "현재 디렉터리에 .venv 폴더가 있는지",
          "Whether a .venv folder exists in the current directory"
        ]
      ],
      "explanation": [
        "venv 안에서 실행 중이면 sys.prefix가 venv를, sys.base_prefix가 기반 Python을 가리켜 둘이 달라요. VIRTUAL_ENV는 activate가 설정하므로 경로로 직접 실행하면 없어 오탐이 나요. .venv 폴더나 pip 존재는 실제로 쓰는 인터프리터를 증명하지 않아요.",
        "Inside a venv, sys.prefix points to the venv and sys.base_prefix to the base Python, so they differ. VIRTUAL_ENV is set by activate and is missing when running by path, causing a false failure. A .venv folder or pip on PATH does not prove which interpreter is running."
      ],
      "concept": "detect-venv-prefix",
      "reference": "https://docs.python.org/3/library/sys.html#sys.base_prefix"
    },
    {
      "prompt": [
        "테스트에는 pytest가 필요하지만 운영 이미지에는 없어야 하고, 운영 의존성 목록은 한 곳에서만 관리하고 싶어요. 계획과 검증은?",
        "Tests need pytest, but the production image must not contain it, and prod dependencies should be listed in one place only. Plan and check?"
      ],
      "choices": [
        [
          "requirements-dev.txt에 -r requirements.txt와 pytest를 두고, 운영은 requirements.txt만 설치한 뒤 python -m pip show pytest가 실패하는지 확인한다",
          "Put -r requirements.txt plus pytest in requirements-dev.txt, install only requirements.txt in prod, and confirm python -m pip show pytest fails there"
        ],
        [
          "requirements.txt에 pytest를 넣고 # dev only 주석을 단다",
          "Put pytest in requirements.txt with a # dev only comment"
        ],
        [
          "전부 설치한 뒤 배포 직전에 pytest를 제거한다",
          "Install everything, then uninstall pytest just before deploy"
        ],
        [
          "운영 서버에 pytest를 전역 설치해 둔다",
          "Install pytest globally on the production server"
        ]
      ],
      "explanation": [
        "requirements 파일은 -r로 다른 파일을 포함할 수 있어서, 운영 목록을 중복 없이 재사용해요. 주석은 설치를 막지 않아요. 설치 후 제거하면 pytest가 끌어온 의존성이 남을 수 있어요. pip show 실패로 운영 환경에 없음을 확인해요.",
        "A requirements file can include another with -r, so the prod list is reused without duplication. A comment does not stop installation. Uninstalling afterwards can leave pytest's own dependencies behind. A failing pip show confirms it is absent from prod."
      ],
      "concept": "dev-prod-requirements-split",
      "reference": "https://pip.pypa.io/en/stable/reference/requirements-file-format/"
    }
  ]
} satisfies AuthoredLesson;
