import type { QuizQuestion } from "@codigdex/game-core/domain/chapters/types";
import { question } from "../question";

const questions = [
  question(
    [
      "owner=r--, group=rw-, other=---다. 소유자가 그룹에도 속하면 쓰기 가능한가?\n\nOrdinary non-root user; no ACL/capabilities; mode 460.",
      "owner=r--, group=rw-, other=---. Can the owner write by also belonging to the group?\n\nOrdinary non-root user; no ACL/capabilities; mode 460."
    ],
    [
      [
        "아니며 owner 권한 적용",
        "No; owner permissions apply"
      ],
      [
        "그룹 쓰기로 가능",
        "Yes via group write"
      ],
      [
        "other까지 합산",
        "Permissions accumulate across all classes"
      ],
      [
        "항상 root 취급",
        "Owner is always root"
      ]
    ],
    0,
    [
      "일치한 owner 클래스에 group 권한을 더하지 않습니다.",
      "Matching owner permissions do not accumulate group permissions."
    ]
  ),
  question(
    [
      "파일 644인데 실행 permission denied다. 실행 비트만 추가하려면?\n\nExecutable content valid; no mount restrictions.",
      "A mode-644 file cannot execute. How can execute permission be added for its owner only?\n\nExecutable content valid; no mount restrictions."
    ],
    [
      [
        "chmod u+x run.sh",
        "chmod u+x run.sh"
      ],
      [
        "chmod o+w run.sh",
        "chmod o+w run.sh"
      ],
      [
        "chown +x run.sh",
        "chown +x run.sh"
      ],
      [
        "chmod 777 run.sh",
        "chmod 777 run.sh"
      ]
    ],
    0,
    [
      "u+x는 소유자 실행 권한만 추가합니다.",
      "u+x adds only owner execute permission."
    ]
  ),
  question(
    [
      "파일은 읽기 가능하지만 부모 디렉터리에 x가 없다. 읽기 실패 이유는?\n\nNon-root user; no ACL; full pathname used.",
      "A file is readable but its parent directory lacks x. Why can access fail?\n\nNon-root user; no ACL; full pathname used."
    ],
    [
      [
        "경로 탐색 권한 부족",
        "Missing directory search permission"
      ],
      [
        "파일 읽기 비트 무의미",
        "File read bits are meaningless"
      ],
      [
        "파일 이름이 짧음",
        "Filename too short"
      ],
      [
        "모든 디렉터리는 쓰기 필수",
        "All directories require write permission"
      ]
    ],
    0,
    [
      "경로를 통과하려면 디렉터리 search(x)가 필요합니다.",
      "Traversing a pathname needs directory search permission."
    ]
  ),
  question(
    [
      "디렉터리 r은 없고 x는 있다. 알려진 읽기 파일 이름으로 접근 가능한가?\n\nAll ancestors searchable; ordinary permissions only.",
      "A directory has x but no r. Can a known readable filename be accessed?\n\nAll ancestors searchable; ordinary permissions only."
    ],
    [
      [
        "가능하나 목록은 못 읽을 수 있음",
        "Yes, though listing may be denied"
      ],
      [
        "r 없으면 모든 접근 불가",
        "No access is ever possible"
      ],
      [
        "x는 삭제 권한만",
        "x means delete only"
      ],
      [
        "파일은 자동 실행",
        "File automatically executes"
      ]
    ],
    0,
    [
      "디렉터리 목록 읽기와 알려진 경로 탐색은 다릅니다.",
      "Listing a directory differs from searching a known path."
    ]
  ),
  question(
    [
      "파일은 444지만 부모에 wx가 있다. sticky·ACL 등이 없다면 삭제 가능한 이유는?\n\nNon-root; no sticky bit, ACL, immutable flag, or mount restriction.",
      "Why can a mode-444 file be deleted with wx on its parent?\n\nNon-root; no sticky bit, ACL, immutable flag, or mount restriction."
    ],
    [
      [
        "삭제는 부모 디렉터리 항목 변경",
        "Deletion changes the parent directory entry"
      ],
      [
        "파일 r이 삭제를 허용",
        "File read permission grants deletion"
      ],
      [
        "444는 쓰기 가능",
        "444 permits writes"
      ],
      [
        "삭제는 커널 권한 미검사",
        "Deletion skips permission checks"
      ]
    ],
    0,
    [
      "파일 쓰기와 디렉터리 항목 제거 권한은 다릅니다.",
      "File writing differs from removing a directory entry."
    ]
  ),
  question(
    [
      "공용 /tmp의 sticky bit는 어떤 삭제를 제한하는가?\n\nMode 1777; Alice tries to delete Bob's file; Alice is not root or directory owner.",
      "What deletion does the sticky bit restrict in shared /tmp?\n\nMode 1777; Alice tries to delete Bob's file; Alice is not root or directory owner."
    ],
    [
      [
        "타인 파일 삭제",
        "Deleting another user's file"
      ],
      [
        "자기 파일 읽기",
        "Reading own file"
      ],
      [
        "자기 파일 생성",
        "Creating own file"
      ],
      [
        "모든 경로 탐색",
        "All pathname search"
      ]
    ],
    0,
    [
      "sticky는 공유 디렉터리의 타인 항목 삭제·이름변경을 제한합니다.",
      "Sticky restricts deleting or renaming others' entries in shared directories."
    ]
  ),
  question(
    [
      "새 파일 요청 666, umask 027이면 기본 모드는?\n\nNo default ACL; ordinary file creation.",
      "Requested file mode is 666; umask is 027. What mode results?\n\nNo default ACL; ordinary file creation."
    ],
    [
      [
        "640",
        "640"
      ],
      [
        "639",
        "639"
      ],
      [
        "666",
        "666"
      ],
      [
        "750",
        "750"
      ]
    ],
    0,
    [
      "umask는 비트를 제거하므로 666 & ~027 = 640입니다.",
      "Umask clears bits: 666 & ~027 = 640."
    ]
  ),
  question(
    [
      "기존 640 파일에서 다른 권한을 유지하며 그룹 쓰기만 추가하려면?",
      "How can group write be added to an existing mode-640 file without changing its other permissions?"
    ],
    [
      [
        "chmod g+w file",
        "chmod g+w file"
      ],
      [
        "chmod 666 file",
        "chmod 666 file"
      ],
      [
        "chmod o+w file",
        "chmod o+w file"
      ],
      [
        "chmod u-x file",
        "chmod u-x file"
      ]
    ],
    0,
    [
      "g+w는 해당 비트만 추가합니다. 기존 소유자와 기타 사용자 권한을 유지하는 변경 범위를 확인합니다.",
      "g+w adds only the requested bit. Check that owner and other permissions remain unchanged."
    ]
  ),
  question(
    [
      "640 파일을 동료 그룹이 읽게 하려는데 그룹이 잘못됐다. 필요한 변경은?\n\nOwner correct; team group is dev; directory searchable.",
      "A 640 file has the wrong group. What changes access for the intended team?\n\nOwner correct; team group is dev; directory searchable."
    ],
    [
      [
        "적절한 권한으로 파일 group을 dev로 변경",
        "Change the file group to dev with appropriate privilege"
      ],
      [
        "other에 쓰기 추가",
        "Add other write"
      ],
      [
        "파일 이름만 dev로 변경",
        "Only rename file dev"
      ],
      [
        "읽기 비트 모두 제거",
        "Remove all read bits"
      ]
    ],
    0,
    [
      "권한 비트뿐 아니라 적용되는 소유 그룹도 맞아야 합니다.",
      "The owning group must match as well as permission bits."
    ]
  ),
  question(
    [
      "그룹에 추가됐는데 기존 로그인은 읽기 실패한다. 확인할 것은?\n\nPermissions and group on file are correct.",
      "A user was added to a group but the existing login still cannot read. What matters?\n\nPermissions and group on file are correct."
    ],
    [
      [
        "현재 프로세스 보조 그룹과 새 로그인 필요 여부",
        "Current process supplementary groups and fresh-login requirement"
      ],
      [
        "파일 내용 언어",
        "File language"
      ],
      [
        "파일 길이",
        "File length"
      ],
      [
        "커널 제작자",
        "Kernel creator"
      ]
    ],
    0,
    [
      "이미 실행 중인 프로세스의 그룹 목록이 자동 갱신되지 않을 수 있습니다.",
      "An existing process may retain its old group list."
    ]
  ),
  question(
    [
      "ACL에 user:kim:rw-지만 mask::r--다. kim의 유효 권한은?\n\nkim is not owner; named-user ACL applies.",
      "ACL has user:kim:rw- and mask::r--. What are kim's effective permissions?\n\nkim is not owner; named-user ACL applies."
    ],
    [
      [
        "r--",
        "r--"
      ],
      [
        "rw-",
        "rw-"
      ],
      [
        "rwx",
        "rwx"
      ],
      [
        "---",
        "---"
      ]
    ],
    0,
    [
      "named user 권한은 ACL mask와 교집합을 취합니다.",
      "Named-user permissions are intersected with the ACL mask."
    ]
  ),
  question(
    [
      "chmod +x 뒤에도 직접 실행이 거부된다. noexec 마운트라면?\n\nValid binary; filesystem mounted noexec.",
      "Direct execution still fails after chmod +x. What can explain a noexec mount?\n\nValid binary; filesystem mounted noexec."
    ],
    [
      [
        "마운트 정책이 직접 실행 제한",
        "Mount policy restricts direct execution"
      ],
      [
        "chmod가 소유자 변경",
        "chmod changed owner"
      ],
      [
        "x는 항상 정책 우회",
        "x always bypasses policy"
      ],
      [
        "파일 크기가 0",
        "File must be empty"
      ]
    ],
    0,
    [
      "모드 비트 외에도 마운트 정책이 적용됩니다.",
      "Mount policy applies in addition to mode bits."
    ]
  ),
  question(
    [
      "쓰기 권한은 있는데 Read-only file system이다. chmod로 해결되는가?\n\nFilesystem mounted read-only.",
      "Writes report Read-only file system despite write bits. Will chmod fix it?\n\nFilesystem mounted read-only."
    ],
    [
      [
        "아니며 마운트·저장장치 상태 조사",
        "No; investigate mount/storage state"
      ],
      [
        "777이면 항상 해결",
        "777 always fixes it"
      ],
      [
        "이름 변경만 하면 해결",
        "Renaming always fixes it"
      ],
      [
        "group 제거로 해결",
        "Removing group fixes it"
      ]
    ],
    0,
    [
      "읽기 전용 파일시스템은 파일 권한과 별도 경계입니다.",
      "A read-only filesystem is a separate boundary from file permissions."
    ]
  ),
  question(
    [
      "sudo로 실행하면 생성 파일이 root 소유가 된다. 팀 작업을 위한 우선 수정은?\n\nNormal build should not need privilege.",
      "Running the build with sudo produces root-owned files. What should be fixed first?\n\nNormal build should not need privilege."
    ],
    [
      [
        "불필요한 sudo 제거·출력 경로 소유권 수정",
        "Remove unnecessary sudo and fix output ownership"
      ],
      [
        "모든 저장소 777",
        "Make repository 777"
      ],
      [
        "항상 root 로그인",
        "Always log in as root"
      ],
      [
        "다른 사용자 삭제",
        "Delete other users"
      ]
    ],
    0,
    [
      "필요한 범위의 권한으로 빌드해야 합니다.",
      "Build with only the required scope of permissions."
    ]
  ),
  question(
    [
      "키 파일을 소유자만 읽고 쓰게 하려면?\n\nNo extra ACL; parent access already correct.",
      "Which mode permits only owner read/write for a key file?\n\nNo extra ACL; parent access already correct."
    ],
    [
      [
        "600",
        "600"
      ],
      [
        "644",
        "644"
      ],
      [
        "660",
        "660"
      ],
      [
        "755",
        "755"
      ]
    ],
    0,
    [
      "600은 owner rw, group/other 없음입니다.",
      "600 means owner rw and no group/other permissions."
    ]
  ),
  question(
    [
      "공유 폴더 새 파일의 그룹 상속이 필요하다. 일반적으로 사용할 디렉터리 비트는?\n\nLinux filesystem supports standard setgid directory semantics.",
      "Which directory bit commonly enables group inheritance for new files?\n\nLinux filesystem supports standard setgid directory semantics."
    ],
    [
      [
        "setgid",
        "setgid"
      ],
      [
        "sticky",
        "sticky"
      ],
      [
        "setuid",
        "setuid"
      ],
      [
        "other write only",
        "other write only"
      ]
    ],
    0,
    [
      "setgid 디렉터리는 새 항목에 디렉터리 그룹을 상속시킵니다.",
      "A setgid directory gives new entries the directory's group."
    ]
  ),
  question(
    [
      "디렉터리 재귀 chmod 644 후 하위 파일 접근이 끊겼다. 원인은?\n\nDirectories also received 644.",
      "Recursive chmod 644 broke access to files below directories. Why?\n\nDirectories also received 644."
    ],
    [
      [
        "디렉터리 search(x)가 제거됨",
        "Directory search permission was removed"
      ],
      [
        "644가 파일을 삭제",
        "644 deletes files"
      ],
      [
        "소유자가 모두 변경",
        "All owners changed"
      ],
      [
        "커널이 교체됨",
        "Kernel replaced"
      ]
    ],
    0,
    [
      "파일과 디렉터리의 실행·탐색 의미가 다르므로 구분해야 합니다.",
      "File execution and directory search differ; treat them separately."
    ]
  ),
  question(
    [
      "root 소유 system 설정을 일반 사용자가 변경 못 한다. 최소 권한 해결은?\n\nAn authorized administrative edit is required; broader access unnecessary.",
      "A normal user cannot edit a root-owned system configuration. What fits least privilege?\n\nAn authorized administrative edit is required; broader access unnecessary."
    ],
    [
      [
        "허가된 관리 절차로 해당 설정만 수정",
        "Use an authorized admin procedure for that setting"
      ],
      [
        "전체 /etc를 777",
        "Make all /etc mode 777"
      ],
      [
        "root 비밀번호 공개",
        "Publish root password"
      ],
      [
        "모든 사용자 관리자화",
        "Make every user administrator"
      ]
    ],
    0,
    [
      "필요한 관리 작업만 제한적으로 수행합니다.",
      "Restrict privilege to the required administrative action."
    ]
  ),
  question(
    [
      "권한 문제 조사에 ls -l만으로 부족한 경우는?\n\nOutput indicates an extended ACL; apparent mode seems permissive.",
      "When can ls -l alone be insufficient for permission diagnosis?\n\nOutput indicates an extended ACL; apparent mode seems permissive."
    ],
    [
      [
        "ACL·상위 경로·마운트 정책도 적용",
        "ACLs, ancestors, and mount policy also apply"
      ],
      [
        "ls는 내용만 출력",
        "ls prints contents only"
      ],
      [
        "비트는 전혀 적용 안 됨",
        "Mode bits never apply"
      ],
      [
        "파일 이름만 권한 결정",
        "Only filename determines permission"
      ]
    ],
    0,
    [
      "유효 접근은 여러 경계를 함께 확인해야 합니다.",
      "Effective access depends on multiple boundaries."
    ]
  ),
  question(
    [
      "서비스 사용자만 로그 폴더 쓰기가 필요하다. 가장 좁은 정책은?\n\nNo team read requirement; parent paths searchable; service user app.",
      "Only the service user needs to write a log directory. Which policy is narrowest?\n\nNo team read requirement; parent paths searchable; service user app."
    ],
    [
      [
        "app 소유·700 디렉터리",
        "app ownership with mode 700"
      ],
      [
        "누구나 777",
        "Everyone gets 777"
      ],
      [
        "other만 쓰기",
        "Only other gets write"
      ],
      [
        "모든 서비스를 root로 실행",
        "Run all services as root"
      ]
    ],
    0,
    [
      "필요한 주체와 작업에만 권한을 줍니다.",
      "Grant permission only to the necessary principal and operations."
    ]
  )
] satisfies readonly QuizQuestion[];

export default questions;
