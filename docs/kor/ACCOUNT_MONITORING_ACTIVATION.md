# 계정 복구 감시 적용안 — 2026-12-26

**한국어** · [English](../eng/ACCOUNT_MONITORING_ACTIVATION.md)

Owner: Codex. 사용자가 승인한 문서 수정 예외를 적용한다. 아래 구성은 검토안에서 시작했으며, 날짜별 적용 증거에서 생성한 자원과 미확인 알림 수신·공개 배포를 구분한다.

## 승인 후 적용 — 2027-01-01

06:55–06:58 UTC 서울의 `codigdex-account-monitoring-qa`·`codigdex-account-monitoring-production` 스택이 모두 `CREATE_COMPLETE`가 됐다. 두 운영 이메일 SNS 구독을 확인했다. `codigdex-web-runtime`에는 지표 전송 정책을 적용했다. 준비된 운영 조회·QA 전송 정책은 인라인 용량 한도로 인해 `codigdex-deployer`에 고객 관리형 정책으로 연결했으며 권한을 넓히지 않았다. 제한 IAM으로 활성 알람 네 개와 주제마다 확인된 이메일 구독 하나를 조회했다. QA 시험 `UnhealthyRun=1`이 06:59:42 UTC 실제 평가로 `ALARM`을 만들었고 운영 Gmail에서 장애 알림 도착과 본문을 확인했다. 강제 알람 상태 변경은 사용하지 않았다. 이후 QA 0 지표가 07:04:42 UTC 실제 평가로 `OK` 복귀를 만들었고 해당 복구 메일 도착과 본문도 확인했다. 실제 예약 실행은 아직 확인하지 않았다. 사용자 계정·게임 저장·운영 성공 지표는 변경하지 않았다. 감사 자원은 이번 승인에서 제외했다.

## 활성화 전 과거 확인 기록

2026-12-26 08:19 UTC에 `codigdex-deployer` IAM 신원을 확인한 뒤 두 테이블의 ACTIVE·삭제 방지·TTL 활성화·PITR 7일을 읽기 전용으로 재확인했다. 이 IAM의 CloudWatch 알람, CloudTrail 추적, CloudWatch Logs, SNS 목록 조회는 거부됐다. 앞선 루트 브라우저 조회의 추적·알람 0개와 다른 권한/시점의 증거이므로 현재 조회 성공으로 바꾸어 적지 않는다.

08:22 UTC 공용 복구 대기열의 COUNT 조회에서 항목과 다음 페이지가 모두 없었다. 이후 기존 보호된 QA 배포에 보낸 무인증 GET, 보호된 예약 GET, 별도 수동 POST는 모두 배포 보호의 302 응답에서 멈췄다. 리다이렉트를 따라가지 않았고 값은 출력·저장하지 않았다. 작업 처리 성공이나 Vercel 예약 실행을 입증한 결과가 아니다. 사용자 계정을 삭제하거나 게임 저장을 덮어쓰지 않았다.

## 적용할 구성

- `web/lib/account/recoveryMonitoring.ts`: 명시적으로 켠 경우에만 CloudWatch에 집계 건수를 전송한다. 서로 다른 QA/production 네임스페이스를 사용하며 수동 성공으로 예약 성공 지표를 만들지 않는다. SDK 재시도 1회 설정과 2.5초 취소 신호를 사용한다. 전송 실패는 정상 응답으로 숨기지 않는다.
- 전송 필드는 고정 지표명, QA/production 구분, 완료·실패·연기 건수, 비정상 실행 여부, 정상 예약 실행 여부다. 이메일·내부 계정 ID·토큰·쿠키·요청/응답 원문은 전송하지 않는다.
- `infra/aws/account-monitoring-stack.json`: 환경별 SNS 이메일 주제 1개, 실패 알람 1개, 예약 성공 누락 알람 1개. 수신자는 적용 시 지정할 기존 운영 이메일이다. CloudWatch의 같은 계정·해당 환경 알람만 SNS 게시를 허용한다.
- `infra/aws/account-monitoring-runtime-policy.json`: 기존 Vercel OIDC 역할에 `Codigdex/AccountRecovery`와 `Codigdex/AccountRecoveryQA` 네임스페이스의 `cloudwatch:PutMetricData`만 추가하는 별도 정책이다. 데이터 조회·삭제·시크릿·IAM 관리 권한을 추가하지 않는다. CloudWatch API 특성상 Resource는 `*`지만 네임스페이스 조건으로 제한한다.
- `scripts/deploy/account-monitoring.mjs`는 구성 생성만 하며 AWS를 호출하지 않는다. `--runtime-policy`로 역할 정책을 생성한다. `infra/aws/account-monitoring-qa-publisher-policy.json`은 검증 IAM에 QA 네임스페이스 전송만 허용하며 운영 지표를 생성할 수 없다. 운영 확인용 IAM의 알람/지표 읽기와 QA 지표 전송 권한은 별도 승인이 필요하다.

