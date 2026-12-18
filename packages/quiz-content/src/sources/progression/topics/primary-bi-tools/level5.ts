import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "권한·정의·계보·품질·변경 관리를 결합합니다.",
    "Integrate access, definitions, lineage, quality and change governance."
  ],
  "example": "certified model + owner + lineage + tested access + versioned change process",
  "questions": [
    {
      "prompt": [
        "부서별 RLS를 도입했다. 실제 접근 보장 검증은?",
        "Departmental RLS is introduced. How should access be verified?"
      ],
      "choices": [
        [
          "실제 소비자 역할로 허용·차단 행과 내보내기 경로 검사",
          "Test allowed and denied rows and export paths as real consumer roles"
        ],
        [
          "관리자 화면만 검사",
          "Check only the administrator view"
        ],
        [
          "숨긴 열 이름만 확인",
          "Check only hidden column names"
        ],
        [
          "모델 인증 배지만 신뢰",
          "Trust only a certification badge"
        ]
      ],
      "explanation": [
        "권한은 실제 소비 경로와 실행 역할에서 검사해야 합니다.",
        "Test access using actual consumption paths and roles."
      ],
      "concept": "bi-governance-rls",
      "reference": "https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security"
    },
    {
      "prompt": [
        "Power BI Workspace Admin이 RLS 필터 밖 행도 본다. 안전한 설계는?",
        "A Power BI workspace Admin sees rows outside RLS filters. What design fits?"
      ],
      "choices": [
        [
          "소비자는 Viewer 등 적용 역할로 제한하고 역할별 검사",
          "Restrict consumers to applicable roles such as Viewer and test each role"
        ],
        [
          "모든 소비자를 Admin으로",
          "Make every consumer an Admin"
        ],
        [
          "RLS가 모든 관리자도 제한한다고 가정",
          "Assume RLS restricts every administrator"
        ],
        [
          "필터 이름만 변경",
          "Only rename filters"
        ]
      ],
      "explanation": [
        "RLS는 Workspace Admin·Member·Contributor에 적용되지 않습니다.",
        "RLS does not apply to workspace Admin, Member or Contributor roles."
      ],
      "concept": "bi-governance-role-boundary",
      "reference": "https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security"
    },
    {
      "prompt": [
        "매출 정의를 반품 포함에서 제외로 바꾼다. 거버넌스 절차는?",
        "Revenue will change from including returns to excluding them. What governance process fits?"
      ],
      "choices": [
        [
          "정의·버전·영향 계보·소비자 공지와 비교 검증",
          "Version the definition, trace impact, notify consumers and validate comparisons"
        ],
        [
          "같은 이름으로 조용히 교체",
          "Silently replace it under the same name"
        ],
        [
          "과거 숫자 모두 삭제",
          "Delete all historical numbers"
        ],
        [
          "보고서 색만 변경",
          "Only change report colors"
        ]
      ],
      "explanation": [
        "업무 의미 변경은 하위 해석과 과거 비교에도 영향을 줍니다.",
        "A semantic change affects downstream interpretation and historical comparisons."
      ],
      "concept": "bi-governance-definition-change",
      "reference": "https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security"
    },
    {
      "prompt": [
        "인증 모델이 갱신 실패로 이틀 오래됐다. 신뢰 관리 조치는?",
        "A certified model is two days stale after refresh failure. What should governance do?"
      ],
      "choices": [
        [
          "신선도 상태·담당 알림·복구 검증과 소비자 표시",
          "Expose freshness, notify the owner, verify recovery and inform consumers"
        ],
        [
          "인증 배지만으로 최신이라 표시",
          "Show it as current solely because it is certified"
        ],
        [
          "실패를 로그에서 제거",
          "Remove the failure from logs"
        ],
        [
          "갱신 시각을 현재로 위조",
          "Set a false current refresh timestamp"
        ]
      ],
      "explanation": [
        "인증은 현재 품질·최신성 검증을 대신하지 않습니다.",
        "Certification does not replace ongoing quality and freshness checks."
      ],
      "concept": "bi-governance-freshness",
      "reference": "https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security"
    },
    {
      "prompt": [
        "담당자가 퇴사했고 중요한 모델의 소유자가 없다. 해결은?",
        "A critical model has no owner after an employee leaves. What is needed?"
      ],
      "choices": [
        [
          "새 책임자·접근 이전·실행 자격 증명과 운영 절차 검증",
          "Assign ownership, transfer access and verify credentials and runbooks"
        ],
        [
          "기존 개인 계정 영구 공유",
          "Share the old personal account forever"
        ],
        [
          "모델을 무조건 공개",
          "Make the model public"
        ],
        [
          "오류 경보 끄기",
          "Disable error alerts"
        ]
      ],
      "explanation": [
        "소유권은 권한뿐 아니라 운영과 변경 책임을 포함합니다.",
        "Ownership includes operational and change responsibility as well as access."
      ],
      "concept": "bi-governance-owner",
      "reference": "https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security"
    },
    {
      "prompt": [
        "개인정보 열을 숨겼지만 데이터 내보내기에 나온다. 필요한 통제는?",
        "A hidden personal-data column still appears in exports. What controls are needed?"
      ],
      "choices": [
        [
          "열·원천 접근 제한과 실제 내보내기 검증",
          "Restrict column/source access and test actual exports"
        ],
        [
          "숨김 아이콘만 확인",
          "Check only the hidden icon"
        ],
        [
          "열 이름을 이니셜로",
          "Only abbreviate the column name"
        ],
        [
          "내보내기 파일명 변경",
          "Change the export filename"
        ]
      ],
      "explanation": [
        "표시 숨김은 데이터 접근 차단과 다릅니다.",
        "Hiding display differs from denying data access."
      ],
      "concept": "bi-governance-hidden-data",
      "reference": "https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security"
    },
    {
      "prompt": [
        "모델 수정이 수십 보고서에 영향을 준다. 배포 계획은?",
        "A model update affects dozens of reports. Which rollout plan fits?"
      ],
      "choices": [
        [
          "계보로 영향 파악·대표 회귀 검사·단계 배포·복구본 보존",
          "Trace dependencies, run representative regressions, stage rollout and retain rollback artifacts"
        ],
        [
          "모든 보고서 동시 무검증 교체",
          "Replace every report at once without checks"
        ],
        [
          "모델 컴파일만 확인",
          "Check only model compilation"
        ],
        [
          "사용량 적은 보고서만 삭제",
          "Delete only low-use reports"
        ]
      ],
      "explanation": [
        "공유 의미 모델 변경은 실제 소비자 계약으로 검증합니다.",
        "Validate shared-model changes against real consumer contracts."
      ],
      "concept": "bi-governance-release",
      "reference": "https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security"
    },
    {
      "prompt": [
        "민감 자료가 외부 공유된 보고서에 들어갔다. 사고 대응은?",
        "Sensitive data appears in an externally shared report. What response fits?"
      ],
      "choices": [
        [
          "접근 차단·공유·내보내기 범위 조사·수정 후 권한 재검증",
          "Revoke access, investigate sharing and exports, correct and retest permissions"
        ],
        [
          "제목만 비공개로 변경",
          "Only rename the title private"
        ],
        [
          "차트에서 열만 숨기기",
          "Only hide the column on the chart"
        ],
        [
          "접근 이력을 삭제",
          "Delete access history"
        ]
      ],
      "explanation": [
        "노출 경로와 이미 전달된 범위까지 확인해야 합니다.",
        "Assess both exposure paths and data already distributed."
      ],
      "concept": "bi-governance-incident",
      "reference": "https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security"
    },
    {
      "prompt": [
        "같은 지표의 복제 모델 8개가 서로 다른 결과를 낸다. 통합 계획은?",
        "Eight copied models produce different values for one metric. What consolidation plan fits?"
      ],
      "choices": [
        [
          "정의 대사·권위 모델 지정·소비자 전환·구모델 종료 추적",
          "Reconcile definitions, designate an authoritative model, migrate consumers and track retirement"
        ],
        [
          "한 모델 숫자로 나머지 강제 덮기",
          "Force all numbers to match one model without reconciliation"
        ],
        [
          "이름만 모두 같게",
          "Only make every name identical"
        ],
        [
          "차이가 작은 모델만 삭제",
          "Delete only models with small differences"
        ]
      ],
      "explanation": [
        "정의와 소비자 의존을 확인하며 일관된 원본으로 옮겨야 합니다.",
        "Migrate to a consistent source while checking definitions and consumer dependencies."
      ],
      "concept": "bi-governance-consolidation",
      "reference": "https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security"
    },
    {
      "prompt": [
        "새 접근 정책으로 일부 사용자의 업무 보고서가 비었다. 검증·복구는?",
        "A new access policy empties legitimate users' reports. What validation and recovery fit?"
      ],
      "choices": [
        [
          "허용·거부 사례 대조·역할 매핑 수정·업무·차단 재검증",
          "Compare allowed and denied cases, fix role mappings and recheck work and restrictions"
        ],
        [
          "정책 전체를 무조건 삭제",
          "Unconditionally delete the whole policy"
        ],
        [
          "모든 사용자 관리자 부여",
          "Give every user admin access"
        ],
        [
          "빈 결과를 항상 정상으로 처리",
          "Always treat empty output as correct"
        ]
      ],
      "explanation": [
        "정상 업무 접근과 불필요한 접근 차단을 함께 충족해야 합니다.",
        "Preserve legitimate work access while denying unnecessary access."
      ],
      "concept": "bi-governance-policy-regression",
      "reference": "https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security"
    }
  ]
} satisfies AuthoredLesson;
