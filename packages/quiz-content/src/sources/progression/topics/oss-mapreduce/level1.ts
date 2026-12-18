import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "MapReduce 구성 요소의 역할과 기본 동작을 구체적으로 구분한다.",
    "Distinguish the roles and basic behavior of MapReduce components concretely."
  ],
  "example": "WordCount: map(\"red blue red\") -> (red,1)(blue,1)(red,1); shuffle -> red:[1,1], blue:[1]; reduce -> red 2, blue 1",
  "questions": [
    {
      "prompt": [
        "WordCount의 Mapper가 한 줄 \"red blue red\"를 받았다. Mapper가 내보내는 중간 결과는?",
        "A WordCount Mapper receives the line \"red blue red\". What intermediate output does it emit?"
      ],
      "choices": [
        [
          "(red,1), (blue,1), (red,1)",
          "(red,1), (blue,1), (red,1)"
        ],
        [
          "(red,2), (blue,1) — 최종 합계",
          "(red,2), (blue,1) as final totals"
        ],
        [
          "정렬된 한 줄 \"blue red red\"",
          "One sorted line \"blue red red\""
        ],
        [
          "단어 수 하나인 (line,3)",
          "A single word count (line,3)"
        ]
      ],
      "explanation": [
        "Mapper는 레코드마다 0개 이상의 키·값 쌍을 낼 뿐이다. 같은 키를 합치는 일은 이후 Reduce(또는 선택적 Combiner)의 몫이다.",
        "A Mapper only emits zero or more key-value pairs per record. Summing equal keys happens later in Reduce (or an optional Combiner)."
      ],
      "concept": "mapper-emits-pairs",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "Shuffle·Sort 단계가 끝난 뒤 reduce() 한 번의 호출이 보장받는 입력은?",
        "After shuffle and sort, what does a single reduce() call receive?"
      ],
      "choices": [
        [
          "하나의 키와 그 키에 속한 모든 값",
          "One key and all values belonging to that key"
        ],
        [
          "여러 리듀서에 무작위로 나뉜 값의 일부",
          "A random share of values split across reducers"
        ],
        [
          "모든 리듀서에 걸쳐 전역 정렬된 전체 데이터",
          "All data globally sorted across every reducer"
        ],
        [
          "원본 입력 파일의 줄 그대로",
          "The raw lines of the original input file"
        ]
      ],
      "explanation": [
        "프레임워크는 같은 키의 값을 한 리듀서로 모아 한 번의 호출로 넘긴다. 정렬은 리듀서 내부 키 순서일 뿐 리듀서 간 전역 정렬은 아니다.",
        "The framework groups all values of one key into one reducer call. Sorting is by key within a reducer, not globally across reducers."
      ],
      "concept": "shuffle-grouping",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "MapReduce에서 중간 키가 어느 리듀서로 갈지 결정하는 구성 요소는?",
        "Which MapReduce component decides which reducer receives an intermediate key?"
      ],
      "choices": [
        [
          "Partitioner",
          "Partitioner"
        ],
        [
          "InputFormat",
          "InputFormat"
        ],
        [
          "Combiner",
          "Combiner"
        ],
        [
          "OutputFormat",
          "OutputFormat"
        ]
      ],
      "explanation": [
        "Partitioner가 키를 리듀스 파티션 번호로 바꾼다. InputFormat은 입력 분할을, Combiner는 맵 쪽 부분 집계를, OutputFormat은 최종 기록을 맡는다.",
        "The Partitioner maps a key to a reduce partition number. InputFormat splits input, a Combiner pre-aggregates map output, and OutputFormat writes final results."
      ],
      "concept": "partitioner-role",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "MapReduce 잡의 맵 태스크 수를 주로 결정하는 것은?",
        "What primarily determines the number of map tasks in a MapReduce job?"
      ],
      "choices": [
        [
          "InputFormat이 계산한 입력 분할(InputSplit) 수",
          "The number of InputSplits computed by the InputFormat"
        ],
        [
          "설정한 리듀서 수",
          "The configured number of reducers"
        ],
        [
          "Mapper가 낼 고유 키의 수",
          "The number of distinct keys the Mapper will emit"
        ],
        [
          "출력 디렉터리의 파일 수",
          "The number of files in the output directory"
        ]
      ],
      "explanation": [
        "입력 분할마다 맵 태스크가 하나 생긴다. 리듀서 수는 출력 파티션 수이며 맵 수를 정하지 않는다.",
        "One map task is spawned per InputSplit. The reducer count sets output partitions, not the number of maps."
      ],
      "concept": "inputsplit-map-count",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "Combiner에 대한 설명으로 옳은 것은?",
        "Which statement about a Combiner is correct?"
      ],
      "choices": [
        [
          "맵 출력의 크기를 줄이려 맵 쪽에서 미리 부분 집계하는 선택적 단계",
          "An optional map-side partial aggregation that shrinks map output"
        ],
        [
          "최종 결과를 내기 위해 반드시 있어야 하는 집계 단계",
          "A mandatory aggregation step needed for the final result"
        ],
        [
          "모든 리듀서 출력을 전역 정렬하는 단계",
          "A step that globally sorts all reducer output"
        ],
        [
          "키를 리듀서에 배정하는 Partitioner의 대체물",
          "A replacement for the Partitioner that assigns keys to reducers"
        ]
      ],
      "explanation": [
        "Combiner는 셔플로 보낼 데이터를 줄이는 최적화이며 생략 가능하다. 최종 결과는 Reducer가 책임진다.",
        "A Combiner is an optional optimization that reduces data sent through the shuffle; the Reducer remains responsible for the final result."
      ],
      "concept": "combiner-role",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "YARN 위에서 실행되는 MapReduce 잡 하나의 맵·리듀스 태스크를 요청하고 추적하는 프로세스는?",
        "On YARN, which process requests and tracks the map and reduce tasks of one MapReduce job?"
      ],
      "choices": [
        [
          "그 잡의 MapReduce ApplicationMaster",
          "That job's MapReduce ApplicationMaster"
        ],
        [
          "잡을 제출한 클라이언트 프로그램",
          "The client program that submitted the job"
        ],
        [
          "첫 번째로 실행된 Mapper 태스크",
          "The first Mapper task that starts"
        ],
        [
          "OutputCommitter",
          "The OutputCommitter"
        ]
      ],
      "explanation": [
        "잡마다 ApplicationMaster가 떠서 컨테이너를 요청하고 태스크 실패를 처리한다. 클라이언트는 제출과 진행 조회만 한다.",
        "Each job gets an ApplicationMaster that requests containers and handles task failures; the client only submits and polls progress."
      ],
      "concept": "mr-application-master",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/YARN.html"
    },
    {
      "prompt": [
        "모든 맵 태스크에서 깨진 레코드가 몇 건인지 잡 전체로 집계해 보고 싶다. 알맞은 기능은?",
        "You want a job-wide total of malformed records seen by all map tasks. Which feature fits?"
      ],
      "choices": [
        [
          "사용자 정의 Counter 증가",
          "Incrementing a user-defined Counter"
        ],
        [
          "DistributedCache에 개수 파일 쓰기",
          "Writing a count file into the DistributedCache"
        ],
        [
          "깨진 레코드를 Partitioner로 전달",
          "Passing malformed records to the Partitioner"
        ],
        [
          "리듀서 수를 깨진 건수로 설정",
          "Setting the reducer count to the malformed count"
        ]
      ],
      "explanation": [
        "Counter는 태스크별 값을 프레임워크가 모아 잡 수준으로 보여 준다. DistributedCache는 태스크가 읽는 읽기 전용 파일을 나르는 용도다.",
        "Counters are aggregated by the framework from all tasks into job-level totals. The DistributedCache ships read-only files for tasks to read."
      ],
      "concept": "counters",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "모든 Mapper가 작은 코드표 파일(읽기 전용)을 참고해야 한다. MapReduce가 제공하는 배포 방법은?",
        "Every Mapper needs a small read-only code-table file. Which MapReduce facility distributes it?"
      ],
      "choices": [
        [
          "DistributedCache(잡 캐시 파일)",
          "The DistributedCache (job cache files)"
        ],
        [
          "Shuffle 단계로 각 Mapper에 전송",
          "Sending it to each Mapper through the shuffle"
        ],
        [
          "Counter 값에 파일 내용 저장",
          "Storing the file contents in Counter values"
        ],
        [
          "Reducer가 읽고 Mapper에게 되돌려 줌",
          "Having the Reducer read it and send it back to Mappers"
        ]
      ],
      "explanation": [
        "DistributedCache는 태스크 실행 전에 파일을 각 노드로 복사한다. Shuffle은 맵 출력에서 리듀서로만 흐르므로 Mapper 입력 경로가 아니다.",
        "The DistributedCache copies files to nodes before tasks run. The shuffle only flows from map output to reducers, so it cannot feed Mappers."
      ],
      "concept": "distributed-cache",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "맵 태스크 하나가 노드 문제로 실패했다. MapReduce의 기본 동작은?",
        "One map task fails because of a node problem. What does MapReduce do by default?"
      ],
      "choices": [
        [
          "실패한 태스크만 새 시도(attempt)로 다시 실행",
          "Re-run only the failed task as a new attempt"
        ],
        [
          "모든 맵 태스크를 처음부터 다시 실행",
          "Restart every map task from the beginning"
        ],
        [
          "그 태스크의 입력을 건너뛰고 성공 처리",
          "Skip that task's input and mark the job successful"
        ],
        [
          "리듀서가 원본 입력을 직접 다시 계산",
          "Have reducers recompute the original input themselves"
        ]
      ],
      "explanation": [
        "프레임워크는 실패한 태스크를 재스케줄한다. 성공한 다른 태스크의 출력은 유지되며, 입력을 조용히 건너뛰지 않는다.",
        "The framework reschedules the failed task; outputs of successful tasks are kept and input is not silently skipped."
      ],
      "concept": "task-retry",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "리듀서 수를 0으로 설정한 잡에서 일어나는 일은?",
        "What happens in a job configured with zero reducers?"
      ],
      "choices": [
        [
          "맵 출력이 정렬·셔플 없이 바로 출력 경로에 기록된다",
          "Map output is written straight to the output path with no sort or shuffle"
        ],
        [
          "리듀서 1개가 자동으로 추가된다",
          "One reducer is added automatically"
        ],
        [
          "잡이 제출 시점에 거부된다",
          "The job is rejected at submission"
        ],
        [
          "맵 출력이 키 기준으로 전역 정렬된다",
          "Map output is globally sorted by key"
        ]
      ],
      "explanation": [
        "리듀서가 0이면 맵 전용 잡이 되어 맵 출력이 그대로 최종 출력이 된다. 셔플과 정렬이 없으므로 키 정렬도 보장되지 않는다.",
        "With zero reducers the job is map-only and map output becomes final output; with no shuffle or sort, key order is not guaranteed."
      ],
      "concept": "map-only-job",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    }
  ]
} satisfies AuthoredLesson;