실패 알람은 5분 구간의 비정상 실행을 감지한다. 누락 알람은 27개 시간 구간 동안 정상 예약 실행이 전혀 없는 경우를 감지한다. 일 단위를 넘는 CloudWatch 알람은 시간마다 평가되므로 정확히 27시간 뒤 통지를 보장하지 않는다. 초기 실행 전에도 누락으로 경보가 울릴 수 있다. 최초 실제 예약 성공과 이후 누락/복구를 확인해야 한다. [평가 주기](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarm-evaluation.html).

## 전송·보관·비용

AWS 서울 리전을 사용하며 지표 전송 IAM 정책도 `aws:RequestedRegion = ap-northeast-2`로 제한한다. CloudWatch는 집계 지표를 해상도를 낮추어 최대 455일 보관한다. 개별 지표의 보관 기간을 임의의 7일로 설정할 수 있다고 안내하지 않는다. 개인정보를 지표명이나 구분값에 넣지 않는다. [지표 보관](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html).

SNS는 알람명·시각·상태·집계·AWS 계정/리전 메타데이터를 운영 메일로 전달한다. 구독 확인 메일도 발송된다. 알림 메일은 조치가 끝나면 필요성을 검토하여 지체 없이 정리하고, 문의 원문을 포함하거나 영구 보관하는 근거로 사용하지 않는다. 자동 메일함 파기가 구현된 것은 아니다.

QA와 production에 최대 5개씩의 사용자 지표, 2개씩의 표준 알람을 쓰는 소규모 구성이다. 추가 예산은 월 USD 5 범위로 검토하되 실제 서울 요율·무료 사용량·호출량·세금에 따라 청구가 달라질 수 있으며 하드 지출 상한이 아니다. 기존 월 예산을 새 서비스·수신자·권한 승인으로 간주하지 않는다. [CloudWatch 요금](https://aws.amazon.com/cloudwatch/pricing/), [SNS 요금](https://aws.amazon.com/sns/pricing/).

## 승인 후 검증 순서

1. 관리자 IAM으로 QA 구성과 최소 권한을 적용한다. 사용자 계정·게임 저장을 건드리지 않는다. SNS 확인 메일을 실제 수신하고 구독을 확인한다.
2. 별도 QA 지표로 실패 알람 전이와 메일 수신을 검증한다. production 지표에 테스트 성공을 주입하지 않는다. 강제 알람 상태 변경으로 수신을 확인했다면 실제 실패 평가와 구분한다.
3. 배포 보호를 유지한 채 승인된 인증 경로로 QA 복구 GET/POST를 검증한다. 공용 작업이 있으면 임의 삭제 검증을 실행하지 않는다.
4. 공개 정책과 제공자 조건이 준비된 최종 후보에서 설정을 켜고 배포한다. 실제 예약 호출, 실패·누락 감지, 메일 수신, 정상 복귀를 기록한다. 미검증 항목을 완료로 표시하지 않는다.

현재 공개 약관·처리방침은 draft를 유지한다. 운영자 공개 연락처와 처리업체별 실제 계약·국가·보관 사실, 별도 접근 감사 기록은 집계 알람 생성만으로 해결되지 않는다.
