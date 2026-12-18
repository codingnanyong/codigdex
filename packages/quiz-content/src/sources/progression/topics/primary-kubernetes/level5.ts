import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "자동 확장 지표·자원·병목·안정성을 함께 설계합니다.",
    "Integrate autoscaling metrics, resources, bottlenecks and stability."
  ],
  "example": "HPA target CPU utilization = usage / request; validate metric availability",
  "questions": [
    {
      "prompt": [
        "CPU 사용률 기반 HPA가 값을 계산 못하고 CPU requests가 없다. 해결·검증은?",
        "CPU-utilization HPA cannot calculate a value; CPU requests are absent. What should be done?"
      ],
      "choices": [
        [
          "관련 CPU requests 지정 후 메트릭·확장 확인",
          "Set relevant CPU requests, then verify metrics and scaling"
        ],
        [
          "CPU limits만 무조건 증가",
          "Only increase CPU limits"
        ],
        [
          "Service를 공개로 전환",
          "Make the Service public"
        ],
        [
          "Secret을 다시 인코딩",
          "Reencode the Secret"
        ]
      ],
      "explanation": [
        "사용률 목표는 사용량을 요청량과 비교하므로 요청량이 필요합니다.",
        "Utilization targets compare usage to requests, requiring requests."
      ],
      "concept": "hpa-requests",
      "reference": "https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/"
    },
    {
      "prompt": [
        "4개 Pod의 평균 CPU 사용률 80%, 목표 40%다. 제한·오차를 무시한 계산은?",
        "Four Pods average 80% CPU against a 40% target. Ignoring caps and tolerance, what is the desired count?"
      ],
      "choices": [
        [
          "8개, 이후 용량과 실제 결과 확인",
          "Eight, then verify capacity and observed behavior"
        ],
        [
          "2개, CPU를 절반으로",
          "Two, halving CPU"
        ],
        [
          "4개, 목표가 영향 없음",
          "Four; target has no effect"
        ],
        [
          "16개, 비율을 두 번 적용",
          "Sixteen, applying the ratio twice"
        ]
      ],
      "explanation": [
        "기본 비례식은 현재 수 곱하기 현재값 나누기 목표값입니다.",
        "The basic ratio is current replicas times observed value divided by target."
      ],
      "concept": "hpa-ratio",
      "reference": "https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/"
    },
    {
      "prompt": [
        "큐가 쌓이는데 CPU는 낮다. 확장 설계는?",
        "Queue backlog grows while CPU stays low. Which scaling design fits?"
      ],
      "choices": [
        [
          "큐 지표 기반 확장과 처리량·병목 검증",
          "Scale on a queue metric and verify throughput and bottlenecks"
        ],
        [
          "CPU 임계값만 계속 높이기",
          "Keep raising the CPU threshold"
        ],
        [
          "메트릭 없이 최대 수로 고정",
          "Fix maximum replicas without metrics"
        ],
        [
          "Service 이름만 변경",
          "Rename the Service only"
        ]
      ],
      "explanation": [
        "지표는 실제 처리 수요를 반영해야 합니다.",
        "Metrics should reflect actual processing demand."
      ],
      "concept": "hpa-queue",
      "reference": "https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/"
    },
    {
      "prompt": [
        "Pod를 늘려도 DB 쓰기 병목으로 지연이 악화된다. 대응은?",
        "More Pods worsen latency because DB writes are bottlenecked. What should be done?"
      ],
      "choices": [
        [
          "확장 상한·동시성 제한과 DB 용량 개선을 검증",
          "Verify replica caps, concurrency limits and DB capacity improvements"
        ],
        [
          "Pod 수만 무한히 증가",
          "Increase Pods without bound"
        ],
        [
          "DB 오류를 숨기기",
          "Hide database errors"
        ],
        [
          "메트릭 수집 중단",
          "Stop collecting metrics"
        ]
      ],
      "explanation": [
        "다운스트림 병목은 프런트 Pod 증가만으로 해결되지 않습니다.",
        "Adding front-end Pods alone does not solve a downstream bottleneck."
      ],
      "concept": "hpa-downstream",
      "reference": "https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/"
    },
    {
      "prompt": [
        "HPA가 Pod를 늘렸지만 Pending이고 노드가 꽉 찼다. 계획은?",
        "HPA increases replicas, but new Pods remain Pending on full nodes. What is needed?"
      ],
      "choices": [
        [
          "노드 용량 확장 경로와 스케줄링 제약 확인",
          "Verify node capacity scaling and scheduling constraints"
        ],
        [
          "HPA가 자동으로 노드도 만든다고 가정",
          "Assume HPA automatically creates nodes"
        ],
        [
          "Pod IP만 변경",
          "Only change Pod IPs"
        ],
        [
          "Secret 크기 축소",
          "Only shrink Secrets"
        ]
      ],
      "explanation": [
        "Pod 확장과 노드 확장은 별도 제어입니다.",
        "Pod scaling and node scaling are separate controls."
      ],
      "concept": "hpa-node-capacity",
      "reference": "https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/"
    },
    {
      "prompt": [
        "짧은 지표 요동에 Pod 수가 계속 오르내린다. 개선·검증은?",
        "Brief metric fluctuations repeatedly change replica count. What should be tuned and tested?"
      ],
      "choices": [
        [
          "안정화 구간·확장 속도 정책과 수요 추종성",
          "Stabilization windows, scaling rates and demand response"
        ],
        [
          "모든 지표를 제거",
          "Remove all metrics"
        ],
        [
          "최소 수를 항상 0으로",
          "Always set minimum replicas to zero"
        ],
        [
          "CPU requests를 삭제",
          "Delete CPU requests"
        ]
      ],
      "explanation": [
        "요동 억제와 필요한 대응 속도를 함께 확인합니다.",
        "Verify both oscillation resistance and needed responsiveness."
      ],
      "concept": "hpa-stabilization",
      "reference": "https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/"
    },
    {
      "prompt": [
        "메트릭 장애로 수요를 알 수 없다. 안전한 운영 설계는?",
        "Metrics are unavailable, so demand is unknown. Which operating design is sound?"
      ],
      "choices": [
        [
          "최소 용량·메트릭 장애 경보·복구 후 확장 검증",
          "Minimum capacity, metric-failure alerts and scaling checks after recovery"
        ],
        [
          "장애를 0 수요로 단정",
          "Treat failure as zero demand"
        ],
        [
          "모든 Pod를 즉시 삭제",
          "Immediately delete all Pods"
        ],
        [
          "메트릭 오류를 성공으로 기록",
          "Record metric errors as success"
        ]
      ],
      "explanation": [
        "측정 부재를 실제 수요 부재로 취급하면 안 됩니다.",
        "Missing measurement is not evidence of no demand."
      ],
      "concept": "hpa-missing-metric",
      "reference": "https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/"
    },
    {
      "prompt": [
        "새 Pod 시작에 3분, 트래픽 급증은 30초다. 대응은?",
        "New Pods need three minutes to start, but traffic spikes in thirty seconds. What is appropriate?"
      ],
      "choices": [
        [
          "여유 최소 용량·사전 확장과 부하 시험",
          "Maintain headroom, scale ahead and run load tests"
        ],
        [
          "HPA 목표만 올리기",
          "Only raise the HPA target"
        ],
        [
          "준비 검사 제거",
          "Remove readiness checks"
        ],
        [
          "시작 시간을 무시",
          "Ignore startup time"
        ]
      ],
      "explanation": [
        "반응형 확장은 준비 지연을 없애지 않습니다.",
        "Reactive scaling does not eliminate startup delay."
      ],
      "concept": "hpa-startup",
      "reference": "https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/"
    },
    {
      "prompt": [
        "확장하면 새 Pod도 공용 API 제한에 걸린다. 필요한 제어는?",
        "New replicas hit a shared API rate limit. What controls are needed?"
      ],
      "choices": [
        [
          "전역 호출 예산·백오프와 확장 효과 검증",
          "A shared call budget, backoff and verification of scaling benefit"
        ],
        [
          "Pod별 제한 없이 호출 증가",
          "Increase calls without per-Pod limits"
        ],
        [
          "오류 응답만 삭제",
          "Delete only error responses"
        ],
        [
          "maxReplicas만 크게 변경",
          "Only increase maxReplicas"
        ]
      ],
      "explanation": [
        "공유 제한은 복제 수와 별도로 전체 호출량을 제어해야 합니다.",
        "A shared limit requires controlling total calls across replicas."
      ],
      "concept": "hpa-rate-limit",
      "reference": "https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/"
    },
    {
      "prompt": [
        "HPA와 수동 배포 도구가 replicas를 번갈아 덮어쓴다. 해결은?",
        "HPA and a deployment tool repeatedly overwrite replicas. What should change?"
      ],
      "choices": [
        [
          "복제 수 제어 주체를 정리하고 부하 변화로 검증",
          "Establish clear replica ownership and verify under changing load"
        ],
        [
          "두 도구의 갱신 주기만 같게",
          "Only make update intervals equal"
        ],
        [
          "Pod 레이블 삭제",
          "Delete Pod labels"
        ],
        [
          "Service 포트 변경",
          "Change the Service port"
        ]
      ],
      "explanation": [
        "같은 원하는 상태 필드의 상충 제어를 제거해야 합니다.",
        "Remove conflicting control of the same desired-state field."
      ],
      "concept": "hpa-control-conflict",
      "reference": "https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/"
    }
  ]
} satisfies AuthoredLesson;
