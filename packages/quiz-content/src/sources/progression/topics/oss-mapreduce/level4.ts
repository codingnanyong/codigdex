import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "경계 조건·실패 한도·동시 시도에서 MapReduce가 무엇을 보장하는지 검증한다.",
    "Verify what MapReduce guarantees at edge cases, failure limits, and concurrent attempts."
  ],
  "example": "attempt_..._m_000003_0  FAILED\nattempt_..._m_000003_1  FAILED  ... (assume max attempts = 4)",
  "questions": [
    {
      "prompt": [
        "맵 100개 중 99개가 끝났다. 리듀서가 이미 시작해 출력을 복사 중이다. 이때 어떤 키에 대한 reduce()가 실행될 수 있나?",
        "99 of 100 maps are done and reducers have started copying output. Can reduce() run for any key yet?"
      ],
      "choices": [
        [
          "아니다 — 남은 맵도 그 키를 낼 수 있어 모든 맵 출력을 받은 뒤 실행",
          "No — the last map may emit that key, so it waits for all map output"
        ],
        [
          "그렇다 — 99%면 충분하다",
          "Yes — 99% is enough"
        ],
        [
          "그렇다 — 이미 받은 키부터 실행한다",
          "Yes — keys already fetched run first"
        ],
        [
          "Combiner가 있으면 그렇다",
          "Yes, if a Combiner is set"
        ]
      ],
      "explanation": [
        "리듀서가 일찍 시작하는 것은 셔플 복사를 겹치기 위함이다. 한 키의 모든 값이 모여야 하므로 reduce()는 모든 맵 출력 수신 후 실행된다.",
        "Reducers start early only to overlap shuffle copying. reduce() needs every value of a key, so it runs after all map output is fetched."
      ],
      "concept": "reduce-waits-all-maps",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "Combiner를 설정한 잡에서 정확성 측면으로 안전한 가정은?",
        "In a job with a Combiner set, which assumption is safe for correctness?"
      ],
      "choices": [
        [
          "Combiner는 0번, 1번, 여러 번 실행될 수 있으니 어느 경우에도 결과가 같아야 한다",
          "The Combiner may run zero, one, or many times, so results must hold in every case"
        ],
        [
          "Combiner는 맵 태스크마다 정확히 한 번 실행된다",
          "The Combiner runs exactly once per map task"
        ],
        [
          "Combiner는 키의 모든 값을 반드시 본다",
          "The Combiner always sees every value of a key"
        ],
        [
          "Combiner 출력이 곧 최종 출력이다",
          "Combiner output is the final output"
        ]
      ],
      "explanation": [
        "프레임워크는 Combiner 실행 횟수를 보장하지 않는다. 한 번 실행을 가정한 카운트 로직은 경우에 따라 틀린다.",
        "The framework does not guarantee how often the Combiner runs; logic assuming exactly one run can be wrong."
      ],
      "concept": "combiner-run-count",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "비압축 텍스트에서 한 줄이 두 InputSplit의 경계에 걸쳐 있다. TextInputFormat에서 이 줄은?",
        "In uncompressed text, one line spans the boundary between two InputSplits. With TextInputFormat, this line is:"
      ],
      "choices": [
        [
          "줄이 시작된 분할의 리더가 경계를 넘어 읽어 정확히 한 번 처리",
          "Read whole exactly once by the reader of the split where it starts"
        ],
        [
          "두 조각으로 잘려 두 Mapper가 각각 처리",
          "Cut in two and processed by two Mappers"
        ],
        [
          "두 Mapper가 모두 전체 줄을 처리해 중복",
          "Processed whole by both Mappers, duplicating it"
        ],
        [
          "버려지고 카운터만 증가",
          "Dropped, only incrementing a counter"
        ]
      ],
      "explanation": [
        "분할은 논리적 경계일 뿐이다. 레코드 리더가 줄 경계를 맞춰, 다음 분할의 리더는 앞의 부분 줄을 건너뛴다.",
        "Splits are logical. The record reader aligns to line boundaries, and the next split's reader skips the leading partial line."
      ],
      "concept": "split-boundary-records",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "추측 실행으로 같은 리듀스 태스크의 두 시도가 동시에 FileOutputFormat으로 출력을 쓴다. 최종 출력 디렉터리에는?",
        "With speculative execution, two attempts of one reduce task write via FileOutputFormat concurrently. The final output directory contains:"
      ],
      "choices": [
        [
          "커밋된 한 시도의 출력만",
          "Only the committed attempt's output"
        ],
        [
          "두 시도의 출력이 모두 중복으로",
          "Both attempts' output, duplicated"
        ],
        [
          "먼저 시작한 시도의 출력만",
          "Only the attempt that started first"
        ],
        [
          "두 시도 출력이 섞인 파일",
          "A file mixing both attempts"
        ]
      ],
      "explanation": [
        "각 시도는 임시 경로에 쓰고 OutputCommitter가 한 시도만 최종 위치로 커밋한다. 다른 시도는 정리된다. 이는 OutputFormat 경유 출력에만 해당한다.",
        "Each attempt writes to a temporary path, and the OutputCommitter promotes only one attempt; the other is discarded. This covers OutputFormat output only."
      ],
      "concept": "output-commit-speculation",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "리듀서 0개인 잡의 출력을 키 순서라고 가정한 후속 작업이 있다. 이 가정은?",
        "A downstream step assumes a zero-reducer job's output is in key order. This assumption is:"
      ],
      "choices": [
        [
          "틀림 — 셔플·정렬이 없어 맵이 낸 순서 그대로다",
          "Wrong — with no shuffle or sort, records stay in map emit order"
        ],
        [
          "맞음 — 맵 출력은 항상 정렬된다",
          "Right — map output is always sorted"
        ],
        [
          "맞음 — 파일 이름 순서가 키 순서다",
          "Right — file-name order matches key order"
        ],
        [
          "Combiner가 있으면 맞음",
          "Right if a Combiner is set"
        ]
      ],
      "explanation": [
        "키 정렬은 리듀스 쪽 셔플·정렬의 결과다. 맵 전용 잡은 이 단계를 건너뛴다.",
        "Key sorting comes from the reduce-side shuffle and sort, which a map-only job skips."
      ],
      "concept": "map-only-unsorted",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "가정: 맵 최대 시도 4회, 허용 실패 맵 비율 0%. 특정 맵이 같은 깨진 레코드로 4번 모두 실패했다. 잡의 결과는?",
        "Assume max map attempts = 4 and allowed failed-map percentage = 0%. One map fails all 4 attempts on the same bad record. Job result?"
      ],
      "choices": [
        [
          "잡이 실패한다",
          "The job fails"
        ],
        [
          "잡이 성공하고 그 분할은 건너뛴다",
          "The job succeeds and skips that split"
        ],
        [
          "무한히 재시도한다",
          "It retries forever"
        ],
        [
          "리듀서가 그 분할을 대신 처리한다",
          "Reducers process that split instead"
        ]
      ],
      "explanation": [
        "시도 한도를 다 쓰면 태스크는 실패로 확정되고, 실패 허용 비율이 0%이면 잡도 실패한다. 결정적인 데이터 오류는 재시도로 사라지지 않는다.",
        "Once attempts are exhausted the task fails, and with 0% tolerance the job fails. A deterministic data error does not disappear on retry."
      ],
      "concept": "attempt-limit-job-failure",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/mapred-default.xml"
    },
    {
      "prompt": [
        "사용자 Partitioner가 key.hashCode() % numReduceTasks를 그대로 반환한다. 어떤 키에서 태스크가 실패할 수 있나?",
        "A custom Partitioner returns key.hashCode() % numReduceTasks as-is. For which keys can tasks fail?"
      ],
      "choices": [
        [
          "hashCode가 음수인 키 — 음수 파티션 번호는 유효 범위 밖",
          "Keys with a negative hashCode — a negative partition is out of range"
        ],
        [
          "hashCode가 0인 키",
          "Keys whose hashCode is 0"
        ],
        [
          "길이가 긴 키",
          "Long keys"
        ],
        [
          "처음 나온 키",
          "The first key seen"
        ]
      ],
      "explanation": [
        "자바의 %는 음수 피연산자에 음수를 돌려준다. 파티션은 0 이상 리듀서 수 미만이어야 하므로, 기본 HashPartitioner는 부호 비트를 지운 뒤 나머지를 구한다.",
        "Java's % returns negatives for negative operands. Partitions must be in [0, numReducers), which is why HashPartitioner masks the sign bit first."
      ],
      "concept": "partitioner-negative-hash",
      "reference": "https://hadoop.apache.org/docs/stable/api/org/apache/hadoop/mapreduce/lib/partition/HashPartitioner.html"
    },
    {
      "prompt": [
        "사용자 Partitioner가 같은 키에도 난수로 리듀서를 고른다. WordCount 출력에서 검증될 문제는?",
        "A custom Partitioner picks a random reducer even for equal keys. What problem will WordCount output reveal?"
      ],
      "choices": [
        [
          "한 단어가 여러 파일에 부분 합계로 나뉘어 나온다",
          "One word appears in several files with partial totals"
        ],
        [
          "모든 단어가 한 파일에만 나온다",
          "Every word lands in a single file"
        ],
        [
          "결과는 같고 실행만 느려진다",
          "Results are identical, only slower"
        ],
        [
          "잡 제출 단계에서 거부된다",
          "The job is rejected at submission"
        ]
      ],
      "explanation": [
        "한 키의 모든 값이 한 리듀서에 모이려면 파티션이 키마다 결정적이어야 한다. 난수 배정은 실행은 되지만 그룹을 깬다.",
        "Partitioning must be deterministic per key for all its values to meet in one reducer. Random assignment runs but breaks grouping."
      ],
      "concept": "partitioner-determinism",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "리듀서 10개, 기본 FileOutputFormat, 맵 출력의 고유 키는 3개뿐이다. 출력 디렉터리에서 확인될 것은?",
        "10 reducers, default FileOutputFormat, and only 3 distinct map output keys. What will the output directory show?"
      ],
      "choices": [
        [
          "part 파일 10개 중 많아야 3개만 데이터가 있고 나머지는 비어 있음",
          "10 part files, at most 3 with data and the rest empty"
        ],
        [
          "데이터가 있는 part 파일 3개만 생성",
          "Only 3 part files are created"
        ],
        [
          "키가 10개 파일에 고르게 나뉨",
          "Keys spread evenly over 10 files"
        ],
        [
          "리듀서 수 초과로 잡 실패",
          "The job fails for too many reducers"
        ]
      ],
      "explanation": [
        "리듀서마다 출력 파일을 만들며 한 키는 한 파티션에만 간다. 빈 파일 생성을 피하려면 LazyOutputFormat 같은 별도 설정이 필요하다.",
        "Every reducer creates its file, and each key lands in one partition. Avoiding empty files needs a separate option such as LazyOutputFormat."
      ],
      "concept": "empty-partitions",
      "reference": "https://hadoop.apache.org/docs/stable/api/org/apache/hadoop/mapreduce/lib/output/LazyOutputFormat.html"
    },
    {
      "prompt": [
        "DistributedCache에 등록한 코드표 파일을 잡 실행 도중 원본 경로에서 고쳐 쓰려 한다. 검증 결과는?",
        "You plan to overwrite a DistributedCache code-table file at its source path while the job runs. What is the verified outcome?"
      ],
      "choices": [
        [
          "지원되지 않는다 — 잡 실행 중 캐시 파일은 수정하면 안 된다",
          "Unsupported — cached files must not be modified while the job runs"
        ],
        [
          "모든 태스크가 즉시 새 내용을 본다",
          "All tasks immediately see the new content"
        ],
        [
          "다음 레코드부터 자동 반영된다",
          "It applies automatically from the next record"
        ],
        [
          "리듀서만 새 내용을 본다",
          "Only reducers see the new content"
        ]
      ],
      "explanation": [
        "캐시 파일은 잡 동안 읽기 전용 입력으로 취급되며 바뀌지 않아야 한다. 내용을 바꾸려면 새 파일로 새 잡을 실행한다.",
        "Cached files are treated as read-only inputs that must stay unchanged during the job; run a new job with a new file to change them."
      ],
      "concept": "distributed-cache-immutability",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    }
  ]
} satisfies AuthoredLesson;
