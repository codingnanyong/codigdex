import type { QuizQuestion } from "@codigdex/game-core/domain/chapters/types";
import { question } from "../question";

const questions = [
  question(
    [
      "호스트 RAM은 남는데 컨테이너가 OOM이다. 비교할 근거는?\n\nHost available=8 GiB; container limit=512 MiB; workload peak=700 MiB.",
      "A container is OOM-killed despite free host RAM. What evidence matters?\n\nHost available=8 GiB; container limit=512 MiB; workload peak=700 MiB."
    ],
    [
      [
        "cgroup 한도·사용량·OOM 이벤트",
        "Cgroup limit, usage, OOM events"
      ],
      [
        "호스트 파일 이름",
        "Host filenames"
      ],
      [
        "셸 색상",
        "Shell colors"
      ],
      [
        "배포판 로고",
        "Distribution logo"
      ]
    ],
    0,
    [
      "컨테이너 한도는 호스트 여유와 별개입니다.",
      "The container limit is independent of host headroom."
    ]
  ),
  question(
    [
      "df는 가득 찼는데 du는 작다. 삭제된 로그가 열린 상태라면?\n\nBlocks remain allocated; service supports safe log reopen.",
      "df is full but du is small. A deleted log remains open. What addresses it?\n\nBlocks remain allocated; service supports safe log reopen."
    ],
    [
      [
        "열린 삭제 파일 확인 후 안전한 재오픈",
        "Inspect deleted open files and safely reopen logs"
      ],
      [
        "같은 이름 빈 파일만 삭제",
        "Only delete an empty replacement"
      ],
      [
        "RAM 증설",
        "Add RAM"
      ],
      [
        "df 무시",
        "Ignore df"
      ]
    ],
    0,
    [
      "삭제 후에도 열린 참조가 있으면 블록이 유지될 수 있습니다.",
      "Open references can retain blocks after unlinking."
    ]
  ),
  question(
    [
      "용량 40% 사용인데 작은 파일 생성이 ENOSPC다. 다음 확인은?\n\nMillions of small files; byte capacity remains.",
      "Bytes are 40% used, but tiny file creation returns ENOSPC. What next?\n\nMillions of small files; byte capacity remains."
    ],
    [
      [
        "inode 사용량·파일시스템 한도",
        "Inode usage and filesystem limits"
      ],
      [
        "CPU 주파수만",
        "Only CPU frequency"
      ],
      [
        "DNS만",
        "Only DNS"
      ],
      [
        "커널 문자열만",
        "Only kernel version text"
      ]
    ],
    0,
    [
      "바이트와 inode 등 자원 한도는 다릅니다.",
      "Free bytes do not ensure available inodes or other filesystem resources."
    ]
  ),
  question(
    [
      "서비스 active지만 구매 API는 503이다. 배포 기준 보완은?\n\nProcess runs; DB credentials invalid.",
      "Service is active but purchase API returns 503. What should deployment success include?\n\nProcess runs; DB credentials invalid."
    ],
    [
      [
        "준비 상태·의존성·핵심 요청 검사",
        "Readiness, dependencies, core request checks"
      ],
      [
        "active만 확인",
        "Only active state"
      ],
      [
        "이름만 확인",
        "Only service name"
      ],
      [
        "PID 1만 확인",
        "Only PID 1"
      ]
    ],
    0,
    [
      "프로세스 생존은 업무 준비 완료와 다릅니다.",
      "Process liveness does not establish business readiness."
    ]
  ),
  question(
    [
      "CPU 15%인데 지연이 늘고 I/O wait가 높다. 우선 조사 대상은?\n\nDisk latency rose from 2 ms to 180 ms.",
      "CPU is 15%, latency rises, and I/O wait is high. What first?\n\nDisk latency rose from 2 ms to 180 ms."
    ],
    [
      [
        "스토리지 지연·대기열·I/O 패턴",
        "Storage latency, queues, I/O patterns"
      ],
      [
        "CPU만 무조건 증가",
        "Unconditionally add only CPUs"
      ],
      [
        "주석 수 감소",
        "Reduce comments"
      ],
      [
        "시간대 변경",
        "Change timezone"
      ]
    ],
    0,
    [
      "관측된 병목과 관련된 자원부터 조사합니다.",
      "Investigate resources consistent with the observed bottleneck."
    ]
  ),
  question(
    [
      "프로세스 하나만 EMFILE이다. FD가 계속 늘어난다면?\n\nHost headroom exists; process approaches its soft limit.",
      "Only one process reports EMFILE while its descriptors keep growing. What fits?\n\nHost headroom exists; process approaches its soft limit."
    ],
    [
      [
        "FD 누수·프로세스 한도 확인과 수정",
        "Inspect descriptor leak and process limit, then fix"
      ],
      [
        "RAM만 증설",
        "Only add RAM"
      ],
      [
        "파일 이름 단축",
        "Shorten filenames"
      ],
      [
        "한도 무한 증가 후 종료",
        "Raise limit indefinitely and stop"
      ]
    ],
    0,
    [
      "누수와 한도를 함께 확인해야 재발을 막습니다.",
      "Address both leaks and limits to prevent recurrence."
    ]
  ),
  question(
    [
      "호스트 16코어지만 quota는 2코어다. 8 worker에서 throttling 증가 시?\n\nCPU-bound; memory/I/O not saturated.",
      "Host has 16 cores, quota is two; eight workers increase throttling. What matters?\n\nCPU-bound; memory/I/O not saturated."
    ],
    [
      [
        "quota 기준 동시성·처리량 측정",
        "Measure concurrency/throughput against quota"
      ],
      [
        "호스트 기준 worker 32",
        "Raise workers to 32 from host count"
      ],
      [
        "quota 표시용으로 무시",
        "Ignore quota as cosmetic"
      ],
      [
        "디스크 삭제",
        "Delete disk files"
      ]
    ],
    0,
    [
      "실제 CPU 예산이 유효 병렬성을 제한합니다.",
      "Actual CPU budget constrains effective parallelism."
    ]
  ),
  question(
    [
      "컨테이너 PID 1과 호스트 PID가 다른 이유는?\n\nBoth identify the same running process.",
      "Why can container PID 1 have another host PID?\n\nBoth identify the same running process."
    ],
    [
      [
        "PID namespace별 번호 차이",
        "Different numbering across PID namespaces"
      ],
      [
        "반드시 두 프로세스",
        "Necessarily two processes"
      ],
      [
        "반드시 다른 커널",
        "Necessarily different kernels"
      ],
      [
        "PID는 파일 크기",
        "PID means file size"
      ]
    ],
    0,
    [
      "프로세스 번호는 namespace 관점과 함께 해석합니다.",
      "Interpret PIDs in their namespace context."
    ]
  ),
  question(
    [
      "free는 작지만 available은 크고 지연도 정상이다. 판단은?\n\nReclaimable page cache is large; no limit events.",
      "Free is small, available is large, latency normal. What follows?\n\nReclaimable page cache is large; no limit events."
    ],
    [
      [
        "캐시 회수 가능성·압력·한도 함께 확인",
        "Consider reclaimability, pressure, and limits"
      ],
      [
        "즉시 OOM 확정",
        "Immediate OOM is certain"
      ],
      [
        "캐시는 절대 회수 불가",
        "Cache never reclaimable"
      ],
      [
        "향후 OOM 절대 불가",
        "Future OOM impossible"
      ]
    ],
    0,
    [
      "단일 free 값만으로 압력을 단정하지 않습니다.",
      "One free value does not establish memory pressure."
    ]
  ),
  question(
    [
      "swap과 p99가 함께 급증했다. working set 감소 수정의 성공 기준은?\n\nTarget p99<200 ms at production-like load.",
      "Swap and p99 spike together. What validates a smaller-working-set fix?\n\nTarget p99<200 ms at production-like load."
    ],
    [
      [
        "동일 부하에서 압력·swap·p99 비교",
        "Compare pressure, swap, p99 under matched load"
      ],
      [
        "swap 0만 검사",
        "Check only zero swap"
      ],
      [
        "유휴 평균만 비교",
        "Compare idle mean only"
      ],
      [
        "OOM 로그 삭제",
        "Delete OOM logs"
      ]
    ],
    0,
    [
      "자원 지표와 사용자 목표를 함께 검증합니다.",
      "Validate resource behavior and user targets together."
    ]
  ),
  question(
    [
      "커널 업그레이드 뒤 NIC가 사라졌다. 복구·진단 계획은?\n\nOld kernel worked; console and old boot entry available.",
      "A NIC disappears after a kernel upgrade. Which recovery/diagnosis plan fits?\n\nOld kernel worked; console and old boot entry available."
    ],
    [
      [
        "이전 부팅 경로 보존·드라이버/로그·호환 재현",
        "Keep old boot recovery, inspect drivers/logs, reproduce compatibility"
      ],
      [
        "네트워크 설정 무작위 삭제",
        "Randomly delete network settings"
      ],
      [
        "부트로더 제거",
        "Remove bootloader"
      ],
      [
        "앱 버그로 확정",
        "Declare an app bug"
      ]
    ],
    0,
    [
      "복구를 유지하며 커널·드라이버 차이를 확인합니다.",
      "Preserve recovery while investigating kernel/driver differences."
    ]
  ),
  question(
    [
      "PID 1 shell wrapper가 앱에 종료 신호를 전달하지 않는다. 조사할 것은?\n\nWrapper launches child without exec or forwarding.",
      "A PID 1 shell wrapper does not pass termination signals to the app. What matters?\n\nWrapper launches child without exec or forwarding."
    ],
    [
      [
        "신호 전달·exec·자식 회수·종료 시간",
        "Signal forwarding, exec, child reaping, shutdown time"
      ],
      [
        "서비스 이름 길이",
        "Service name length"
      ],
      [
        "로그 색상",
        "Log color"
      ],
      [
        "태그 길이",
        "Tag length"
      ]
    ],
    0,
    [
      "PID 1의 신호와 자식 관리가 종료 동작에 영향을 줍니다.",
      "PID 1 signal and child management affect shutdown."
    ]
  ),
  question(
    [
      "inode 회수로 파일을 지우기 전 데이터 손실 방지 조건은?\n\nCache and business records share disk; backups unverified.",
      "What prevents data loss before deleting files to reclaim inodes?\n\nCache and business records share disk; backups unverified."
    ],
    [
      [
        "경로·보존·소유권·복구 확인 후 범위 제한",
        "Verify paths, retention, ownership, recovery; bound deletion"
      ],
      [
        "가장 큰 폴더 통째 삭제",
        "Delete largest folder entirely"
      ],
      [
        "이름 짧은 순 삭제",
        "Delete shortest names first"
      ],
      [
        "모든 파일 삭제",
        "Delete every file"
      ]
    ],
    0,
    [
      "자원 회수도 보존 경계를 지켜야 합니다.",
      "Resource reclamation must respect retention boundaries."
    ]
  ),
  question(
    [
      "worker 300MiB, 공통 200MiB, 한도 2048MiB다. 메모리만 고려한 최대 worker는?\n\nNo other allocations; integer worker count.",
      "Workers use 300 MiB each, overhead 200 MiB, limit 2048 MiB. What is the memory-only maximum?\n\nNo other allocations; integer worker count."
    ],
    [
      [
        "6",
        "6"
      ],
      [
        "5",
        "5"
      ],
      [
        "7",
        "7"
      ],
      [
        "8",
        "8"
      ]
    ],
    0,
    [
      "floor((2048-200)/300)=6이며 실전은 여유도 둡니다.",
      "floor((2048-200)/300)=6; production also needs headroom."
    ]
  ),
  question(
    [
      "panic 재부팅 뒤 앱 로그에 원인이 없다. 추가 근거는?\n\nPersistent kernel logs/crash dumps may exist; hardware errors possible.",
      "After panic/reboot, app logs lack a cause. What evidence is relevant?\n\nPersistent kernel logs/crash dumps may exist; hardware errors possible."
    ],
    [
      [
        "이전 부팅 커널 로그·dump·하드웨어 이벤트",
        "Previous-boot kernel logs, dumps, hardware events"
      ],
      [
        "현재 shell history만",
        "Only current shell history"
      ],
      [
        "페이지 제목만",
        "Only page title"
      ],
      [
        "Git 브랜치만",
        "Only Git branch"
      ]
    ],
    0,
    [
      "시스템 장애는 부팅 경계를 넘는 증거가 필요합니다.",
      "System failures need evidence across boot boundaries."
    ]
  ),
  question(
    [
      "잘못된 DB 자격으로 재시작 루프가 부하를 키운다. 대응은?\n\nEach restart immediately retries connections; rotation available.",
      "Invalid DB credentials cause a restart loop and overload. What fits?\n\nEach restart immediately retries connections; rotation available."
    ],
    [
      [
        "자격 수정·재시도 제한·준비 상태 검증",
        "Fix credentials, bound retries, verify readiness"
      ],
      [
        "재시작 무한 증가",
        "Increase restarts infinitely"
      ],
      [
        "DB 인증 영구 해제",
        "Disable DB auth permanently"
      ],
      [
        "active만 확인",
        "Only check active"
      ]
    ],
    0,
    [
      "영구 오류와 재시도 증폭을 함께 해결합니다.",
      "Address persistent error and retry amplification together."
    ]
  ),
  question(
    [
      "컨테이너 안 포트는 열렸지만 외부에서 닫혔다. 조사 경계는?\n\nApp listens only on 127.0.0.1 in its network namespace.",
      "Port is open inside but unreachable outside the container. What boundary matters?\n\nApp listens only on 127.0.0.1 in its network namespace."
    ],
    [
      [
        "listen 주소·namespace·매핑·방화벽",
        "Listen address, namespace, mapping, firewall"
      ],
      [
        "파일 이름 정렬",
        "Filename ordering"
      ],
      [
        "커널 제작자",
        "Kernel creator"
      ],
      [
        "swap 용량만",
        "Only swap capacity"
      ]
    ],
    0,
    [
      "loopback 청취와 외부 접근 경로는 다릅니다.",
      "Loopback listening and external access are different paths."
    ]
  ),
  question(
    [
      "정상 요청 최대 12초, 종료 유예 5초라 재시작 중 요청이 끊긴다. 계획은?\n\nApp supports graceful shutdown; traffic can be drained.",
      "Valid requests take up to twelve seconds; grace is five. Requests break on restart. Which plan fits?\n\nApp supports graceful shutdown; traffic can be drained."
    ],
    [
      [
        "신규 트래픽 배제·진행 요청 drain·충분한 유예 검증",
        "Stop new traffic, drain in-flight work, verify sufficient grace"
      ],
      [
        "SIGKILL 더 빨리",
        "Send SIGKILL sooner"
      ],
      [
        "timeout만 1초로 축소",
        "Only shorten timeout to one second"
      ],
      [
        "프로세스 수 표시만",
        "Only show process count"
      ]
    ],
    0,
    [
      "라우팅·요청 수명·종료를 함께 검증합니다.",
      "Validate routing, request lifetime, and shutdown together."
    ]
  ),
  question(
    [
      "OOM은 사라졌지만 p99는 480ms, 목표 200ms다. 복구 완료인가?\n\nErrors=0; latency target remains mandatory.",
      "OOM is gone, but p99 is 480 ms against a 200 ms target. Is recovery complete?\n\nErrors=0; latency target remains mandatory."
    ],
    [
      [
        "아니며 지연 목표도 충족해야 함",
        "No; latency target must also be met"
      ],
      [
        "오류 0이면 모두 충족",
        "Zero errors meets all targets"
      ],
      [
        "OOM만 없으면 완료",
        "No OOM means complete"
      ],
      [
        "가장 빠른 요청만 측정",
        "Measure only the fastest request"
      ]
    ],
    0,
    [
      "지표 하나의 개선이 전체 목표 충족은 아닙니다.",
      "Improving one metric does not meet all service goals."
    ]
  ),
  question(
    [
      "보안 커널 배포에 호환 드라이버와 복구 10분 이하가 필요하다. 후보는?\n\nA: compatible, tested recovery 8 min\nB: untested compatibility, recovery 5 min\nC: compatible, recovery 18 min\nD: incompatible, recovery 2 min",
      "A security kernel rollout needs compatible drivers and recovery within ten minutes. Which candidate fits?\n\nA: compatible, tested recovery 8 min\nB: untested compatibility, recovery 5 min\nC: compatible, recovery 18 min\nD: incompatible, recovery 2 min"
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
      "A만 두 필수 조건을 모두 만족합니다.",
      "Only A meets both mandatory conditions."
    ]
  )
] satisfies readonly QuizQuestion[];

export default questions;
