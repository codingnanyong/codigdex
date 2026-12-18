import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "Service와 Endpoint의 증거로 연결 문제를 진단합니다.",
    "Diagnose connectivity through Services and endpoints."
  ],
  "example": "Service selector app=api -> ready Pods with label app=api",
  "questions": [
    {
      "prompt": [
        "Service selector는 app=api, Pod 레이블은 app=web이다. Endpoint가 빈 이유는?",
        "A Service selects app=api, but Pods have app=web. Why are endpoints empty?"
      ],
      "choices": [
        [
          "레이블 선택이 일치하지 않는다",
          "The label selector does not match"
        ],
        [
          "Service 이름이 너무 짧다",
          "The Service name is too short"
        ],
        [
          "이미지 레이어가 많다",
          "There are too many image layers"
        ],
        [
          "CPU limit가 없어서다",
          "CPU limits are absent"
        ]
      ],
      "explanation": [
        "선택 조건에 맞는 Pod가 없습니다.",
        "No Pods match the selector."
      ],
      "concept": "service-selector",
      "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
    },
    {
      "prompt": [
        "Pod 앱은 8080에서 듣고 Service targetPort는 80이다. 연결 실패 원인은?",
        "The app listens on 8080, but Service targetPort is 80. Why do connections fail?"
      ],
      "choices": [
        [
          "목적 포트가 앱 리스너와 다르다",
          "The destination port differs from the app listener"
        ],
        [
          "Service port는 항상 8080이어야 한다",
          "Service port must always be 8080"
        ],
        [
          "Pod IP는 DNS로 못 푼다",
          "Pod IPs cannot be resolved by DNS"
        ],
        [
          "레이블에 숫자가 필요하다",
          "Labels must contain numbers"
        ]
      ],
      "explanation": [
        "targetPort는 실제 Pod 리스너를 가리켜야 합니다.",
        "targetPort must point at the actual Pod listener."
      ],
      "concept": "service-target-port",
      "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
    },
    {
      "prompt": [
        "Pod는 실행 중이나 readiness가 실패하고 Endpoint에 없다. 이유는?",
        "A Pod is running but fails readiness and is absent from ready endpoints. Why?"
      ],
      "choices": [
        [
          "실행 상태와 트래픽 준비 상태는 다르다",
          "Running and ready-to-serve are different states"
        ],
        [
          "ClusterIP는 실행 중 Pod를 금지한다",
          "ClusterIP forbids running Pods"
        ],
        [
          "Service가 이미지를 검사한다",
          "The Service scans images"
        ],
        [
          "DNS가 Pod를 삭제했다",
          "DNS deleted the Pod"
        ]
      ],
      "explanation": [
        "기본 서비스 대상은 준비된 Pod입니다.",
        "Normal service routing targets ready Pods."
      ],
      "concept": "service-not-ready",
      "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
    },
    {
      "prompt": [
        "같은 Namespace에서는 db가 되지만 다른 Namespace의 db는 안 된다. 원인은?",
        "db resolves locally but not to the intended db in another namespace. Why?"
      ],
      "choices": [
        [
          "짧은 이름이 현재 Namespace 기준이다",
          "The short name is scoped to the current namespace"
        ],
        [
          "Service는 다른 Namespace를 못 쓴다",
          "Services cannot be reached across namespaces"
        ],
        [
          "DNS는 노드 이름만 푼다",
          "DNS resolves only node names"
        ],
        [
          "포트가 443이 아니어서다",
          "The port is not 443"
        ]
      ],
      "explanation": [
        "다른 Namespace에는 namespace를 포함한 이름이 필요합니다.",
        "Use a namespace-qualified name for another namespace."
      ],
      "concept": "service-dns-scope",
      "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
    },
    {
      "prompt": [
        "ClusterIP Service에 인터넷에서 직접 접속하려 한다. 안 되는 주 이유는?",
        "An internet client tries to directly reach a ClusterIP Service. Why is that normally unavailable?"
      ],
      "choices": [
        [
          "ClusterIP는 클러스터 내부용이다",
          "ClusterIP is internal to the cluster"
        ],
        [
          "모든 Service는 읽기 전용이다",
          "Every Service is read-only"
        ],
        [
          "이미지 태그가 고정됐다",
          "The image tag is pinned"
        ],
        [
          "Pod에 볼륨이 없다",
          "Pods lack volumes"
        ]
      ],
      "explanation": [
        "외부 접근에는 별도 노출 경로가 필요합니다.",
        "External access requires a separate exposure path."
      ],
      "concept": "service-clusterip",
      "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
    },
    {
      "prompt": [
        "Endpoint와 포트는 정상인데 특정 Pod 간 통신만 차단된다. 조사할 것은?",
        "Endpoints and ports are correct, but only certain Pod-to-Pod connections fail. What should be inspected?"
      ],
      "choices": [
        [
          "적용된 NetworkPolicy",
          "Applied NetworkPolicies"
        ],
        [
          "이미지 설명 annotation",
          "The image-description annotation"
        ],
        [
          "빌드 캐시",
          "Build cache"
        ],
        [
          "컨테이너 로그 파일명",
          "Container log filename"
        ]
      ],
      "explanation": [
        "네트워크 정책은 선택한 트래픽을 제한할 수 있습니다.",
        "Network policies can restrict selected traffic."
      ],
      "concept": "service-network-policy",
      "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
    },
    {
      "prompt": [
        "Service DNS는 정상인데 연결이 거부된다. 앱은 Pod의 127.0.0.1에만 바인딩됐다. 원인은?",
        "DNS works, but connections are refused; the app binds only to 127.0.0.1 in the Pod. Why?"
      ],
      "choices": [
        [
          "Pod IP로 들어오는 연결을 듣지 않는다",
          "It is not listening for connections to the Pod IP"
        ],
        [
          "Service는 루프백만 사용한다",
          "Services use only loopback"
        ],
        [
          "DNS 이름은 반드시 IP와 같다",
          "A DNS name must equal the IP"
        ],
        [
          "Secret이 base64여서다",
          "The Secret is base64 encoded"
        ]
      ],
      "explanation": [
        "Service는 Pod IP로 전달하므로 적절한 인터페이스에서 들어야 합니다.",
        "Services forward to Pod IPs, requiring an appropriate listening interface."
      ],
      "concept": "service-loopback-bind",
      "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
    },
    {
      "prompt": [
        "삭제한 Pod IP를 클라이언트가 고정해 장애가 났다. 설계 결함은?",
        "A client pinned a deleted Pod's IP and failed. What is the design defect?"
      ],
      "choices": [
        [
          "안정적인 Service 대신 임시 Pod 주소를 사용했다",
          "It used an ephemeral Pod address instead of a stable Service"
        ],
        [
          "Service는 IP를 가질 수 없다",
          "Services cannot have IPs"
        ],
        [
          "Pod 이름은 영구적이다",
          "Pod names are permanent"
        ],
        [
          "Deployment는 네트워크를 막는다",
          "Deployments block networking"
        ]
      ],
      "explanation": [
        "접속 계약은 교체 가능한 Pod 주소와 분리해야 합니다.",
        "Separate the connection contract from replaceable Pod addresses."
      ],
      "concept": "service-pod-ip-pin",
      "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
    },
    {
      "prompt": [
        "Service가 app=api 모든 버전을 선택해 카나리에 예상보다 많은 트래픽이 간다. 원인은?",
        "A Service selects all app=api versions, giving the canary unexpected traffic. Why?"
      ],
      "choices": [
        [
          "선택 범위에 버전 구분이 없다",
          "Its selector does not distinguish versions"
        ],
        [
          "targetPort가 문자열이다",
          "targetPort is a string"
        ],
        [
          "Pod에 이름이 있다",
          "Pods have names"
        ],
        [
          "ClusterIP가 고정됐다",
          "ClusterIP is fixed"
        ]
      ],
      "explanation": [
        "레이블 선택이 실제 포함할 버전 집합을 결정합니다.",
        "Label selection determines which versions are included."
      ],
      "concept": "service-version-selector",
      "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
    },
    {
      "prompt": [
        "이름 있는 targetPort가 web인데 Pod 포트 이름은 http다. 문제는?",
        "The named targetPort is web, but the Pod port is named http. What is wrong?"
      ],
      "choices": [
        [
          "이름이 맞지 않아 대상 포트를 해결하지 못한다",
          "The names differ, so the target port cannot be resolved"
        ],
        [
          "Service 이름이 http여야 한다",
          "The Service must be named http"
        ],
        [
          "Pod CPU가 부족하다는 뜻이다",
          "It means Pod CPU is insufficient"
        ],
        [
          "NodePort가 반드시 필요하다",
          "NodePort is mandatory"
        ]
      ],
      "explanation": [
        "이름으로 참조한 포트는 Pod의 포트 이름과 일치해야 합니다.",
        "A named port reference must match the Pod port's name."
      ],
      "concept": "service-named-port",
      "reference": "https://kubernetes.io/docs/concepts/services-networking/service/"
    }
  ]
} satisfies AuthoredLesson;
