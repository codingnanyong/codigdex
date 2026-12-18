import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Hadoop 클러스터 제약을 통합해 계획하고 검증한다.",
    "Plan and verify the Hadoop cluster under combined constraints."
  ],
  "example": "verify storage health + compute headroom + retry semantics + final results",
  "questions": [
    {
      "prompt": [
        "DN/NM 공용 호스트 두 대를 제거하되 복제와 계산 SLO를 지켜야 한다. 순서는?\n\nSome blocks are under-replicated; remaining compute capacity is tight.",
        "Two shared DN/NM hosts must be removed while preserving replication and compute SLOs. Which sequence fits?\n\nSome blocks are under-replicated; remaining compute capacity is tight."
      ],
      "choices": [
        [
          "저장·계산 여유를 확보하고 각 서비스를 drain, 블록·재실행·핵심 작업 결과를 확인 후 제거",
          "Establish storage/compute headroom, drain both services, verify blocks/reexecution/critical jobs, then remove"
        ],
        [
          "DN 상태만 보고 즉시 두 대 종료",
          "Stop both immediately based only on DN state"
        ],
        [
          "map 출력만 백업하고 입력 복제 무시",
          "Back up only map output and ignore input replication"
        ],
        [
          "HA가 있으므로 용량 계산 생략",
          "Skip capacity calculations because HA exists"
        ]
      ],
      "explanation": [
        "호스트 제거는 저장과 계산 두 경로에 동시에 영향을 줍니다.",
        "Host removal affects storage and compute paths together."
      ],
      "concept": "hadoop-l5-q1",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "대형 DistCp와 운영 작업을 함께 돌린다. 총 저장 대역 600MB/s 중 운영 350과 여유 50을 남길 설정은?\n\nAssume each active map reaches its per-map bandwidth cap; available compute permits every proposed map count.",
        "Large DistCp must coexist with production. Which configuration leaves 350MB/s for production and 50MB/s headroom out of 600MB/s?\n\nAssume each active map reaches its per-map bandwidth cap; available compute permits every proposed map count."
      ],
      "choices": [
        [
          "8 maps ×25MB/s",
          "8 maps ×25MB/s"
        ],
        [
          "16 maps ×20MB/s",
          "16 maps ×20MB/s"
        ],
        [
          "12 maps ×25MB/s",
          "12 maps ×25MB/s"
        ],
        [
          "10 maps ×30MB/s",
          "10 maps ×30MB/s"
        ]
      ],
      "explanation": [
        "복사 예산은 200MB/s이며 8×25만 이를 넘지 않습니다. map 수와 map별 제한을 함께 계산해야 합니다.",
        "Copy budget is 200MB/s; only 8×25 fits. Combine map count and per-map caps."
      ],
      "concept": "hadoop-l5-q2",
      "reference": "https://hadoop.apache.org/docs/current/hadoop-distcp/DistCp.html"
    },
    {
      "prompt": [
        "rack 장애 훈련에서 입력은 읽히지만 shuffle 파일이 유실되고 작업 시간이 2배다. 인수 결론은?\n\nRecovery target includes both correct outputs and a 30-minute completion SLO; observed completion=50 minutes.",
        "A rack-failure drill preserves input reads but loses shuffle files and doubles job duration. Which acceptance conclusion fits?\n\nRecovery target includes both correct outputs and a 30-minute completion SLO; observed completion=50 minutes."
      ],
      "choices": [
        [
          "정확한 재계산과 용량·시간 기준을 별도 확인하며 현재 시간 기준 위반을 개선",
          "Verify recomputation correctness separately from capacity/time and fix the current duration failure"
        ],
        [
          "입력이 있으므로 전체 통과",
          "Pass everything because inputs exist"
        ],
        [
          "출력이 조금만 달라도 정상",
          "Treat changed output as normal"
        ],
        [
          "HA 표시만 보고 종료",
          "Close after checking HA indicators"
        ]
      ],
      "explanation": [
        "데이터 생존과 성능 목표 충족은 다른 복구 기준입니다.",
        "Data survival and performance-target compliance are separate recovery gates."
      ],
      "concept": "hadoop-l5-q3",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "저장·계산 서비스 버전을 올린다. 구 작업과 롤백 창을 유지하려면 어떤 검증 묶음이 필요한가?\n\nClients, HDFS access, shuffle behavior, and security may cross version boundaries.",
        "Storage and compute services are being upgraded. Which verification bundle preserves old jobs and the rollback window?\n\nClients, HDFS access, shuffle behavior, and security may cross version boundaries."
      ],
      "choices": [
        [
          "호환 행렬·백업·순차 변경과 실제 저장/계산/security canary·복구 조합을 시험",
          "Test compatibility/backups/rolling order and real storage/compute/security canaries plus recovery combinations"
        ],
        [
          "관리 화면 버전만 비교",
          "Compare only dashboard version strings"
        ],
        [
          "모든 호스트를 동시에 재시작",
          "Restart every host simultaneously"
        ],
        [
          "구 아티팩트를 먼저 삭제",
          "Delete old artifacts first"
        ]
      ],
      "explanation": [
        "하위 서비스 하나의 정상 상태만으로 전체 실행 경로의 호환을 판단할 수 없습니다.",
        "One service's health does not establish compatibility of the full execution path."
      ],
      "concept": "hadoop-l5-q4",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "보안 작업은 18시간 걸리는데 자격 증명 갱신은 8시간 경계에서 필요하다. 배포 전 시험은?\n\nSubmission succeeds, but only a ten-minute smoke test has run.",
        "A secure job lasts eighteen hours and credential renewal is required across an eight-hour boundary. What should be tested before deployment?\n\nSubmission succeeds, but only a ten-minute smoke test has run."
      ],
      "choices": [
        [
          "시간 경계를 넘는 HDFS I/O·갱신·재시도·권한 거부를 대표 경로로 시험",
          "Test HDFS I/O, renewal, retries, and denied access across the time boundary on representative paths"
        ],
        [
          "제출 성공만으로 완료",
          "Complete from submission success alone"
        ],
        [
          "작업 이름에 secure 추가",
          "Add secure to the job name"
        ],
        [
          "모든 경로에 관리자 권한 부여",
          "Grant administrator rights everywhere"
        ]
      ],
      "explanation": [
        "짧은 제출 시험은 장기 실행의 자격 증명 생명주기를 검증하지 못합니다.",
        "A short submission test does not verify the credential lifecycle of a long-running job."
      ],
      "concept": "hadoop-l5-q5",
      "reference": "https://hadoop.apache.org/docs/current/hadoop-project-dist/hadoop-common/SecureMode.html"
    },
    {
      "prompt": [
        "클러스터를 늘리자는 제안이 있지만 CPU는 20%, 네트워크는 포화, reduce 한 개가 대부분 시간을 쓴다. 먼저 할 일은?\n\nInput and output sizes are stable; skew is suspected.",
        "Scaling is proposed, but CPU is at 20%, the network is saturated, and one reducer dominates runtime. What should come first?\n\nInput and output sizes are stable; skew is suspected."
      ],
      "choices": [
        [
          "shuffle·키 분포·I/O·네트워크를 분리 측정하고 skew·배치를 수정한 대조 실행",
          "Measure shuffle/key distribution/I/O/network separately and compare a skew/placement correction"
        ],
        [
          "CPU 노드만 두 배 추가",
          "Only double compute nodes"
        ],
        [
          "로그만 더 짧게 저장",
          "Only shorten logs"
        ],
        [
          "reduce 수를 무조건 1로 고정",
          "Always force one reducer"
        ]
      ],
      "explanation": [
        "병목이 아닌 자원 증설은 효과가 없을 수 있습니다. 관측 근거로 병목을 좁혀야 합니다.",
        "Adding non-bottleneck capacity may not help. Use evidence to isolate the bottleneck."
      ],
      "concept": "hadoop-l5-q6",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "원본 클러스터를 폐기하려 하지만 복사 중 원본이 변했고 ACL 보존도 미검증이다. 전환 조건은?\n\nProduction jobs need a consistent dataset and authorized access on the destination.",
        "The source cluster is to be retired, but it changed during copying and ACL preservation is unverified. What is the cutover condition?\n\nProduction jobs need a consistent dataset and authorized access on the destination."
      ],
      "choices": [
        [
          "안정된 원본 기준으로 내용·메타데이터·권한·실제 작업과 복구 사본을 검증 후 전환",
          "Verify contents/metadata/permissions/real jobs and a recovery copy against a stable source reference before cutover"
        ],
        [
          "DistCp 종료 코드만 0이면 폐기",
          "Retire when DistCp exits zero"
        ],
        [
          "파일 수가 비슷하면 충분",
          "Similar file counts suffice"
        ],
        [
          "새 URL만 공지",
          "Only announce a new URL"
        ]
      ],
      "explanation": [
        "전송 완료와 서비스 전환 준비는 다릅니다. 데이터 일관성과 실행 권한까지 확인해야 합니다.",
        "Transfer completion is not cutover readiness. Verify consistency and execution authorization too."
      ],
      "concept": "hadoop-l5-q7",
      "reference": "https://hadoop.apache.org/docs/current/hadoop-distcp/DistCp.html"
    },
    {
      "prompt": [
        "map 작업이 외부 API를 호출하며 task 재시도와 호스트 장애가 모두 발생할 수 있다. 중복 업무 효과를 막는 설계는?\n\nThe API supports an operation key and result lookup; one source record represents one logical operation.",
        "Maps call an external API and both task retries and host failures can occur. Which design prevents duplicated business effects?\n\nThe API supports an operation key and result lookup; one source record represents one logical operation."
      ],
      "choices": [
        [
          "논리 레코드의 안정된 key·결과 조회·응답 유실/재실행 시험과 결과 대사",
          "Use a stable logical-record key, result lookup, lost-response/rerun tests, and reconciliation"
        ],
        [
          "시도마다 새 key 사용",
          "Use a new key per attempt"
        ],
        [
          "task retry만 0으로 설정",
          "Only set task retries to zero"
        ],
        [
          "map 출력 파일명만 유일하게 함",
          "Only make output filenames unique"
        ]
      ],
      "explanation": [
        "시도 ID와 논리 업무 ID를 구분해야 호스트·네트워크 실패 후에도 같은 작업으로 복구됩니다.",
        "Separate attempt identity from logical operation identity to recover safely after host or network failures."
      ],
      "concept": "hadoop-l5-q8",
      "reference": "https://hadoop.apache.org/docs/current/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html"
    },
    {
      "prompt": [
        "호스트 장애 뒤 작업 상태는 성공인데 합계가 다르다. 복구 완료 전 대조할 자료는?\n\nLost maps reran; some external side effects and reduce inputs may have been duplicated.",
        "Job state reports success after a host failure, but totals differ. What must be reconciled before recovery completion?\n\nLost maps reran; some external side effects and reduce inputs may have been duplicated."
      ],
      "choices": [
        [
          "DN/NM 상태·재실행 이력·입력/중간/최종 결과와 외부 효과를 고정 기준에 대조",
          "Reconcile DN/NM state, retry history, inputs/intermediates/final output, and external effects against a fixed reference"
        ],
        [
          "UI의 성공 배지만",
          "Only the successful UI badge"
        ],
        [
          "실행 시간을 더 길게 표시",
          "Display a longer duration"
        ],
        [
          "최종 합계를 임의 보정",
          "Arbitrarily adjust the final total"
        ]
      ],
      "explanation": [
        "스케줄러의 성공 상태와 업무 결과의 정확성은 각각 검증해야 합니다.",
        "Verify scheduler success and business correctness separately."
      ],
      "concept": "hadoop-l5-q9",
      "reference": "https://hadoop.apache.org/docs/current/"
    },
    {
      "prompt": [
        "HDFS와 shuffle이 같은 디스크를 쓰며 배치 작업을 제한하려 한다. 성공 기준은?\n\nProduction read p95<=100ms; batch completion<=40m; candidate A=(80ms,55m), B=(95ms,35m).",
        "HDFS and shuffle share disks, and a batch limit is proposed. What is the success criterion?\n\nProduction read p95<=100ms; batch completion<=40m; candidate A=(80ms,55m), B=(95ms,35m)."
      ],
      "choices": [
        [
          "B: 두 서비스 기준 동시 충족",
          "B: both service gates pass"
        ],
        [
          "A: 읽기가 더 빠름",
          "A: reads are faster"
        ],
        [
          "A와 B 모두 같은 성공",
          "Both are equivalent successes"
        ],
        [
          "평균 디스크 사용률만 보면 됨",
          "Only mean disk utilization matters"
        ]
      ],
      "explanation": [
        "한 경로를 희생해 다른 경로만 개선한 결과는 공동 목표를 만족하지 않습니다.",
        "Improving one path at the expense of the other does not meet the joint objective."
      ],
      "concept": "hadoop-l5-q10",
      "reference": "https://hadoop.apache.org/docs/current/"
    }
  ]
} satisfies AuthoredLesson;
