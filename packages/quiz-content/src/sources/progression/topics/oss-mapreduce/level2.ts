import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "작은 입력·설정·숫자로 MapReduce 실행 결과를 예측하고 적용한다.",
    "Apply MapReduce and predict outcomes from small inputs, settings, and numbers."
  ],
  "example": "job.setNumReduceTasks(3)  ->  out/part-r-00000, part-r-00001, part-r-00002; each file sorted by key only within itself",
  "questions": [
    {
      "prompt": [
        "WordCount 입력이 두 줄 \"a b a\", \"b c\"이다. 최종 출력은?",
        "WordCount input has two lines: \"a b a\" and \"b c\". What is the final output?"
      ],
      "choices": [
        [
          "a 2, b 2, c 1",
          "a 2, b 2, c 1"
        ],
        [
          "a 2, b 1, c 1",
          "a 2, b 1, c 1"
        ],
        [
          "a 1, b 1, c 1",
          "a 1, b 1, c 1"
        ],
        [
          "줄 1: 3, 줄 2: 2",
          "line 1: 3, line 2: 2"
        ]
      ],
      "explanation": [
        "키 b가 두 줄에 걸쳐 나오지만 Shuffle이 같은 키를 한 reduce 호출로 모으므로 합계는 2다.",
        "Key b appears in both lines, but the shuffle routes both to one reduce call, so its total is 2."
      ],
      "concept": "wordcount-trace",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "기본 HashPartitioner, 리듀서 4개. 키 k의 (hashCode & Integer.MAX_VALUE) 값이 10이다. k가 기록될 파일은?",
        "Default HashPartitioner, 4 reducers. For key k, (hashCode & Integer.MAX_VALUE) is 10. Which file will hold k?"
      ],
      "choices": [
        [
          "part-r-00002",
          "part-r-00002"
        ],
        [
          "part-r-00001",
          "part-r-00001"
        ],
        [
          "part-r-00010",
          "part-r-00010"
        ],
        [
          "네 파일 모두에 나뉘어 기록",
          "Split across all four files"
        ]
      ],
      "explanation": [
        "기본 파티셔너는 (해시 & MAX_VALUE) % 리듀서 수를 쓴다. 10 % 4 = 2이므로 파티션 2이며, 한 키는 한 파티션에만 간다.",
        "The default partitioner uses (hash & MAX_VALUE) % numReducers. 10 % 4 = 2, so partition 2; one key never spans partitions."
      ],
      "concept": "hash-partition-math",
      "reference": "https://hadoop.apache.org/docs/stable/api/org/apache/hadoop/mapreduce/lib/partition/HashPartitioner.html"
    },
    {
      "prompt": [
        "리듀서 3개, 기본 파티셔너로 단어를 정렬해 내보냈다. part 파일 세 개를 순서대로 이어 붙이면?",
        "Words are output with 3 reducers and the default partitioner. If you concatenate the three part files in order, what do you get?"
      ],
      "choices": [
        [
          "각 파일 안은 정렬돼 있지만 전체는 정렬되지 않는다",
          "Each file is sorted internally, but the whole is not"
        ],
        [
          "전체가 알파벳순으로 정렬된다",
          "The whole is alphabetically sorted"
        ],
        [
          "어느 파일도 정렬돼 있지 않다",
          "No file is sorted at all"
        ],
        [
          "중복 단어가 파일마다 반복된다",
          "Duplicate words repeat in every file"
        ]
      ],
      "explanation": [
        "키는 리듀서 안에서만 정렬된다. 해시 파티셔닝은 키 범위를 나누지 않으므로 파일을 이어도 전역 순서가 되지 않는다.",
        "Keys are sorted only within each reducer. Hash partitioning does not split by key range, so concatenation is not globally ordered."
      ],
      "concept": "per-reducer-sort",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "TextInputFormat, 파일 내용이 \"hi\\nyo\\n\"(바이트 6개)다. 두 번째 레코드의 키·값은?",
        "TextInputFormat on a file containing \"hi\\nyo\\n\" (6 bytes). What are the key and value of the second record?"
      ],
      "choices": [
        [
          "키 3, 값 \"yo\"",
          "Key 3, value \"yo\""
        ],
        [
          "키 2, 값 \"yo\"",
          "Key 2, value \"yo\""
        ],
        [
          "키 1, 값 \"yo\"",
          "Key 1, value \"yo\""
        ],
        [
          "키 \"yo\", 값 1",
          "Key \"yo\", value 1"
        ]
      ],
      "explanation": [
        "키는 줄 번호가 아니라 줄이 시작하는 바이트 오프셋이다. \"hi\\n\"이 3바이트이므로 두 번째 줄은 오프셋 3에서 시작한다.",
        "The key is the byte offset where the line starts, not a line number. \"hi\\n\" is 3 bytes, so the second line starts at offset 3."
      ],
      "concept": "textinputformat-offset",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "TextInputFormat 잡의 입력이 1 GB짜리 gzip 파일 10개다. 블록 크기 128 MB라고 할 때 맵 태스크 수는?",
        "A TextInputFormat job reads ten 1 GB gzip files. With a 128 MB block size, how many map tasks run?"
      ],
      "choices": [
        [
          "10개 — gzip은 분할할 수 없어 파일당 하나",
          "10 — gzip cannot be split, so one per file"
        ],
        [
          "80개 — 블록마다 하나",
          "80 — one per block"
        ],
        [
          "1개 — 압축 입력은 하나로 합쳐짐",
          "1 — compressed input is merged into one"
        ],
        [
          "리듀서 수와 같음",
          "Equal to the number of reducers"
        ]
      ],
      "explanation": [
        "분할 불가능한 압축 파일은 한 Mapper가 통째로 처리한다. 블록 수로 계산하는 것은 비압축 텍스트에만 맞다.",
        "A non-splittable compressed file is processed whole by one Mapper. Counting by blocks applies only to uncompressed text."
      ],
      "concept": "gzip-not-splittable",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "Reducer 코드를 그대로 Combiner로 재사용해도 결과가 바뀌지 않는 잡은?",
        "For which job can the Reducer code be reused unchanged as the Combiner without changing results?"
      ],
      "choices": [
        [
          "키별 최댓값 구하기",
          "Finding the maximum value per key"
        ],
        [
          "키별 평균(값 합 ÷ 개수) 구하기",
          "Computing the mean per key (sum ÷ count)"
        ],
        [
          "키별 중앙값 구하기",
          "Computing the median per key"
        ],
        [
          "키별 서로 다른 값의 개수를 숫자로 출력",
          "Outputting the number of distinct values per key"
        ]
      ],
      "explanation": [
        "max는 부분 결과의 max를 다시 구해도 같다. 평균·중앙값·고유 개수는 중간에 숫자로 줄이면 원래 정보가 사라져 결과가 틀어진다.",
        "max of partial maxes equals the true max. Mean, median and distinct-count lose information when reduced to one number early."
      ],
      "concept": "combiner-safe-functions",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "최종 출력 파일을 정확히 5개로 만들고 싶다(빈 파일 포함 허용). 드라이버에서 할 설정은?",
        "You want exactly 5 final output files (empty files allowed). What should the driver set?"
      ],
      "choices": [
        [
          "job.setNumReduceTasks(5)",
          "job.setNumReduceTasks(5)"
        ],
        [
          "맵 태스크 수를 5로 지정",
          "Set the number of map tasks to 5"
        ],
        [
          "Combiner 5개를 등록",
          "Register 5 Combiners"
        ],
        [
          "입력을 5개 파일로 나누기",
          "Split the input into 5 files"
        ]
      ],
      "explanation": [
        "리듀서마다 출력 파일 하나가 생긴다. 맵 수나 입력 파일 수는 리듀서가 있는 잡의 출력 파일 수를 정하지 않는다.",
        "Each reducer writes one output file. Map count or input file count does not set output files when reducers exist."
      ],
      "concept": "reducer-count-output-files",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "Mapper가 파싱 실패 시 MALFORMED 카운터를 1 올린다. 성공한 맵 태스크 3개가 각각 2, 0, 5를 기록했다. 잡의 MALFORMED 값은?",
        "A Mapper increments MALFORMED on parse failure. Three successful map tasks record 2, 0 and 5. What is the job's MALFORMED value?"
      ],
      "choices": [
        [
          "7",
          "7"
        ],
        [
          "5",
          "5"
        ],
        [
          "3",
          "3"
        ],
        [
          "2.33",
          "2.33"
        ]
      ],
      "explanation": [
        "Counter는 태스크 값을 합산해 잡 수준으로 보인다. 최댓값이나 평균, 태스크 수가 아니다.",
        "Counters are summed across tasks into the job total; they are not the max, average, or task count."
      ],
      "concept": "counter-aggregation",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "Mapper가 setup()에서 캐시 파일을 읽는다. 맵 태스크 4개가 100만 레코드를 처리하고 재시도가 없다면 setup() 호출 횟수는?",
        "A Mapper loads a cache file in setup(). Four map tasks process 1,000,000 records with no retries. How many times does setup() run?"
      ],
      "choices": [
        [
          "4번 — 태스크마다 한 번",
          "4 — once per task"
        ],
        [
          "1,000,000번 — 레코드마다",
          "1,000,000 — once per record"
        ],
        [
          "1번 — 잡 전체에 한 번",
          "1 — once for the whole job"
        ],
        [
          "리듀서 수만큼",
          "Once per reducer"
        ]
      ],
      "explanation": [
        "setup()은 태스크 시작 시 한 번 호출된다. 그래서 무거운 초기화는 map()이 아니라 setup()에 둔다.",
        "setup() runs once when each task starts, which is why heavy initialization belongs there rather than in map()."
      ],
      "concept": "setup-lifecycle",
      "reference": "https://hadoop.apache.org/docs/stable/api/org/apache/hadoop/mapreduce/Mapper.html"
    },
    {
      "prompt": [
        "리듀서 0개, 맵 태스크 6개인 맵 전용 잡(기본 FileOutputFormat). 출력 디렉터리의 데이터 파일은?",
        "A map-only job with 0 reducers and 6 map tasks (default FileOutputFormat). Which data files appear in the output directory?"
      ],
      "choices": [
        [
          "part-m-00000 ~ part-m-00005, 6개",
          "Six files, part-m-00000 to part-m-00005"
        ],
        [
          "part-r-00000 1개",
          "One file, part-r-00000"
        ],
        [
          "part-r-00000 ~ part-r-00005, 6개",
          "Six files, part-r-00000 to part-r-00005"
        ],
        [
          "출력 파일 없음",
          "No output files"
        ]
      ],
      "explanation": [
        "맵 전용 잡은 맵 태스크마다 파일을 쓰며 이름에 m이 붙는다. r은 리듀서가 쓴 파일이다.",
        "A map-only job writes one file per map task, marked with m; r marks files written by reducers."
      ],
      "concept": "map-only-output-naming",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    }
  ]
} satisfies AuthoredLesson;
