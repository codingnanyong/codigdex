import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "통합 분석 검증과 복구: 관측 증거로 가능한 원인을 좁힌다.",
    "Integrated analytics verification and recovery: Narrow explanations using observed evidence."
  ],
  "example": "fixed window + frozen source → build + tests\nreconcile keys, totals and metric definitions\nbackfill safely → compare → publish with recovery path",
  "questions": [
    {
      "prompt": [
        "합계 차이는 5%인데 원천도 바뀌었다. 무엇이 한계인가?",
        "Totals differ by 5% but the source also changed. What is the limitation?"
      ],
      "choices": [
        [
          "변환 변경과 입력 변경의 효과를 분리하지 못한다",
          "Transform effects cannot yet be separated from input changes"
        ],
        [
          "합계 차이가 코드 결함을 확정한다",
          "The total difference proves a code defect"
        ],
        [
          "입력 변화는 결과에 영향이 없다",
          "Input changes cannot affect results"
        ],
        [
          "5% 차이는 항상 허용된다",
          "A 5% difference is always acceptable"
        ]
      ],
      "explanation": [
        "변환 변경과 입력 변경의 효과를 분리하지 못한다. 범위가 다르면 숫자 차이를 코드 결함으로 바로 볼 수 없다",
        "Transform effects cannot yet be separated from input changes. Different scopes prevent immediately treating a numerical difference as a code defect"
      ],
      "concept": "analytics-insight-dragon/fixed-scope-reconciliation",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "최근 값은 맞고 오래된 정정만 빠진다. 무엇을 조사할까?",
        "Recent values match but old corrections are missing. What should be investigated?"
      ],
      "choices": [
        [
          "증분 경계와 정정 도착 정책을 확인한다",
          "Check incremental boundaries and correction-arrival policy"
        ],
        [
          "오래된 수정은 자동 반영됐다",
          "Old corrections were automatically included"
        ],
        [
          "신규 값 일치가 모든 과거 정확성을 증명한다",
          "Matching new values proves all history correct"
        ],
        [
          "정정 시각은 증분과 무관하다",
          "Correction timing is unrelated to incremental processing"
        ]
      ],
      "explanation": [
        "증분 경계와 정정 도착 정책을 확인한다. 증분 조건은 성능뿐 아니라 어떤 변경을 반영하는지 결정한다",
        "Check incremental boundaries and correction-arrival policy. Incremental filters determine which changes are reflected as well as performance"
      ],
      "concept": "analytics-insight-dragon/incremental-processing",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "백필 뒤 건수는 두 배이고 업무 키도 반복된다. 진단은?",
        "After backfill, counts double and business keys repeat. What is supported?"
      ],
      "choices": [
        [
          "재처리가 기존 결과에 중복 추가됐을 수 있다",
          "Replay may have appended duplicates to existing results"
        ],
        [
          "행 수가 두 배면 업무량도 두 배다",
          "Twice the rows means twice the business activity"
        ],
        [
          "재처리는 항상 중복을 제거한다",
          "Reprocessing always deduplicates"
        ],
        [
          "반복 키는 합계에 영향이 없다",
          "Repeated keys cannot affect totals"
        ]
      ],
      "explanation": [
        "재처리가 기존 결과에 중복 추가됐을 수 있다. 백필 완료는 재실행 때도 같은 업무 결과를 내는지 확인해야 한다",
        "Replay may have appended duplicates to existing results. Backfill verification should check that reruns yield the same business outcome"
      ],
      "concept": "analytics-insight-dragon/safe-backfill",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "조인 전 100행, 후 400행이며 주문 합계가 커졌다. 무엇을 확인할까?",
        "A join expands 100 rows to 400 and increases order totals. What needs checking?"
      ],
      "choices": [
        [
          "조인 키의 다중성과 집계 단위를 확인한다",
          "Check join-key multiplicity and aggregation grain"
        ],
        [
          "행 증가가 모든 조인 오류를 확정한다",
          "Row growth proves every join is wrong"
        ],
        [
          "올바른 키면 합계는 항상 보존된다",
          "Correct keys always preserve totals"
        ],
        [
          "원천 금액이 반드시 네 배 늘었다",
          "Source amounts necessarily quadrupled"
        ]
      ],
      "explanation": [
        "조인 키의 다중성과 집계 단위를 확인한다. 맞는 키로 조인해도 집계 단위가 다르면 금액이 반복될 수 있다",
        "Check join-key multiplicity and aggregation grain. Even correct join keys can duplicate amounts when grains differ"
      ],
      "concept": "analytics-insight-dragon/join-multiplication-verification",
      "reference": "https://www.postgresql.org/docs/current/tutorial-join.html"
    },
    {
      "prompt": [
        "전체 비율은 같지만 분자·분모가 모두 달라졌다. 무엇이 확인되는가?",
        "The ratio matches but both numerator and denominator changed. What is established?"
      ],
      "choices": [
        [
          "비율 일치만으로 계산 의미 일치를 입증하지 못한다",
          "Ratio equality alone does not establish semantic equivalence"
        ],
        [
          "비율 일치가 대상 집합도 같음을 증명한다",
          "Equal ratios prove identical eligible sets"
        ],
        [
          "분자·분모는 비율 검증과 무관하다",
          "Numerators and denominators are irrelevant"
        ],
        [
          "정의가 바뀌지 않았음이 증명됐다",
          "An unchanged definition is proven"
        ]
      ],
      "explanation": [
        "비율 일치만으로 계산 의미 일치를 입증하지 못한다. 같은 숫자라도 서로 다른 대상과 계산에서 나올 수 있다",
        "Ratio equality alone does not establish semantic equivalence. The same number can arise from different populations and calculations"
      ],
      "concept": "analytics-insight-dragon/metric-definition-regression",
      "reference": "https://docs.getdbt.com/docs/build/metrics-overview"
    },
    {
      "prompt": [
        "새로고침 중 매출이 0이었다가 정상으로 돌아온다. 가능한 원인은?",
        "Revenue becomes zero during refresh then returns to normal. What is a possible cause?"
      ],
      "choices": [
        [
          "발행 중간 상태가 소비자에게 보였을 수 있다",
          "An intermediate publication state may have reached consumers"
        ],
        [
          "매출이 실제로 0이었음이 확정됐다",
          "Actual zero revenue is proven"
        ],
        [
          "새로고침과 무관한 원인만 가능하다",
          "Only unrelated causes are possible"
        ],
        [
          "완료 후 정상이면 중간 노출은 없다",
          "Healthy completion rules out intermediate exposure"
        ]
      ],
      "explanation": [
        "발행 중간 상태가 소비자에게 보였을 수 있다. 작성 성공과 안전한 소비자 공개는 다른 단계다",
        "An intermediate publication state may have reached consumers. Successful construction and safe publication are separate stages"
      ],
      "concept": "analytics-insight-dragon/atomic-publication",
      "reference": "https://www.postgresql.org/docs/current/tutorial-transactions.html"
    },
    {
      "prompt": [
        "변경 의도는 7월인데 6월 합계도 달라졌다. 무엇을 조사할까?",
        "Only July should change but June totals also differ. What needs investigation?"
      ],
      "choices": [
        [
          "유효일 경계와 의도 밖 영향 범위를 확인한다",
          "Check effective-date boundaries and unintended impact"
        ],
        [
          "6월 차이도 모두 의도된 것이다",
          "All June changes were intended"
        ],
        [
          "유효일은 과거 재계산과 무관하다",
          "Effective dates are unrelated to historical recomputation"
        ],
        [
          "7월 내부만 맞으면 충분하다",
          "Correct July interior values suffice"
        ]
      ],
      "explanation": [
        "유효일 경계와 의도 밖 영향 범위를 확인한다. 이력 변경의 정확성은 바뀌어야 할 값과 유지돼야 할 값을 함께 본다",
        "Check effective-date boundaries and unintended impact. Historical correctness includes both intended changes and values that must remain unchanged"
      ],
      "concept": "analytics-insight-dragon/historical-correction-verification",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "상위 시험은 통과했지만 하위 보고서 필터가 깨졌다. 진단은?",
        "Upstream tests pass but a downstream report filter breaks. What is supported?"
      ],
      "choices": [
        [
          "직접 모델 검증만으로 소비자 호환성을 확인하지 못했다",
          "Direct-model tests did not verify consumer compatibility"
        ],
        [
          "직접 시험이 최종 소비자를 보장한다",
          "Direct tests guarantee final consumers"
        ],
        [
          "보고서 필터는 데이터 계약과 무관하다",
          "Report filters are unrelated to data contracts"
        ],
        [
          "상위 성공은 하위 성공과 같다",
          "Upstream success equals downstream success"
        ]
      ],
      "explanation": [
        "직접 모델 검증만으로 소비자 호환성을 확인하지 못했다. 자동 계보의 수집 범위를 모르면 회귀 범위가 누락될 수 있다",
        "Direct-model tests did not verify consumer compatibility. Unknown automated-lineage coverage can cause regression-scope omissions"
      ],
      "concept": "analytics-insight-dragon/lineage-based-regression-scope",
      "reference": "https://openlineage.io/docs/"
    },
    {
      "prompt": [
        "코드 롤백은 성공했지만 새 출력은 그대로다. 무엇이 확인되는가?",
        "Code rollback succeeds but the new output remains. What is established?"
      ],
      "choices": [
        [
          "코드 복귀만으로 발행 데이터가 복원되지 않았다",
          "Code rollback alone did not restore published data"
        ],
        [
          "코드 롤백이 발행 데이터도 복원했다",
          "Code rollback restored published data"
        ],
        [
          "이전 코드면 최신 결과도 자동 옳다",
          "Old code automatically makes current output correct"
        ],
        [
          "데이터 상태는 복구 범위 밖이다",
          "Data state is outside recovery scope"
        ]
      ],
      "explanation": [
        "코드 복귀만으로 발행 데이터가 복원되지 않았다. 분석 복구는 코드뿐 아니라 공개된 자료 상태를 다뤄야 한다",
        "Code rollback alone did not restore published data. Analytics recovery must address published data state as well as code"
      ],
      "concept": "analytics-insight-dragon/analytics-recovery-path",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    },
    {
      "prompt": [
        "검사 모두 통과했지만 잘못된 원천 스냅샷을 썼다. 한계는?",
        "All tests passed but the wrong source snapshot was used. What is the limitation?"
      ],
      "choices": [
        [
          "통과 증거가 의도한 입력 범위를 검증하지 않았다",
          "Passing evidence did not verify the intended input scope"
        ],
        [
          "모든 테스트 통과가 입력 범위도 증명한다",
          "Passing tests prove intended input scope"
        ],
        [
          "원천 스냅샷은 결과와 무관하다",
          "Source snapshots are irrelevant to outcomes"
        ],
        [
          "검사 성공이면 범위 확인은 불필요하다",
          "Passing checks remove the need to verify scope"
        ]
      ],
      "explanation": [
        "통과 증거가 의도한 입력 범위를 검증하지 않았다. 일정 압박도 어떤 증거로 합격했는지 추적할 필요를 없애지 않는다",
        "Passing evidence did not verify the intended input scope. Schedule pressure does not remove the need to trace acceptance evidence"
      ],
      "concept": "analytics-insight-dragon/analytics-release-evidence",
      "reference": "https://docs.getdbt.com/docs/build/incremental-models"
    }
  ]
} satisfies AuthoredLesson;
