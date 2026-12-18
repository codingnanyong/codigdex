import type { QuizQuestion } from "@codigdex/game-core/domain/chapters/types";
import { question } from "../question";

const questions = [
  question(
    [
      "필터·재정렬 뒤에도 편집 초안이 같은 작업에 남아야 한다. key 설계와 검증은?\n\nTasks have stable IDs and duplicate titles; each row owns draft state.",
      "Draft edits must stay with the same task after filtering and reordering. Which key design and test fit?\n\nTasks have stable IDs and duplicate titles; each row owns draft state."
    ],
    [
      [
        "ID key로 삽입·삭제·재정렬 전후 초안 소유권 검사",
        "Use ID keys and verify draft ownership across insert/delete/reorder"
      ],
      [
        "인덱스 key로 최초 화면만 검사",
        "Use index keys and test only initial render"
      ],
      [
        "제목 key로 DOM 개수만 검사",
        "Use title keys and test node count only"
      ],
      [
        "매 렌더 random key로 값 초기화",
        "Use random keys each render to reset values"
      ]
    ],
    0,
    [
      "형제 사이에서 안정적인 ID가 항목과 상태를 연결합니다. 목록 변화 후 실제 초안의 소유권을 검사합니다.",
      "Stable sibling IDs connect items to state; verify actual draft ownership after list changes."
    ]
  ),
  question(
    [
      "서버 저장 전 임시 작업의 ID가 바뀐다. 저장 응답 때 초안이 사라지지 않으려면?\n\nTemporary UI ID U; server ID S; row should remain the same editing instance.",
      "A temporary task receives a server ID on save. How can its draft avoid resetting at that transition?\n\nTemporary UI ID U; server ID S; row should remain the same editing instance."
    ],
    [
      [
        "수명 동안 안정적인 UI key와 서버 ID 매핑 유지",
        "Keep a stable UI key for its lifetime and map the server ID"
      ],
      [
        "응답마다 random key 발급",
        "Generate a random key on every response"
      ],
      [
        "저장 시 key를 U에서 S로 반드시 변경",
        "Always change the key from U to S on save"
      ],
      [
        "현재 인덱스로 key 교체",
        "Replace its key with its current index"
      ]
    ],
    0,
    [
      "key 변경은 새 인스턴스로 해석될 수 있습니다. 데이터 ID 전환과 UI 인스턴스 식별을 구분합니다.",
      "A key change can create a new instance; distinguish server identity transition from UI instance identity."
    ]
  ),
  question(
    [
      "인덱스 key의 두 행이 [A,B]에서 [B,A]로 바뀐다. 초기 ID를 useState로 기억한다면 결과와 수정은?\n\nRow renders currentId:initialId; initial state created once per mounted row.",
      "Index-keyed rows reorder from [A,B] to [B,A]. Each remembers its initial ID in useState. Which result and fix fit?\n\nRow renders currentId:initialId; initial state created once per mounted row."
    ],
    [
      [
        "B:A,A:B이며 ID key로 항목 정체성 보존",
        "B:A,A:B; preserve item identity with ID keys"
      ],
      [
        "B:B,A:A이므로 수정 불필요",
        "B:B,A:A; no fix needed"
      ],
      [
        "항상 모든 state 자동 초기화",
        "All state always resets"
      ],
      [
        "렌더 자체가 금지",
        "Rendering is prohibited"
      ]
    ],
    0,
    [
      "인덱스 key는 위치 인스턴스를 재사용하므로 상태가 다른 작업에 붙을 수 있습니다.",
      "Index keys reuse positional instances and can attach state to another task."
    ]
  ),
  question(
    [
      "부모의 시계가 1초마다 갱신될 때 입력이 초기화된다. row key=Math.random()이다. 우선 수정은?\n\nThe same item and component type should retain local input state.",
      "An input resets on the parent's one-second clock updates. Row key is Math.random(). What first?\n\nThe same item and component type should retain local input state."
    ],
    [
      [
        "안정 key로 바꾸고 시계 갱신 중 입력 유지 검사",
        "Use a stable key and test input preservation during clock updates"
      ],
      [
        "memo만 추가하고 random key 유지",
        "Add memo but retain random keys"
      ],
      [
        "모든 입력을 매초 서버 저장",
        "Save all input to server every second"
      ],
      [
        "effect에서 매초 초안 초기화",
        "Reset drafts every second in an effect"
      ]
    ],
    0,
    [
      "새 key는 remount를 유발해 state를 초기화합니다. memo로 새 정체성을 유지할 수는 없습니다.",
      "New keys remount and reset state; memo cannot preserve identity across a new key."
    ]
  ),
  question(
    [
      "수신자 전환 때 이전 초안은 지워야 하고 같은 수신자 rerender에는 남아야 한다. 선택은?\n\nChat owns local draft; stable recipient ID exists.",
      "Switching recipients must reset a draft, but rerendering the same recipient must preserve it. Which choice fits?\n\nChat owns local draft; stable recipient ID exists."
    ],
    [
      [
        "Chat key=recipientId와 전환/동일 대상 검사",
        "Chat key=recipientId; test switching and same-recipient rerenders"
      ],
      [
        "key=Date.now()로 매 렌더 초기화",
        "Use Date.now() to reset every render"
      ],
      [
        "key 고정으로 모든 대상 초안 공유",
        "Use one key to share drafts across recipients"
      ],
      [
        "배열 인덱스로 수신자 식별",
        "Identify recipients by array index"
      ]
    ],
    0,
    [
      "의도적인 대상별 key 경계가 필요한 전환에서만 내부 상태를 재설정합니다.",
      "A deliberate recipient-key boundary resets local state only when that identity changes."
    ]
  ),
  question(
    [
      "map이 Fragment를 반환한다. 내부 Row에만 key를 줬다. 다중 노드 순서를 안정화할 수정은?\n\nEach item renders <Fragment><Row/><Help/></Fragment> as one mapped sibling.",
      "map returns a Fragment with a key only on its inner Row. How should multi-node groups be identified?\n\nEach item renders <Fragment><Row/><Help/></Fragment> as one mapped sibling."
    ],
    [
      [
        "직접 반환하는 Fragment에 item.id key",
        "Put item.id key on the directly mapped Fragment"
      ],
      [
        "Help에만 index key",
        "Put only an index key on Help"
      ],
      [
        "부모 div 하나에 전체 목록 key",
        "Put a whole-list key on the parent div"
      ],
      [
        "Row 내부 span에 random key",
        "Put a random key on Row's inner span"
      ]
    ],
    0,
    [
      "React가 비교하는 직접 형제 단위에 key를 둬야 합니다.",
      "Keys belong on the directly compared mapped siblings."
    ]
  ),
  question(
    [
      "같은 key인데 div를 section으로 바꾸자 하위 입력 state가 초기화됐다. 원인과 검증은?\n\nDifferent root element types; subtree is replaced.",
      "A subtree loses input state when div becomes section despite the same key. Which explanation and test fit?\n\nDifferent root element types; subtree is replaced."
    ],
    [
      [
        "매칭은 type·위치·key에 의존하므로 타입 변경 경계 검사",
        "Matching depends on type, position, key; test the type-change boundary"
      ],
      [
        "key만 같으면 모든 후손 영구 보존",
        "Same key preserves all descendants forever"
      ],
      [
        "DOM text가 같으면 state 자동 복구",
        "Same DOM text restores state"
      ],
      [
        "key는 DB 상태도 복원",
        "Keys restore database state"
      ]
    ],
    0,
    [
      "key만으로 모든 구조 변경의 상태를 보존하지 않습니다. 같은 트리 위치의 타입도 중요합니다.",
      "Keys alone do not preserve state through every structural change; type at a tree position matters too."
    ]
  ),
  question(
    [
      "memo 자식이 매번 재렌더된다. 함수 prop은 매번 새로 만들지만 다른 props는 안정적이다. 타당한 다음 단계는?\n\nReact Compiler off; measured child cost is high; default memo comparison.",
      "A memo child rerenders; its function prop is recreated while other props are stable. What next?\n\nReact Compiler off; measured child cost is high; default memo comparison."
    ],
    [
      [
        "함수 참조 변화를 확인하고 필요한 안정화 후 재측정",
        "Inspect changing function identity, stabilize if useful, then remeasure"
      ],
      [
        "memo면 state/context도 모두 차단된다고 가정",
        "Assume memo blocks all state/context updates"
      ],
      [
        "무조건 deep compare 모든 props",
        "Deep-compare all props unconditionally"
      ],
      [
        "모든 local state 제거",
        "Remove all local state"
      ]
    ],
    0,
    [
      "memo 기본 비교는 prop별 Object.is입니다. 안정화의 이득을 측정하고 필요한 의존성을 유지합니다.",
      "Default memo compares props with Object.is; measure stabilization benefits and preserve correct dependencies."
    ]
  ),
  question(
    [
      "최적화 후보 중 p95 렌더 지연 40ms 이하와 메모리 20MiB 이하를 만족하는 것은?\n\nA: 35 ms / 12 MiB\nB: 25 ms / 35 MiB\nC: 55 ms / 4 MiB\nD: 42 ms / 10 MiB",
      "Which optimization meets p95 render latency <=40 ms and extra memory <=20 MiB?\n\nA: 35 ms / 12 MiB\nB: 25 ms / 35 MiB\nC: 55 ms / 4 MiB\nD: 42 ms / 10 MiB"
    ],
    [
      [
        "A",
        "A"
      ],
      [
        "B",
        "B"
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
    0,
    [
      "A만 시간과 메모리 조건을 함께 만족합니다. 메모이제이션의 비용도 포함해 판단합니다.",
      "Only A meets both limits; include memoization's memory and comparison costs."
    ]
  ),
  question(
    [
      "필터 목록 입력 지연을 줄였다고 주장한다. 배포 전 필요한 증거는?\n\nTarget p95 <=50 ms; draft-state ownership and displayed results must remain correct.",
      "An optimization claims to reduce input lag in a filtered list. What evidence is needed?\n\nTarget p95 <=50 ms; draft-state ownership and displayed results must remain correct."
    ],
    [
      [
        "동일 부하 전후 프로파일·입력 p95·재정렬 정확성 검사",
        "Matched-load profiles, input p95, and reorder-correctness checks"
      ],
      [
        "렌더 횟수 감소만 확인",
        "Check only lower render count"
      ],
      [
        "파일 줄 수 감소만 확인",
        "Check only fewer source lines"
      ],
      [
        "모든 항목에 random key 적용",
        "Apply random keys to all items"
      ]
    ],
    0,
    [
      "병목 측정 후 변경하고 성능 목표와 동작 회귀를 함께 검증합니다.",
      "Measure the bottleneck, change it, then verify performance targets and behavior."
    ]
  )
] satisfies readonly QuizQuestion[];

export default questions;
