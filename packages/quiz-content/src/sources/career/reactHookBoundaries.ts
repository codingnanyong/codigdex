import type { QuizQuestion } from "@codigdex/game-core/domain/chapters/types";
import { question } from "../question";

const questions = [
  question(
    [
      "시계 로직을 custom Hook으로 옮긴 뒤 화면 재진입마다 타이머가 늘어난다. 검증할 수명 경계는?",
      "After extracting a clock into a custom Hook, timers multiply on screen reentry. Which lifetime boundary should be checked?"
    ],
    [
      [
        "Effect의 타이머 setup과 cleanup 및 재마운트 검사",
        "Timer setup/cleanup in the Effect and remount checks"
      ],
      [
        "use 접두사만 다른 이름으로 변경",
        "Only rename the use prefix"
      ],
      [
        "렌더마다 타이머를 추가하고 유지",
        "Add and retain a timer on every render"
      ],
      [
        "전역 타이머를 화면 수만큼 무조건 추가",
        "Unconditionally add a global timer per screen"
      ]
    ],
    0,
    [
      "로직을 옮겨도 외부 구독의 수명은 대칭적인 정리가 필요합니다. 화면 재진입 후 활성 타이머 수를 확인합니다.",
      "Extracting logic does not remove subscription-lifetime obligations. Verify active timer counts after remounts."
    ]
  ),
  question(
    [
      "조건에 따라 useState 호출을 건너뛴다. 일반 훅에 대한 수정은?\n\nDo not apply the special use API exceptions to useState.",
      "A conditional skips a useState call. Which fix follows ordinary Hook rules?\n\nDo not apply the special use API exceptions to useState."
    ],
    [
      [
        "최상위 고정 호출 후 조건을 로직 안에서 처리",
        "Keep top-level calls fixed and put conditions inside the logic"
      ],
      [
        "이름만 useSomething으로 변경",
        "Only rename it useSomething"
      ],
      [
        "조건마다 훅 순서를 바꿈",
        "Change Hook order for each condition"
      ],
      [
        "반복문에서 필요한 횟수 호출",
        "Call it a variable number of times in a loop"
      ]
    ],
    0,
    [
      "useState 등 일반 훅의 호출 순서는 안정적으로 유지해야 합니다.",
      "Ordinary Hooks such as useState require stable call order."
    ]
  ),
  question(
    [
      "roomId는 같은데 렌더마다 Effect가 재연결된다. deps=[options]이고 options={roomId}를 렌더마다 만든다. 수정은?",
      "roomId is unchanged but an Effect reconnects each render. deps=[options], with options={roomId} recreated during render. Which fix fits?"
    ],
    [
      [
        "Effect 안에서 options를 만들고 roomId를 의존성으로 사용",
        "Construct options inside the Effect and depend on roomId"
      ],
      [
        "의존성을 []로 바꾸고 roomId 전환 무시",
        "Use [] and ignore roomId changes"
      ],
      [
        "매 렌더 임의 key로 remount",
        "Remount with a random key every render"
      ],
      [
        "cleanup을 삭제해 연결 누적",
        "Remove cleanup and accumulate connections"
      ]
    ],
    0,
    [
      "객체 참조가 매번 달라 의존성이 바뀝니다. Effect 내부에서 만들면 실제 반응형 값인 roomId를 기준으로 동기화할 수 있습니다.",
      "A new object reference changes the dependency each render. Construct it inside the Effect and synchronize on the actual reactive roomId."
    ]
  ),
  question(
    [
      "렌더 중 외부 연결을 만들자 버려진 렌더도 연결을 남긴다. 적절한 경계는?\n\nConnection must track roomId and be released.",
      "Creating an external connection during render leaves one from an abandoned render. Which boundary fits?\n\nConnection must track roomId and be released."
    ],
    [
      [
        "Effect setup과 대응 cleanup·정확한 의존성",
        "Effect setup, matching cleanup, correct dependencies"
      ],
      [
        "useMemo의 영구 부작용",
        "Permanent side effects inside useMemo"
      ],
      [
        "모듈 전역 하나로 모든 room 공유",
        "One global connection for every room"
      ],
      [
        "렌더마다 cleanup 없이 연결",
        "Connect on every render without cleanup"
      ]
    ],
    0,
    [
      "외부 시스템 동기화는 Effect에서 수명과 정리를 관리합니다.",
      "Manage external synchronization lifetime and cleanup in an Effect."
    ]
  ),
  question(
    [
      "빈 의존성 Effect가 개발 Strict Mode에서 setup,cleanup,setup을 기록했다. 판단은?\n\nProduction lifecycle must still support real remounts.",
      "An empty-dependency Effect logs setup,cleanup,setup in development Strict Mode. What follows?\n\nProduction lifecycle must still support real remounts."
    ],
    [
      [
        "개발 점검이며 대칭 cleanup과 재마운트 안전성 확인",
        "It is a development check; verify symmetric cleanup and remount safety"
      ],
      [
        "빈 배열이면 불가능하므로 React 오류",
        "Impossible with empty deps; React bug"
      ],
      [
        "cleanup 제거하면 정확",
        "Removing cleanup is correct"
      ],
      [
        "개발 기록이 운영에서도 항상 두 번",
        "Production always runs exactly twice too"
      ]
    ],
    0,
    [
      "Strict Mode의 추가 점검과 실제 재마운트를 구분하되 모두 정리가 안전해야 합니다.",
      "Distinguish the extra development check from real remounts; both need safe cleanup."
    ]
  ),
  question(
    [
      "roomId가 A에서 B로 바뀌고 컴포넌트가 언마운트됐다. 정리 순서는?\n\nEffect opens connection for roomId; dependencies=[roomId]; cleanup closes that connection.",
      "roomId changes A to B, then the component unmounts. Which cleanup sequence fits?\n\nEffect opens connection for roomId; dependencies=[roomId]; cleanup closes that connection."
    ],
    [
      [
        "A cleanup·B setup·B cleanup",
        "Cleanup A, setup B, cleanup B"
      ],
      [
        "B setup만",
        "Only setup B"
      ],
      [
        "언마운트에서 A만 cleanup",
        "Only cleanup A at unmount"
      ],
      [
        "매 렌더 두 연결 모두 유지",
        "Keep both connections on every render"
      ]
    ],
    0,
    [
      "의존성 변경 전 이전 setup을 정리하고 언마운트 때 현재 setup도 정리합니다.",
      "Clean the previous setup before changed-dependency setup, then clean current setup on unmount."
    ]
  ),
  question(
    [
      "Effect가 roomId를 읽지만 []다. A에서 B로 바꿔도 연결은 A다. 수정·검증은?\n\nConnection must follow the selected room.",
      "An Effect reads roomId with []. Switching A to B keeps connection A. What fixes and verifies it?\n\nConnection must follow the selected room."
    ],
    [
      [
        "roomId 의존성·이전 연결 정리·전환 테스트",
        "roomId dependency, old-connection cleanup, transition test"
      ],
      [
        "의존성 lint만 끄기",
        "Only disable dependency lint"
      ],
      [
        "빈 배열이면 항상 최신 값이라고 가정",
        "Assume [] always reads latest values"
      ],
      [
        "key를 매초 random으로 변경",
        "Randomize key every second"
      ]
    ],
    0,
    [
      "읽는 반응형 의존성을 포함하고 전환 중 이전 구독을 정리합니다.",
      "Include the reactive dependency and clean up the old subscription on transition."
    ]
  ),
  question(
    [
      "useMemo 캐시가 사라지면 결제 ID가 바뀐다. 정확성 설계는?\n\nID must remain a durable operation identity; cache retention is not guaranteed.",
      "A payment ID changes if useMemo's cache is discarded. What should change?\n\nID must remain a durable operation identity; cache retention is not guaranteed."
    ],
    [
      [
        "정확성에 필요한 ID를 명시적 상태·영속 요청 식별로 관리",
        "Manage required identity through explicit state/durable operation identity"
      ],
      [
        "useMemo는 영구 저장소라고 가정",
        "Assume useMemo is permanent storage"
      ],
      [
        "deps를 빈 배열로 하면 영구 보장",
        "Assume [] guarantees permanent retention"
      ],
      [
        "memo를 중첩하면 영속 보장",
        "Nest memo to guarantee durability"
      ]
    ],
    0,
    [
      "useMemo는 성능 최적화이며 정확성의 영속 저장 경계가 아닙니다.",
      "useMemo is an optimization, not a durable correctness boundary."
    ]
  ),
  question(
    [
      "ref.current를 클릭에서 늘렸지만 화면은 그대로다. 값 변경 즉시 표시하려면?\n\nThe counter is displayed in JSX; no other update triggers a render.",
      "A click increments ref.current but the view stays unchanged. How can changes render immediately?\n\nThe counter is displayed in JSX; no other update triggers a render."
    ],
    [
      [
        "표시 값을 state로 관리",
        "Use state for the displayed value"
      ],
      [
        "ref가 항상 렌더한다고 가정",
        "Assume refs always trigger rendering"
      ],
      [
        "DOM을 렌더 중 직접 변경",
        "Mutate DOM during render"
      ],
      [
        "effect deps에 ref.current만 추가",
        "Only add ref.current to effect deps"
      ]
    ],
    0,
    [
      "ref 변경은 렌더를 요청하지 않으므로 화면 값은 state를 사용합니다.",
      "Ref mutation does not request rendering; use state for displayed values."
    ]
  ),
  question(
    [
      "같은 custom Hook 호출 두 개 중 하나의 초안만 바뀐다. 단일 초안을 공유해야 한다면?\n\nHook code reused; each call owns independent useState.",
      "Only one of two custom-Hook drafts changes. A single shared draft is required. What design fits?\n\nHook code reused; each call owns independent useState."
    ],
    [
      [
        "공통 상태를 올리고 값·변경 함수를 전달",
        "Lift shared state and pass value/update functions"
      ],
      [
        "같은 Hook을 한 번 더 호출",
        "Call the same Hook once more"
      ],
      [
        "함수 이름만 같게 함",
        "Only use the same function name"
      ],
      [
        "useMemo로 두 state를 자동 합침",
        "Use useMemo to automatically merge states"
      ]
    ],
    0,
    [
      "로직 재사용은 공유 상태 소유권을 대신하지 않습니다.",
      "Logic reuse does not establish shared state ownership."
    ]
  )
] satisfies readonly QuizQuestion[];

export default questions;
