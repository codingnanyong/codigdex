import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "여러 제약을 함께 고려해 실행 가능한 MapReduce 설계를 고르고 검증 방법까지 정한다.",
    "Weigh multiple constraints to choose an actionable MapReduce design and its verification."
  ],
  "example": "Plan: map (url,1) -> combiner sum -> 200 reducers\nVerify: Combine output records << Map output records; spot-check totals vs a no-combiner sample run",
  "questions": [
    {
      "prompt": [
        "하루 2 TB 접속 로그에서 URL별 조회 수를 센다. 일부 URL에 트래픽이 몰리고 셔플 네트워크가 병목이다. 계획과 검증은?",
        "Count views per URL in 2 TB of daily logs. Some URLs are very hot and shuffle bandwidth is the bottleneck. Plan and verification?"
      ],
      "choices": [
        [
          "(url,1) 출력 + 합산 Combiner; Combine output records 감소와 표본 합계 일치를 확인",
          "Emit (url,1) with a summing Combiner; verify Combine output records drop and sample totals match"
        ],
        [
          "리듀서 1개로 모아 정확히 센다; 실행 시간만 확인",
          "Use one reducer for exactness; check only runtime"
        ],
        [
          "Combiner 없이 리듀서를 10배 늘린다; 결과는 확인하지 않는다",
          "Skip the Combiner and 10x the reducers; do not check results"
        ],
        [
          "Mapper가 외부 DB 카운터를 직접 증가; DB 값만 확인",
          "Have Mappers increment an external DB counter; check only the DB"
        ]
      ],
      "explanation": [
        "합산은 결합 가능해 Combiner가 핫 URL의 셔플량을 크게 줄인다. 리듀서 1개는 병목이고, 외부 DB 증가는 재시도 시 중복된다.",
        "Summing is combinable, so a Combiner shrinks shuffle for hot URLs. One reducer is a bottleneck, and external increments duplicate on retries."
      ],
      "concept": "plan-combiner-shuffle",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "10억 개 키를 전역 정렬된 출력으로 만들어야 하고 리듀서 하나로는 너무 느리다. 계획과 검증은?",
        "You need globally sorted output for 1 billion keys, and one reducer is too slow. Plan and verification?"
      ],
      "choices": [
        [
          "표본으로 분할점을 정해 TotalOrderPartitioner 사용; part i의 마지막 키 ≤ part i+1의 첫 키 확인",
          "Sample split points and use TotalOrderPartitioner; verify part i's last key ≤ part i+1's first key"
        ],
        [
          "기본 HashPartitioner로 리듀서 100개; 파일을 이어 붙인다",
          "Default HashPartitioner with 100 reducers; concatenate files"
        ],
        [
          "리듀서 0개로 맵 출력 그대로 사용",
          "Use zero reducers and keep map output"
        ],
        [
          "리듀서 1개 유지하고 메모리만 늘림",
          "Keep one reducer and only add memory"
        ]
      ],
      "explanation": [
        "범위 기반 파티셔닝이어야 리듀서 간 순서가 이어진다. 해시 파티셔닝은 파일 내부만 정렬되고, 맵 전용은 정렬 자체가 없다.",
        "Only range partitioning keeps order across reducers. Hash partitioning sorts within files only, and map-only jobs do not sort."
      ],
      "concept": "total-order-sort",
      "reference": "https://hadoop.apache.org/docs/stable/api/org/apache/hadoop/mapreduce/lib/partition/TotalOrderPartitioner.html"
    },
    {
      "prompt": [
        "5 TB 클릭 로그에 50 MB 국가 코드표를 조인한다. 셔플 비용을 줄이면서 누락을 잡아야 한다. 계획은?",
        "Join 5 TB of click logs with a 50 MB country table. Minimize shuffle and still catch missing matches. Plan?"
      ],
      "choices": [
        [
          "코드표를 DistributedCache로 배포해 맵 쪽 조인; 매칭 실패를 Counter로 집계",
          "Ship the table via DistributedCache for a map-side join; count misses with a Counter"
        ],
        [
          "두 데이터 모두 키로 내보내 리듀스 쪽 조인; 검증 생략",
          "Emit both datasets by key for a reduce-side join; skip verification"
        ],
        [
          "Mapper마다 매 레코드에서 코드표 파일을 다시 읽음",
          "Re-read the table file for every record in each Mapper"
        ],
        [
          "코드표를 Counter 값으로 전달",
          "Pass the table through Counter values"
        ]
      ],
      "explanation": [
        "작은 쪽을 각 태스크 메모리에 올리면 5 TB를 셔플하지 않는다. 리듀스 조인도 정답은 내지만 큰 데이터를 통째로 셔플한다.",
        "Loading the small side into each task avoids shuffling 5 TB. A reduce-side join is correct but shuffles the large dataset."
      ],
      "concept": "map-side-join",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "사용자별 이벤트를 시간순으로 읽어 세션을 계산한다. 한 사용자의 이벤트가 메모리에 다 들어가지 않을 수 있다. 설계는?",
        "Compute sessions from each user's events in time order; one user's events may not fit in memory. Design?"
      ],
      "choices": [
        [
          "(user,time) 복합 키 정렬 + user 기준 파티션·그룹 비교기; 시간 역전 없는지 표본 검증",
          "Composite (user,time) key sort with user-based partitioning and grouping comparator; spot-check for time inversions"
        ],
        [
          "user 키로 내보내고 reduce()에서 값을 모두 리스트에 담아 정렬",
          "Emit by user and sort all values in a list inside reduce()"
        ],
        [
          "값이 시간순으로 도착한다고 가정",
          "Assume values already arrive in time order"
        ],
        [
          "time만 키로 써서 전역 정렬",
          "Use time alone as the key for a global sort"
        ]
      ],
      "explanation": [
        "값 순서는 보장되지 않는다. 보조 정렬은 프레임워크 정렬로 시간순을 만들고 스트리밍으로 처리해 메모리 한도를 피한다. time만 키로 쓰면 사용자별 그룹이 깨진다.",
        "Value order is not guaranteed. Secondary sort lets the framework order by time while streaming within memory; keying only by time breaks per-user grouping."
      ],
      "concept": "secondary-sort-sessionization",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "핫 키 리듀서가 메모리 초과로 반복 종료된다. reduce()는 값을 모두 리스트에 담아 합계를 낸다. 가장 근본적인 조치와 검증은?",
        "A hot-key reducer keeps getting killed for memory. reduce() buffers all values in a list to compute a sum. Most fundamental fix and check?"
      ],
      "choices": [
        [
          "값을 순회하며 누적 합만 유지하도록 바꾸고, 같은 입력에서 메모리 종료 없이 합계가 같은지 확인",
          "Stream a running sum while iterating, then confirm no kills and equal totals on the same input"
        ],
        [
          "컨테이너 메모리만 계속 두 배로 늘림",
          "Keep doubling container memory only"
        ],
        [
          "리듀서 수를 늘려 같은 키를 나눔",
          "Add reducers to split the same key"
        ],
        [
          "실패 허용 비율을 높여 그 태스크를 무시",
          "Raise the failure tolerance to ignore that task"
        ]
      ],
      "explanation": [
        "합계에는 버퍼가 필요 없다. 메모리 증설은 키가 커지면 다시 실패하고, 리듀서를 늘려도 한 키는 한 리듀서로 간다. 실패 무시는 결과를 잃는다.",
        "A sum needs no buffer. More memory fails again as the key grows, more reducers still send one key to one reducer, and ignoring failures loses data."
      ],
      "concept": "streaming-reduce-memory",
      "reference": "https://hadoop.apache.org/docs/stable/api/org/apache/hadoop/mapreduce/Reducer.html"
    },
    {
      "prompt": [
        "맵 출력이 입력보다 커서 셔플이 느리다. 집계는 합계이고 CPU 여유가 있다. 계획과 검증 지표는?",
        "Map output exceeds input size and the shuffle is slow. The aggregate is a sum and CPU is spare. Plan and metric?"
      ],
      "choices": [
        [
          "합산 Combiner + 맵 출력 압축; materialized bytes와 Reduce shuffle bytes 감소 확인",
          "Summing Combiner plus map-output compression; confirm materialized and reduce-shuffle bytes fall"
        ],
        [
          "최종 출력만 압축하고 셔플 크기는 확인 안 함",
          "Compress only final output; do not check shuffle size"
        ],
        [
          "리듀서를 0개로 바꿈",
          "Switch to zero reducers"
        ],
        [
          "맵 태스크 수를 줄여 출력 크기를 줄임",
          "Use fewer map tasks to reduce output size"
        ]
      ],
      "explanation": [
        "Combiner는 레코드 수를, 맵 출력 압축은 바이트를 줄여 남는 CPU로 네트워크를 아낀다. 최종 출력 압축은 셔플에 영향이 없고, 리듀서를 없애면 합계를 못 낸다.",
        "A Combiner cuts records and map-output compression cuts bytes, trading spare CPU for network. Final-output compression does not touch the shuffle; dropping reducers loses the sum."
      ],
      "concept": "shuffle-reduction-plan",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/mapred-default.xml"
    },
    {
      "prompt": [
        "잡2가 잡1의 출력을 입력으로 쓴다. 잡1이 부분 출력만 남기고 실패하면 잡2가 돌면 안 된다. 드라이버 설계는?",
        "Job 2 reads Job 1's output. If Job 1 fails leaving partial output, Job 2 must not run. Driver design?"
      ],
      "choices": [
        [
          "잡1의 waitForCompletion(true)가 true이고 _SUCCESS 표식이 있을 때만 잡2 제출",
          "Submit Job 2 only if Job 1's waitForCompletion(true) returns true and the _SUCCESS marker exists"
        ],
        [
          "두 잡을 동시에 제출하고 잡2가 기다리길 기대",
          "Submit both at once and hope Job 2 waits"
        ],
        [
          "잡1 출력 디렉터리가 있으면 바로 잡2 제출",
          "Submit Job 2 as soon as Job 1's output directory exists"
        ],
        [
          "잡2의 입력을 잡1의 입력과 같게 설정",
          "Point Job 2 at Job 1's input instead"
        ]
      ],
      "explanation": [
        "디렉터리 존재만으로는 성공이 아니다. 잡 완료 상태와 커밋 시 만들어지는 성공 표식을 함께 확인해야 부분 출력을 소비하지 않는다.",
        "A directory's existence does not mean success. Checking the job's completion status and the commit-time success marker prevents consuming partial output."
      ],
      "concept": "job-chaining-success",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/mapred-default.xml"
    },
    {
      "prompt": [
        "셔플 데이터 400 GB, 리듀서당 3 GB 이하, 한 번의 웨이브에 끝내야 하며 리듀스 컨테이너는 300개까지 동시 실행된다. 리듀서 수는?",
        "400 GB of shuffle data, ≤3 GB per reducer, must finish in one wave, and up to 300 reduce containers run at once. Reducer count?"
      ],
      "choices": [
        [
          "200",
          "200"
        ],
        [
          "100",
          "100"
        ],
        [
          "400",
          "400"
        ],
        [
          "1",
          "1"
        ]
      ],
      "explanation": [
        "균등 분포를 가정하면 200개는 약 2 GB씩이며 300 이내라 한 웨이브에 들어간다. 100개는 4 GB로 한도 초과, 400개는 두 웨이브, 1개는 병목이다.",
        "Assuming even distribution, 200 gives ~2 GB each and fits in 300 slots. 100 means 4 GB each, 400 needs two waves, and 1 is a bottleneck."
      ],
      "concept": "reducer-count-sizing",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "키별 평균을 구하면서 셔플을 줄이려 Combiner를 쓰고 싶다. 정확성을 지키는 설계와 검증은?",
        "You want a Combiner to cut shuffle while computing per-key averages. Which design keeps it correct, and how to verify?"
      ],
      "choices": [
        [
          "(합,개수) 쌍을 내고 Combiner는 둘을 각각 더하며 Reducer만 나눔; Combiner 없는 실행과 표본 비교",
          "Emit (sum,count); the Combiner adds both, only the Reducer divides; compare a sample to a no-Combiner run"
        ],
        [
          "Reducer의 평균 계산을 그대로 Combiner로 사용",
          "Reuse the Reducer's averaging as the Combiner"
        ],
        [
          "Combiner에서 평균을 내고 Reducer는 평균들의 평균",
          "Average in the Combiner and average the averages in the Reducer"
        ],
        [
          "평균 대신 중앙값을 내 Combiner 문제를 피함",
          "Output a median instead to avoid Combiner issues"
        ]
      ],
      "explanation": [
        "합과 개수는 몇 번 합쳐도 결합 가능하므로 Combiner 실행 횟수와 무관하다. 평균의 평균은 그룹 크기가 다르면 틀리고, 중앙값은 요구를 바꾼다.",
        "Sum and count combine safely regardless of how often the Combiner runs. Averaging averages is wrong for unequal groups, and a median changes the requirement."
      ],
      "concept": "composable-average",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "입력에 가끔 깨진 줄이 있어 Mapper가 예외로 시도 한도를 다 쓰고 잡이 실패한다. 깨진 비율이 0.1%를 넘으면 실패로 처리해야 한다. 계획은?",
        "Occasional malformed lines make a Mapper throw until attempts run out and the job fails. The job must fail only if malformed exceed 0.1%. Plan?"
      ],
      "choices": [
        [
          "파싱 예외를 잡아 Counter로 세고 따로 기록; 드라이버가 완료 후 비율을 계산해 0.1% 초과면 실패 처리",
          "Catch parse errors, count with a Counter and log them aside; the driver computes the ratio after completion and fails above 0.1%"
        ],
        [
          "예외를 잡아 조용히 무시하고 아무것도 기록하지 않음",
          "Catch and silently ignore errors with no record"
        ],
        [
          "맵 시도 횟수를 매우 크게 늘림",
          "Raise the map attempt limit very high"
        ],
        [
          "실패한 맵 비율 허용치를 100%로 올림",
          "Set the allowed failed-map percentage to 100%"
        ]
      ],
      "explanation": [
        "결정적 데이터 오류는 재시도로 해결되지 않는다. Counter와 입력 건수로 비율을 계산하면 요구한 기준을 검증할 수 있고, 허용치 100%는 분할 전체를 잃는다.",
        "Deterministic data errors do not heal on retry. Comparing the Counter with input records enforces the threshold, while 100% tolerance silently drops whole splits."
      ],
      "concept": "bad-record-threshold",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    }
  ]
} satisfies AuthoredLesson;
