import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "로그·카운터·출력 증거를 읽고 MapReduce 오류의 원인을 근거 있게 진단한다.",
    "Diagnose MapReduce failures from logs, counters, and output evidence."
  ],
  "example": "Counters: Map input records=1,000,000  Map output records=0  Reduce input records=0  -> problem is before the shuffle",
  "questions": [
    {
      "prompt": [
        "잡 제출이 곧바로 실패했다. 로그: \"Output directory hdfs://nn/out already exists\". 가장 직접적인 원인과 조치는?",
        "Job submission fails at once with: \"Output directory hdfs://nn/out already exists\". What is the direct cause and fix?"
      ],
      "choices": [
        [
          "출력 경로가 이미 있어 거부됨 — 새 경로를 쓰거나 확인 후 기존 경로 정리",
          "The output path already exists — use a new path or clear the old one after checking it"
        ],
        [
          "리듀서 수가 너무 많음 — 리듀서 줄이기",
          "Too many reducers — reduce the count"
        ],
        [
          "Mapper 코드 오류 — Mapper 수정",
          "A Mapper bug — fix the Mapper"
        ],
        [
          "HDFS 용량 부족 — 디스크 증설",
          "HDFS is full — add disk"
        ]
      ],
      "explanation": [
        "FileOutputFormat은 기존 결과를 덮어쓰지 않도록 제출 시 출력 경로가 없어야 한다고 검사한다. 태스크가 실행되기 전이므로 Mapper나 리듀서 문제가 아니다.",
        "FileOutputFormat checks at submission that the output path does not exist, to avoid overwriting results. No task ran, so Mapper or reducer settings are not involved."
      ],
      "concept": "output-dir-exists",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "맵 태스크 로그: \"Type mismatch in key from map: expected Text, received LongWritable\". 이 증거가 가리키는 것은?",
        "Map task log: \"Type mismatch in key from map: expected Text, received LongWritable\". What does this evidence point to?"
      ],
      "choices": [
        [
          "실제로 내보낸 맵 출력 키 타입이 잡에 선언된 맵 출력 키 클래스와 다름",
          "The map output key type actually emitted differs from the job's declared map output key class"
        ],
        [
          "리듀서가 Text를 읽을 수 없음",
          "The reducer cannot read Text"
        ],
        [
          "입력 파일이 손상됨",
          "The input file is corrupt"
        ],
        [
          "HashPartitioner가 LongWritable을 지원하지 않음",
          "HashPartitioner does not support LongWritable"
        ]
      ],
      "explanation": [
        "오류는 맵 출력 수집 시점의 타입 불일치다. LongWritable은 TextInputFormat의 오프셋 키이므로 map()이 의도대로 재정의되지 않았거나 setMapOutputKeyClass 선언이 틀렸는지 확인한다.",
        "The error is a type check when map output is collected. LongWritable is TextInputFormat's offset key, so check whether map() is actually overridden or setMapOutputKeyClass is wrong."
      ],
      "concept": "map-output-type-mismatch",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "리듀스 시도 로그: \"running beyond physical memory limits. 2.1 GB of 2 GB physical memory used. Killing container.\" 무엇이 확인됐나?",
        "Reduce attempt log: \"running beyond physical memory limits. 2.1 GB of 2 GB physical memory used. Killing container.\" What is established?"
      ],
      "choices": [
        [
          "태스크 프로세스가 컨테이너 메모리 한도를 넘어 종료됨",
          "The task process exceeded its container memory limit and was killed"
        ],
        [
          "HDFS 디스크가 가득 참",
          "HDFS disks are full"
        ],
        [
          "리듀서 수가 부족해 셔플이 실패함",
          "The shuffle failed because there were too few reducers"
        ],
        [
          "입력 데이터 형식 오류",
          "An input data format error"
        ]
      ],
      "explanation": [
        "로그는 컨테이너 물리 메모리 초과로 종료됐다는 사실만 보여 준다. 다음 단계는 해당 태스크의 메모리 설정(mapreduce.reduce.memory.mb와 힙)과 실제 사용량을 함께 보는 것이다.",
        "The log only shows the container was killed for exceeding physical memory. Next, compare the task memory settings (mapreduce.reduce.memory.mb and heap) with actual use."
      ],
      "concept": "container-memory-kill",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/mapred-default.xml"
    },
    {
      "prompt": [
        "리듀서 100개 중 99개는 2분에 끝나고 1개가 3시간째다. 그 리듀서의 Reduce input records는 4천만, 나머지는 약 20만. 가장 근거 있는 진단은?",
        "99 of 100 reducers finish in 2 minutes; one runs 3 hours. Its Reduce input records are 40M versus about 200K for others. Best-supported diagnosis?"
      ],
      "choices": [
        [
          "특정 키(들)에 데이터가 몰린 파티션 쏠림",
          "Partition skew: data concentrated on certain key(s)"
        ],
        [
          "그 노드의 하드웨어가 느림",
          "That node's hardware is slow"
        ],
        [
          "맵 태스크 수가 너무 적음",
          "Too few map tasks"
        ],
        [
          "리듀서 메모리가 너무 큼",
          "Reducer memory is set too high"
        ]
      ],
      "explanation": [
        "입력 레코드 수가 200배라는 증거는 처리량 차이를 직접 설명한다. 느린 노드라면 입력량은 비슷해야 하며, 같은 입력을 다른 노드로 돌려도 해결되지 않는다.",
        "A 200x input-record gap directly explains the runtime. A slow node would show similar input sizes, and rerunning the same partition elsewhere would not help."
      ],
      "concept": "reduce-skew-diagnosis",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "reduce()에서 values를 순회하며 각 Text 객체를 리스트에 add했다. 출력해 보니 리스트 항목이 모두 마지막 값과 같다. 원인은?",
        "In reduce(), each Text from values was added to a list. Printing shows every entry equals the last value. Cause?"
      ],
      "choices": [
        [
          "프레임워크가 값 객체를 재사용하므로 참조가 아니라 복사본을 저장해야 함",
          "The framework reuses the value object, so copies must be stored instead of references"
        ],
        [
          "Shuffle이 값을 하나만 전달함",
          "The shuffle delivered only one value"
        ],
        [
          "Combiner가 값을 덮어씀",
          "The Combiner overwrote the values"
        ],
        [
          "Partitioner가 같은 키를 여러 리듀서로 보냄",
          "The Partitioner sent the key to multiple reducers"
        ]
      ],
      "explanation": [
        "반복자는 같은 Writable 인스턴스에 다음 값을 덮어쓴다. 값 자체가 하나였다면 리스트 길이가 1이었을 것이다.",
        "The iterator refills the same Writable instance. If only one value had arrived, the list would have length 1."
      ],
      "concept": "writable-object-reuse",
      "reference": "https://hadoop.apache.org/docs/stable/api/org/apache/hadoop/mapreduce/Reducer.html"
    },
    {
      "prompt": [
        "잡은 성공했지만 출력이 비었다. 카운터: Map input records=1,000,000, Map output records=0, Reduce input records=0. 먼저 볼 곳은?",
        "The job succeeded but output is empty. Counters: Map input records=1,000,000; Map output records=0; Reduce input records=0. Where to look first?"
      ],
      "choices": [
        [
          "Mapper의 출력 조건·파싱 로직 — 입력은 읽었지만 아무것도 내보내지 않음",
          "Mapper emit conditions and parsing — input was read but nothing was emitted"
        ],
        [
          "Reducer의 합산 로직",
          "The Reducer's summing logic"
        ],
        [
          "출력 디렉터리 권한",
          "Output directory permissions"
        ],
        [
          "입력 경로가 비어 있음",
          "The input path is empty"
        ]
      ],
      "explanation": [
        "입력 레코드가 100만이므로 입력은 있었다. 맵 출력이 0이라 리듀서는 받은 것이 없어 Reducer를 고쳐도 소용없다.",
        "Input records are 1M, so input existed. Map output is 0, so reducers received nothing and changing the Reducer cannot help."
      ],
      "concept": "counter-based-diagnosis",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "잡은 성공했는데 외부 DB에 같은 행이 두 번 들어갔다. Mapper가 map() 안에서 DB에 직접 INSERT하며, 이력에 추측 실행 시도와 재시도가 보인다. 근거 있는 원인은?",
        "The job succeeded, yet an external DB has duplicate rows. The Mapper INSERTs directly in map(), and history shows speculative and retried attempts. Supported cause?"
      ],
      "choices": [
        [
          "같은 입력을 처리한 여러 시도가 모두 외부 부작용을 실행함",
          "Several attempts on the same input each performed the external side effect"
        ],
        [
          "Reducer가 키를 중복 집계함",
          "The Reducer double-counted keys"
        ],
        [
          "HashPartitioner가 같은 키를 두 리듀서로 보냄",
          "HashPartitioner sent one key to two reducers"
        ],
        [
          "입력 파일에 원래 중복이 있음이 확인됨",
          "The input is confirmed to contain duplicates"
        ]
      ],
      "explanation": [
        "커밋 과정은 OutputFormat으로 쓴 출력만 한 시도분으로 정리한다. map() 안의 외부 쓰기는 시도마다 실행된다. 입력 중복은 증거로 확인되지 않았다.",
        "Commit only reconciles output written through the OutputFormat; external writes in map() run on every attempt. Input duplicates are not shown by the evidence."
      ],
      "concept": "side-effects-duplicate-attempts",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "입력이 KB 단위 파일 50,000개다. 맵 태스크 50,000개가 각각 1초 일하고 대부분 시간이 태스크 시작에 쓰였다. 진단은?",
        "Input is 50,000 files of a few KB. 50,000 map tasks each work 1 s, with most time spent on task startup. Diagnosis?"
      ],
      "choices": [
        [
          "파일마다 분할이 생겨 태스크 오버헤드가 처리 시간보다 큼",
          "Each file gets its own split, so task overhead exceeds useful work"
        ],
        [
          "리듀서가 너무 적어 맵이 느려짐",
          "Too few reducers slow the maps"
        ],
        [
          "Combiner가 없어 맵이 느림",
          "The missing Combiner slows the maps"
        ],
        [
          "블록 복제 수가 너무 큼",
          "The block replication factor is too high"
        ]
      ],
      "explanation": [
        "FileInputFormat은 작은 파일을 합치지 않으므로 파일 하나가 맵 하나가 된다. 리듀서나 Combiner는 맵 시작 비용과 무관하다. 파일 병합이나 CombineFileInputFormat을 검토한다.",
        "FileInputFormat does not merge small files, so each becomes a map. Reducers and Combiners do not affect map startup; consider merging files or CombineFileInputFormat."
      ],
      "concept": "small-files-overhead",
      "reference": "https://hadoop.apache.org/docs/stable/api/org/apache/hadoop/mapreduce/lib/input/CombineFileInputFormat.html"
    },
    {
      "prompt": [
        "로컬 실행은 되는데 클러스터의 맵 태스크가 ClassNotFoundException(외부 라이브러리 클래스)으로 실패한다. 근거 있는 원인은?",
        "It runs locally, but cluster map tasks fail with ClassNotFoundException for a third-party library class. Supported cause?"
      ],
      "choices": [
        [
          "라이브러리 jar가 태스크 클래스패스로 배포되지 않음(-libjars 또는 잡 jar 포함 필요)",
          "The library jar was not shipped to task classpaths (needs -libjars or inclusion in the job jar)"
        ],
        [
          "입력 데이터 형식이 틀림",
          "The input data format is wrong"
        ],
        [
          "리듀서 수가 0임",
          "The reducer count is zero"
        ],
        [
          "출력 디렉터리가 이미 있음",
          "The output directory already exists"
        ]
      ],
      "explanation": [
        "태스크는 다른 노드의 JVM에서 실행되어 로컬 클래스패스를 보지 못한다. 클래스 로딩 오류는 데이터나 출력 경로와 관계없다.",
        "Tasks run in JVMs on other nodes and do not see the local classpath. A class-loading error is unrelated to data or output paths."
      ],
      "concept": "task-classpath-libjars",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "숫자 ID를 Text 키로 내보냈더니 출력 순서가 \"10, 100, 9\"였다. 이 순서의 원인은?",
        "Numeric IDs were emitted as Text keys, and output order is \"10, 100, 9\". What explains the order?"
      ],
      "choices": [
        [
          "Text 키는 바이트(사전식) 순서로 정렬됨",
          "Text keys sort in byte (lexicographic) order"
        ],
        [
          "Shuffle이 키를 무작위로 섞음",
          "The shuffle randomizes keys"
        ],
        [
          "리듀서가 정렬을 건너뜀",
          "The reducer skipped sorting"
        ],
        [
          "Partitioner가 순서를 정함",
          "The Partitioner determines the order"
        ]
      ],
      "explanation": [
        "키는 키 타입의 비교 규칙으로 정렬된다. 문자열 \"100\"은 \"9\"보다 앞선다. 숫자 순서가 필요하면 IntWritable 같은 숫자 키나 비교기를 쓴다.",
        "Keys sort by their type's comparator; the string \"100\" precedes \"9\". For numeric order use a numeric key like IntWritable or a comparator."
      ],
      "concept": "key-comparator-text-order",
      "reference": "https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    }
  ]
} satisfies AuthoredLesson;
