# 계정 접근 감사 기록 구성안 — 2026-12-31

**한국어** · [English](../eng/ACCOUNT_AUDIT_ACTIVATION.md)

Owner: Codex. 이번 배포 문서 수정에 대한 사용자 예외를 적용합니다. 감사 스택에는 미실행 변경 계획만 있으며 감사 기록 수집·보관 잠금은 활성화하지 않았고 감사 IAM 권한도 추가하지 않았습니다.

## 운영자 별도 승인 — 2027-01-01

운영자가 고지한 서울 감사 구성·365일 governance 보관·추가 사용 비용을 명시적으로 승인했다. 정확한 계획의 독립 검토와 실제 검증을 앞두고 아직 적용하지 않았다. 승인이 기록 전달·검증 성공의 증거는 아니다.

## 범위와 기록 항목

관리자 조회에서 서울 CloudTrail 추적과 Lake 이벤트 데이터 스토어가 없었습니다. `infra/aws/account-audit-stack.json`은 서울의 비공개 S3 버킷과 CloudTrail 추적 하나를 준비합니다. `ap-northeast-2` 조건을 두어 다른 리전에서는 자원을 만들지 않습니다. 단일 리전 추적은 서울 리전의 관리 이벤트와 정확히 `codigdex-auth`·`codigdex-saves`의 데이터 이벤트를 기록하며, 스트림 폴링과 글로벌 서비스 이벤트를 제외합니다(`IncludeGlobalServiceEvents: false`). 서울 단일 리전 추적으로는 글로벌 IAM 또는 글로벌 엔드포인트 STS 이벤트가 전달되지 않습니다. 글로벌 감사 범위는 리전·보관·비용을 별도로 결정해야 하며 이 제안에 포함하지 않습니다. Lake·Insights·CloudWatch Logs 전달은 활성화하지 않습니다. [CloudTrail 글로벌 서비스 이벤트 전달 규칙](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-concepts.html#global-service-events).

CloudTrail은 AWS 접근 주체, 시각, 출발지 IP, 작업과 요청 메타데이터를 기록합니다. DynamoDB의 키가 아닌 값은 생략·가림 처리되지만, **키에는 내부 식별자나 이메일 조회 값이 포함될 수 있습니다.** 익명 기록이 아니며 모든 앱 요청의 최종 이용자를 구분하거나 필수 접속기록 항목 검토를 대신하지 않습니다. 이 구성은 앱 요청 본문을 수집하거나 앱에 감사 객체 조회 권한을 주지 않습니다. [DynamoDB 기록 형식](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/understanding-ddb-log-entries.html).

## 보호와 보관 제안

버킷은 공개 접근을 막고 TLS·S3 암호화·버킷 소유자 강제 소유권·버전 관리를 사용합니다. 정확한 이 추적·계정의 CloudTrail에만 객체 전달을 허용하며 로그 파일 검증을 활성화합니다. 새 IAM 사용자·자격 증명·앱의 로그 조회 권한은 만들지 않습니다.

제안은 **365일 governance 보관 잠금**과 현재 버전의 366일 후 만료 대상 지정을 사용합니다. 이전 버전은 이전 버전이 된 지 하루 뒤 만료 대상이 되지만 잠금 기간도 충족해야 합니다. 따라서 수명주기 만료가 삭제 마커를 만들었다는 이유로 보관 기간이 1년 더 늘어나지 않습니다. 수명주기 처리는 비동기입니다. 특별 권한을 가진 관리자는 governance를 우회할 수 있으므로 절대적인 불변 저장소는 아닙니다. 이 템플릿은 우회 권한을 주지 않습니다. 적용 전 실제 보존 근거·최소 기간·접근 및 점검 절차·공개 고지를 확정해야 합니다. [Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html).

스택 삭제·교체 시 버킷·정책·추적을 남깁니다. **스택 삭제만으로 기록이나 과금이 중단되지 않습니다.** 승인된 종료 시 남아 있는 추적을 명시적으로 중지하고 필요한 기간 동안 기록을 보존한 뒤 수명주기 파기를 확인해야 합니다. 별도 승인 없이 잠금을 우회하거나 기록을 영구 삭제하지 않습니다.

## 비용과 적용 증빙

확인한 공개 요금은 데이터 이벤트 전달 10만 건당 USD 0.10이며 S3 저장·요청·세금은 별도입니다. 관리 이벤트 첫 사본은 무료지만 중복 관리 추적은 과금될 수 있습니다. 복구 감시와 다른 서비스까지 AWS 전체 월 USD 40 목표 안에서 관리하며 강제 상한이 아닙니다. 적용 전 이벤트 양과 실제 요금·예산 여유를 확인합니다. [CloudTrail 요금](https://aws.amazon.com/cloudtrail/pricing/).

이전에 준비했으나 실행하지 않은 `audit-reviewed-20270101` 변경 세트는 기존 템플릿을 사용했으므로 실행하지 않습니다. 새로 준비한 정확한 변경 세트는 아래에 기록했습니다. 소스 일치와 서울 한정 자원 세 추가를 확인했으며 추출한 해당 계획의 독립 검토를 기다리고 있습니다. 이전 계획과 새 계획 모두 실행하지 않았습니다. 승인과 독립 검토 후 서울에만 배포합니다. 실제 버킷 리전·공개 차단·암호화·소유권·잠금·수명주기와 추적의 선택 조건·상태·전달 오류를 확인합니다. 별도로 승인한 폐기 가능한 테이블 행으로 조회·쓰기 기록의 실제 도착을 확인하되 민감한 본문을 저장소에 남기지 않습니다. 다이제스트 검증·접근 제한을 확인하고 운영자의 점검 절차를 기록합니다. 스키마 린트와 `npm run check:operations` 통과만으로 이 항목이 검증되거나 공개 계정이 승인되지는 않습니다.

## 정확한 미실행 변경 계획 — 2027-01-01

새 계획은 `audit-seoul-828b24ae-20270101`이며 변경 계획 ID는 `25476056-c8a2-4b51-8c0c-6b796ffd141c`다. AWS 상태는 `CREATE_COMPLETE` / `AVAILABLE`이다. 원본 템플릿을 파싱한 JSON이 검토된 소스 커밋 `828b24ae3a92f9cb58a5dc4d41dcaf6cfedbfe63`과 일치했고 SHA256은 `b6efc338cb3d31cdda491b4cce973e7c22823e5e9ffba73b927e5d0abd3964b7`이다. 파라미터·변환·IAM capability는 없다. 전체 변경은 `AuditBucket` (`AWS::S3::Bucket`), `AuditBucketPolicy` (`AWS::S3::BucketPolicy`), `AccountAuditTrail` (`AWS::CloudTrail::Trail`)의 Add 세 개뿐이다. 글로벌 이벤트·다중 리전 전달은 false다. 스택은 여전히 `REVIEW_IN_PROGRESS`이며 계획은 실행하지 않았다. 이전 `audit-reviewed-20270101`은 사용하지 않는다.

새 관리자 조회에서 기존 서울 추적과 같은 고정 이름의 버킷은 없었다. AWS 전체 예산은 필터 없음·USD 40이며 계산 지출 USD 0.113·예측 USD 0.104이고 지출 상한은 아니다. 실행 역할 지표 정책과 사용자 관리형 정책 두 개의 JSON이 승인된 소스와 일치했다. IAM 시뮬레이션에서 `codigdex-web-runtime`·`codigdex-deployer`의 `s3:BypassGovernanceRetention`은 허용되지 않았다. 루트 관리자는 governance를 우회할 수 있으므로 절대적인 불변성을 주장하지 않는다.

소스 템플릿·테스트는 [독립 검토를 마쳤다](https://github.com/codingnanyong/codigdex/pull/305#issuecomment-8276866205). 실행 전 이 정확한 추출 계획을 해당 소스와 비교해 검토한다. 위 일치·해시·세 추가 자원이 실제 AWS 사전 점검 증거이며 검토자의 AWS 직접 접근이나 기록 도착을 뜻하지 않는다.

별도로 승인된 종료 시에는 남은 지정 추적에 `aws cloudtrail stop-logging` 후 `aws cloudtrail delete-trail`을 실행하고, S3 버전의 잠금 기간이 끝날 때까지 보존한 뒤 수명주기 파기를 확인한다. 이는 향후 종료 절차이며 활성화 중 실행할 명령이 아니다. 스택 삭제 후 남은 고정 이름 자원은 대체 스택에 import해야 하며 무작정 재생성하지 않는다.
