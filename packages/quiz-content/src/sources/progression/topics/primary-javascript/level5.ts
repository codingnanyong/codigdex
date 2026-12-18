import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "동시성 한도, 시간 제한, 오류 처리, 취소 같은 여러 제약을 함께 저울질해 실행 가능한 async/await 계획과 검증 방법을 고르세요.",
    "Weigh concurrency limits, deadlines, error handling, and cancellation together to pick an actionable async/await plan and a way to verify it."
  ],
  "example": "const results = [];\nfor (let i = 0; i < ids.length; i += 5) {\n  const batch = ids.slice(i, i + 5).map(fetchItem);\n  results.push(...(await Promise.allSettled(batch)));\n}",
  "questions": [
    {
      "prompt": [
        "독립 API 호출 20개가 각각 약 1초 걸립니다. 서버 동시 요청 한도는 5, 전체 6초 안에 끝나야 하고, 일부 실패도 결과에 남겨야 합니다. 맞는 계획은?",
        "20 independent API calls take about 1s each. The server allows 5 concurrent requests, the whole job must finish within 6s, and partial failures must be reported. Which plan fits?"
      ],
      "choices": [
        [
          "5개씩 Promise.allSettled로 처리하고, 동시 요청 수가 5를 넘지 않는지와 강제 실패가 결과에 남는지 테스트한다",
          "Run batches of 5 with Promise.allSettled; test that in-flight never exceeds 5 and a forced failure shows up in the results"
        ],
        [
          "20개를 한 번에 Promise.all로 보낸다",
          "Send all 20 at once with Promise.all"
        ],
        [
          "for...of 안에서 하나씩 await한다",
          "await them one by one in a for...of loop"
        ],
        [
          "5개씩 Promise.all로 처리한다",
          "Run batches of 5 with Promise.all"
        ]
      ],
      "explanation": [
        "5개씩 4묶음이면 약 4초로 시간 제한과 동시 한도를 모두 지킵니다. 한 번에 20개는 동시 한도를 넘고, 순차 처리는 약 20초가 걸립니다. 묶음 안에서 Promise.all을 쓰면 실패 하나가 그 묶음의 결과를 모두 잃게 합니다.",
        "Four batches of 5 take about 4s and respect both the deadline and the limit. Twenty at once exceeds the limit, sequential processing takes about 20s, and Promise.all inside a batch loses that batch's results on a single failure."
      ],
      "concept": "bounded-concurrency",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled"
    },
    {
      "prompt": [
        "fetch 요청이 3초를 넘으면 포기하고, 네트워크 요청 자체도 멈춰 자원을 풀어야 합니다. 어떤 계획이 맞나요?",
        "A fetch must be abandoned after 3s, and the network request itself must stop to free resources. Which plan fits?"
      ],
      "choices": [
        [
          "AbortController의 signal을 fetch에 넘기고 3초 타이머에서 abort()하며, 성공 시 타이머를 지우고 abort 오류를 처리하는지 테스트한다",
          "Pass an AbortController signal to fetch, call abort() from a 3s timer, clear the timer on success, and test that the abort error is handled"
        ],
        [
          "Promise.race로 fetch와 3초 후 거부되는 Promise를 경쟁시킨다",
          "Race fetch against a Promise that rejects after 3s"
        ],
        [
          "await 앞에 setTimeout을 넣어 3초를 기다린다",
          "Put a 3s setTimeout before the await"
        ],
        [
          "try/catch로 감싸 3초 뒤 오류를 무시한다",
          "Wrap it in try/catch and ignore errors after 3s"
        ]
      ],
      "explanation": [
        "race는 호출자에게만 거부를 돌려줄 뿐 fetch를 멈추지 못해 요청이 계속 자원을 씁니다. signal을 연결해 abort()해야 실제 요청이 중단되고 fetch가 거부됩니다.",
        "race only rejects for the caller; it cannot stop the fetch, which keeps using resources. Wiring a signal and calling abort() actually cancels the request and rejects the fetch."
      ],
      "concept": "abort-timeout",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/AbortController"
    },
    {
      "prompt": [
        "`async function load() { try { return fetchData(); } catch { return fallback; } }` 에서 fetchData가 거부되면 fallback을 돌려줘야 합니다. 맞는 수정과 검증은?",
        "In `async function load() { try { return fetchData(); } catch { return fallback; } }`, a rejection from fetchData should return fallback. Which fix and check fit?"
      ],
      "choices": [
        [
          "return await fetchData()로 바꾸고, 거부하는 mock으로 load()가 fallback으로 이행되는지 확인한다",
          "Change it to return await fetchData() and confirm with a rejecting mock that load() fulfills with fallback"
        ],
        [
          "지금 코드로 충분하다; catch가 거부를 잡는다",
          "The current code is fine; catch already handles the rejection"
        ],
        [
          "catch 안에서 throw하도록 바꾼다",
          "Make catch rethrow"
        ],
        [
          "fetchData()를 try 밖으로 옮긴다",
          "Move fetchData() outside the try"
        ]
      ],
      "explanation": [
        "await 없이 Promise를 반환하면 try 블록은 예외 없이 끝납니다. 거부는 호출자에게 그대로 전달되고 catch는 실행되지 않습니다. try 안에서 await해야 catch가 거부를 잡습니다.",
        "Returning the Promise without await finishes the try block with no exception; the rejection goes straight to the caller and catch never runs. Awaiting inside the try lets catch see it."
      ],
      "concept": "return-await-try",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await"
    },
    {
      "prompt": [
        "getUser(id)=200ms, getSettings(id)=300ms(id만 필요), getOrders(user.accountId)=200ms입니다. 모든 Promise를 await해 오류를 놓치지 않으면서 가장 빠른 계획은?",
        "getUser(id) takes 200ms, getSettings(id) 300ms (needs only id), and getOrders(user.accountId) 200ms. Which plan is fastest while awaiting every Promise so no error is lost?"
      ],
      "choices": [
        [
          "[user, settings]를 Promise.all로 기다린 뒤 getOrders를 await한다(약 500ms)",
          "Await Promise.all for [user, settings], then await getOrders (about 500ms)"
        ],
        [
          "세 함수를 차례로 await한다(약 700ms)",
          "Await all three in sequence (about 700ms)"
        ],
        [
          "세 함수를 한 Promise.all에 넣는다",
          "Put all three in a single Promise.all"
        ],
        [
          "getSettings는 await하지 않고 실행만 해 둔다",
          "Start getSettings without ever awaiting it"
        ]
      ],
      "explanation": [
        "getOrders는 user의 결과가 있어야 하므로 같은 Promise.all에 넣을 수 없습니다. await하지 않은 getSettings는 거부되어도 처리되지 않고, 결과도 받을 수 없습니다. 독립된 두 호출을 함께 기다리면 300 + 200ms로 순차보다 빠릅니다.",
        "getOrders needs user's result, so it cannot join the same Promise.all, and an unawaited getSettings leaves its rejection unhandled and its value unused. Awaiting the two independent calls together takes 300 + 200ms, faster than sequential."
      ],
      "concept": "dependency-parallelism",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all"
    },
    {
      "prompt": [
        "멱등 GET 요청이 가끔 503을 반환합니다. 최대 3번 시도하되 400 같은 클라이언트 오류는 재시도하면 안 됩니다. 맞는 계획은?",
        "An idempotent GET sometimes returns 503. Try at most 3 times, but never retry client errors such as 400. Which plan fits?"
      ],
      "choices": [
        [
          "await 루프에서 5xx와 네트워크 오류만 점점 긴 지연 후 재시도하고, mock 503→503→200과 400(1회 호출)으로 검증한다",
          "In an await loop, retry only 5xx and network errors with growing delays; verify with mocks 503→503→200 and 400 (one call)"
        ],
        [
          "오류가 나면 성공할 때까지 무한히 즉시 재시도한다",
          "Retry immediately and forever until it succeeds"
        ],
        [
          "같은 요청 3개를 Promise.all로 동시에 보낸다",
          "Send three copies at once with Promise.all"
        ],
        [
          "모든 상태 코드를 동일하게 3번 재시도한다",
          "Retry every status code three times the same way"
        ]
      ],
      "explanation": [
        "503은 일시적 오류라 재시도할 가치가 있지만, 400은 같은 요청을 다시 보내도 실패합니다. 지연 없이 무한 재시도하면 서버 부하가 커지고, 동시 복제 요청은 시도 횟수 한도를 무시합니다.",
        "503 is temporary and worth retrying, but a 400 will fail again with the same request. Unbounded immediate retries add load, and concurrent copies ignore the attempt limit."
      ],
      "concept": "retry-policy",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/503"
    },
    {
      "prompt": [
        "`async function crunch(data) { for (...) heavyMath(); }` 가 실행되는 동안 브라우저 입력이 몇 초씩 멈춥니다. heavyMath는 동기 CPU 계산입니다. 맞는 계획은?",
        "While `async function crunch(data) { for (...) heavyMath(); }` runs, browser input freezes for seconds. heavyMath is synchronous CPU work. Which plan fits?"
      ],
      "choices": [
        [
          "계산을 Web Worker로 옮기고 postMessage로 결과를 받아, 처리 중에도 입력이 반응하는지 확인한다",
          "Move the work into a Web Worker, get results via postMessage, and confirm input stays responsive during processing"
        ],
        [
          "루프 앞에 await를 하나 추가한다",
          "Add one await before the loop"
        ],
        [
          "함수가 이미 async라서 문제가 없다",
          "It is already async, so there is no problem"
        ],
        [
          "heavyMath 호출을 Promise.all로 감싸 여러 스레드에 나눈다",
          "Wrap heavyMath calls in Promise.all to spread them across threads"
        ]
      ],
      "explanation": [
        "async와 Promise는 CPU 작업을 다른 스레드로 옮기지 않습니다. 동기 루프는 여전히 메인 스레드를 점유합니다. 메인 스레드를 비우려면 Worker로 옮기거나 작업을 잘게 나눠 중간에 제어를 넘겨야 합니다.",
        "async and Promises do not move CPU work to another thread; the synchronous loop still occupies the main thread. Use a Worker, or split the work and yield between chunks."
      ],
      "concept": "cpu-bound-worker",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Using_web_workers"
    },
    {
      "prompt": [
        "검색창 입력마다 요청을 보내는데, 늦게 도착한 옛 검색어의 응답이 최신 결과를 덮어씁니다. 맞는 계획은?",
        "Each keystroke sends a search request, and a late response for an old query overwrites the newest results. Which plan fits?"
      ],
      "choices": [
        [
          "새 입력 시 이전 요청을 AbortController로 abort하고, 옛 응답을 일부러 늦춘 테스트로 화면에 최신 결과만 남는지 확인한다",
          "On each new input, abort the previous request with AbortController; test with a delayed old response that only the newest results remain"
        ],
        [
          "디바운스만 적용한다",
          "Only add a debounce"
        ],
        [
          "Promise.race로 요청을 경쟁시킨다",
          "Race the requests with Promise.race"
        ],
        [
          "요청을 큐에 넣어 하나씩 await한다",
          "Queue the requests and await them one at a time"
        ]
      ],
      "explanation": [
        "디바운스는 요청 수를 줄일 뿐, 이미 보낸 요청의 응답 순서는 보장하지 않습니다. 순차 큐는 정확하지만 느립니다. 이전 요청을 취소하면(또는 최신 요청 id만 반영하면) 경쟁 상태가 사라집니다.",
        "Debounce reduces requests but cannot order responses already in flight, and a sequential queue is correct but slow. Cancelling stale requests (or applying only the latest request id) removes the race."
      ],
      "concept": "stale-response-race",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/API/AbortController"
    },
    {
      "prompt": [
        "Node 서버에서 sendAnalytics()가 Promise를 반환합니다. 응답 시간을 늘리면 안 되지만 실패는 기록해야 합니다. 맞는 처리와 검증은?",
        "On a Node server, sendAnalytics() returns a Promise. It must not add response latency, but failures must be logged. Which handling and check fit?"
      ],
      "choices": [
        [
          "await 없이 sendAnalytics().catch(logError)로 호출하고, 강제 거부 시 로그가 남고 unhandledRejection이 없는지 확인한다",
          "Call sendAnalytics().catch(logError) without await; force a rejection and check it is logged with no unhandledRejection"
        ],
        [
          "응답 전에 await sendAnalytics()를 한다",
          "await sendAnalytics() before responding"
        ],
        [
          "catch 없이 sendAnalytics()만 호출한다",
          "Call sendAnalytics() with no catch"
        ],
        [
          "await 없이 try { sendAnalytics(); } catch {} 로 감싼다",
          "Wrap it as try { sendAnalytics(); } catch {} without await"
        ]
      ],
      "explanation": [
        "await하면 응답이 늦어집니다. catch 없이 호출하면 처리되지 않은 거부가 생기고, 최근 Node 기본 설정에서는 프로세스가 종료될 수 있습니다. await 없는 try/catch는 비동기 거부를 잡지 못합니다.",
        "Awaiting adds latency. With no catch, the rejection goes unhandled, which recent Node versions treat as fatal by default. A try/catch without await cannot catch an async rejection."
      ],
      "concept": "fire-and-forget-errors",
      "reference": "https://nodejs.org/api/process.html#event-unhandledrejection"
    },
    {
      "prompt": [
        "같은 파일을 가진 미러 3곳 중 가장 먼저 성공한 곳의 응답을 쓰고, 모두 실패할 때만 오류를 내야 합니다. 느린 미러를 기다리면 안 됩니다. 맞는 계획은?",
        "Three mirrors serve the same file. Use the first successful response, error only if all fail, and do not wait for slow mirrors. Which plan fits?"
      ],
      "choices": [
        [
          "Promise.any로 첫 성공을 받고 AggregateError를 처리하며, 나머지 요청은 abort하고 2곳 실패 mock으로 검증한다",
          "Use Promise.any for the first success, handle AggregateError, abort the rest, and verify with two failing mocks"
        ],
        [
          "Promise.race로 첫 응답을 쓴다",
          "Use the first response via Promise.race"
        ],
        [
          "Promise.all로 모두 받은 뒤 하나를 고른다",
          "Wait for all with Promise.all, then pick one"
        ],
        [
          "Promise.allSettled 후 첫 이행 값을 고른다",
          "Use Promise.allSettled, then pick the first fulfilled value"
        ]
      ],
      "explanation": [
        "race는 가장 빠른 실패에도 확정되어 버립니다. all은 하나만 실패해도 거부되고 가장 느린 미러까지 기다립니다. allSettled도 가장 느린 미러까지 기다립니다. any만 첫 성공에서 바로 끝나고, 모두 실패할 때만 거부합니다.",
        "race settles on the fastest failure too. all rejects on one failure and waits for the slowest mirror, and allSettled also waits for the slowest. Only any finishes at the first success and rejects only when all fail."
      ],
      "concept": "first-success-any",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/any"
    },
    {
      "prompt": [
        "페이지 수를 모르는 API에서 조건에 맞는 첫 항목을 찾으면 더 이상 요청하지 않아야 합니다. 맞는 계획은?",
        "An API has an unknown number of pages. Once the first matching item is found, no more pages should be requested. Which plan fits?"
      ],
      "choices": [
        [
          "페이지를 yield하는 async generator를 for await...of로 돌다가 찾으면 break하고, 요청 횟수를 세어 검증한다",
          "Loop over an async generator that yields pages with for await...of, break when found, and verify by counting requests"
        ],
        [
          "모든 페이지를 Promise.all로 미리 요청한다",
          "Request every page up front with Promise.all"
        ],
        [
          "forEach 안에서 페이지마다 await한다",
          "await each page inside forEach"
        ],
        [
          "재귀 함수에서 await 없이 다음 페이지를 호출한다",
          "Call the next page from a recursive function without await"
        ]
      ],
      "explanation": [
        "for await...of에서 break하면 generator가 종료되어 다음 페이지를 요청하지 않습니다. 페이지 수를 모르니 Promise.all로 미리 요청할 수 없고, forEach는 await를 기다리지 않습니다.",
        "Breaking out of for await...of ends the generator, so no further pages are requested. The page count is unknown, so Promise.all cannot be planned up front, and forEach does not wait for await."
      ],
      "concept": "async-iteration-early-exit",
      "reference": "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for-await...of"
    }
  ]
} satisfies AuthoredLesson;
