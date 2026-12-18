import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "저장된 값과 출력을 보고 해시가 보장하는 것과 보장하지 않는 것을 구분해요.",
    "Tell from stored values and outputs what a hash does and does not guarantee."
  ],
  "example": "users\nid | password_hash\n1  | $2b$12$Q9fz...(salt+digest)   -- password 'river-lamp-9'\n2  | $2b$12$Lk3a...(salt+digest)   -- password 'river-lamp-9'",
  "questions": [
    {
      "prompt": [
        "두 사용자가 같은 비밀번호 'river-lamp-9'를 골랐는데 DB에는 $2b$12$Q9fz…와 $2b$12$Lk3a…로 다르게 저장됐어요. 값이 다른 이유는?",
        "Two users chose the same password 'river-lamp-9', yet the DB stores $2b$12$Q9fz… and $2b$12$Lk3a…. Why do the stored values differ?"
      ],
      "choices": [
        [
          "각 값에 서로 다른 무작위 솔트가 들어 있다",
          "Each value embeds its own random salt"
        ],
        [
          "두 값의 비용(cost) 설정이 다르다",
          "The two values use different cost settings"
        ],
        [
          "솔트가 같아도 bcrypt 결과는 실행마다 무작위로 바뀐다",
          "bcrypt output changes randomly even with the same salt"
        ],
        [
          "두 행 중 하나가 손상됐다",
          "One of the two rows is corrupted"
        ]
      ],
      "explanation": [
        "두 값 모두 cost가 12로 같아요. bcrypt는 같은 솔트와 cost라면 항상 같은 결과를 내므로, $12$ 뒤의 솔트 부분이 달라서 결과가 다른 거예요.",
        "Both show cost 12. bcrypt is deterministic for the same salt and cost, so the difference comes from the salt part after $12$."
      ],
      "concept": "hash-salt-uniqueness",
      "reference": "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html"
    },
    {
      "prompt": [
        "저장값 $2b$12$…에서 숫자 12가 조절하는 것은?",
        "In the stored value $2b$12$…, what does the number 12 control?"
      ],
      "choices": [
        [
          "작업량: 2^12 라운드이며 1 늘 때마다 계산 시간이 두 배가 된다",
          "The work factor: 2^12 rounds, and each +1 doubles the time"
        ],
        [
          "솔트의 길이(12바이트)",
          "The salt length (12 bytes)"
        ],
        [
          "허용되는 최대 비밀번호 길이",
          "The maximum allowed password length"
        ],
        [
          "알고리즘 버전 번호",
          "The algorithm version number"
        ]
      ],
      "explanation": [
        "버전은 2b이고 솔트 길이는 고정이에요. 12는 로그 단위 비용이라 값을 올리면 공격자의 추측 비용도 두 배씩 늘어나요.",
        "The version is 2b and the salt length is fixed. 12 is a log2 cost, so raising it doubles an attacker's guessing cost too."
      ],
      "concept": "bcrypt-cost-factor",
      "reference": "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html"
    },
    {
      "prompt": [
        "'cat'의 SHA-256 값을 알고 있을 때, 'cab'의 SHA-256 값은 어떻게 보일까요?",
        "You know SHA-256 of 'cat'. What will SHA-256 of 'cab' look like next to it?"
      ],
      "choices": [
        [
          "길이는 같고 내용은 무관해 보이며 비트의 약 절반이 다르다",
          "Same length, unrelated-looking, with about half the bits different"
        ],
        [
          "마지막 몇 글자만 다르다",
          "Only the last few hex characters differ"
        ],
        [
          "앞 두 글자가 같으니 앞부분 절반이 같다",
          "The first half matches because the first two letters match"
        ],
        [
          "입력 끝 글자가 달라 길이가 한 글자 짧다",
          "It is one character shorter because the last letter changed"
        ]
      ],
      "explanation": [
        "좋은 해시는 한 글자만 바뀌어도 출력 전체가 크게 바뀌어요(눈사태 효과). 입력이 비슷해도 출력은 비슷하지 않아요.",
        "A good hash changes its whole output for a one-letter change (avalanche effect). Similar inputs do not give similar digests."
      ],
      "concept": "avalanche-effect",
      "reference": "https://docs.python.org/3/library/hashlib.html"
    },
    {
      "prompt": [
        "3바이트 문자열과 2GB 파일을 각각 SHA-256으로 해시했어요. 두 출력의 길이는?",
        "You SHA-256 a 3-byte string and a 2 GB file. How long are the two digests?"
      ],
      "choices": [
        [
          "둘 다 256비트(16진수 64자)이다",
          "Both are 256 bits (64 hex characters)"
        ],
        [
          "파일 쪽이 데이터가 많아 더 길다",
          "The file's digest is longer because it has more data"
        ],
        [
          "3바이트 문자열 쪽은 3바이트이다",
          "The 3-byte string's digest is 3 bytes"
        ],
        [
          "내용에 따라 매번 길이가 달라진다",
          "The length varies with the content"
        ]
      ],
      "explanation": [
        "SHA-256은 입력 크기와 상관없이 항상 고정 길이 출력을 내요. 그래서 출력으로 원래 크기를 알 수 없어요.",
        "SHA-256 always produces a fixed-length digest regardless of input size, so the digest does not reveal the input size."
      ],
      "concept": "fixed-digest-length",
      "reference": "https://docs.python.org/3/library/hashlib.html"
    },
    {
      "prompt": [
        "파트너가 웹훅이 진짜임을 보여 주려 해요. SHA-256(body) 대신 HMAC-SHA256(공유 비밀, body)를 보내야 하는 이유는?",
        "A partner wants to prove its webhooks are genuine. Why send HMAC-SHA256(shared secret, body) instead of SHA-256(body)?"
      ],
      "choices": [
        [
          "공유 비밀이 없으면 공격자가 맞는 값을 계산할 수 없다",
          "Without the shared secret, an attacker cannot compute a matching value"
        ],
        [
          "HMAC 출력이 더 짧아 전송이 빠르다",
          "HMAC output is shorter, so transfer is faster"
        ],
        [
          "SHA-256은 JSON 본문을 해시할 수 없다",
          "SHA-256 cannot hash a JSON body"
        ],
        [
          "HMAC 값을 복호화하면 본문을 읽을 수 있다",
          "Decrypting the HMAC reveals the body"
        ]
      ],
      "explanation": [
        "SHA-256(body)는 본문을 바꾼 누구나 다시 계산할 수 있어요. HMAC은 비밀 키를 섞어 키를 가진 쪽만 만들 수 있고, 복호화되는 값이 아니에요.",
        "Anyone who alters the body can recompute SHA-256(body). HMAC mixes in a secret key so only key holders can produce it, and it is not decryptable."
      ],
      "concept": "hmac-vs-hash",
      "reference": "https://www.rfc-editor.org/rfc/rfc2104"
    },
    {
      "prompt": [
        "다음 중 단방향 해시가 아니라 되돌릴 수 있는 암호화로 저장해야 하는 값은?",
        "Which value must be stored with reversible encryption rather than a one-way hash?"
      ],
      "choices": [
        [
          "서버가 외부 호출 때 그대로 보내야 하는 파트너 API 토큰",
          "A partner API token your server must send on outbound calls"
        ],
        [
          "사용자의 로그인 비밀번호",
          "A user's login password"
        ],
        [
          "링크 클릭 시 대조만 하는 비밀번호 재설정 토큰",
          "A password-reset token that is only compared when the link is clicked"
        ],
        [
          "무결성 확인용 파일 체크섬",
          "A file checksum used for integrity checks"
        ]
      ],
      "explanation": [
        "원래 값을 다시 꺼내 써야 하는 경우만 복호화가 필요해요. 비밀번호와 재설정 토큰은 들어온 값과 비교만 하면 되므로 해시로 충분해요.",
        "Only values the server must reproduce need decryption. Passwords and reset tokens are only compared with incoming input, so a hash is enough."
      ],
      "concept": "hash-vs-encryption-choice",
      "reference": "https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html"
    },
    {
      "prompt": [
        "유출된 users 덤프에 행마다 솔트 열도 함께 들어 있어요. 이때 솔트가 여전히 해 주는 일은?",
        "A leaked users dump also includes each row's salt column. What does the salt still achieve?"
      ],
      "choices": [
        [
          "미리 계산한 표가 통하지 않아 해시를 하나씩 따로 공격해야 한다",
          "Precomputed tables fail, so each hash must be attacked separately"
        ],
        [
          "어떤 비밀번호든 추측이 불가능해진다",
          "Any password becomes impossible to guess"
        ],
        [
          "솔트가 유출됐으니 해시를 되돌릴 수 있게 된다",
          "Since the salt leaked, the hash becomes reversible"
        ],
        [
          "공격자에게 서버 개인 키가 추가로 필요해진다",
          "The attacker now also needs the server's private key"
        ]
      ],
      "explanation": [
        "솔트는 비밀이 아니에요. 약한 비밀번호의 추측까지 막지는 못하지만, 같은 비밀번호도 값이 달라 한 번에 대량으로 깰 수 없게 해요.",
        "A salt is not a secret. It does not stop guessing a weak password, but identical passwords differ, so they cannot be cracked in bulk at once."
      ],
      "concept": "salt-not-secret",
      "reference": "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html"
    },
    {
      "prompt": [
        "password 열에 cGFzc3dvcmQ= 가 저장돼 있어요. 이 값은 무엇일까요?",
        "The password column holds cGFzc3dvcmQ=. What is this value?"
      ],
      "choices": [
        [
          "Base64 인코딩으로, 키 없이 누구나 되돌릴 수 있다",
          "Base64 encoding, which anyone can decode without a key"
        ],
        [
          "솔트가 들어간 bcrypt 해시",
          "A salted bcrypt hash"
        ],
        [
          "키가 있어야 풀리는 AES 암호문",
          "AES ciphertext that needs a key"
        ],
        [
          "잘린 SHA-1 다이제스트",
          "A truncated SHA-1 digest"
        ]
      ],
      "explanation": [
        "끝의 = 패딩과 $ 접두어가 없는 점이 Base64의 특징이에요. 디코딩하면 'password'가 그대로 나와요. 인코딩은 보호 수단이 아니에요.",
        "The trailing = padding and the missing $ prefix mark Base64, which decodes straight to 'password'. Encoding is not protection."
      ],
      "concept": "encoding-not-hashing",
      "reference": "https://www.rfc-editor.org/rfc/rfc4648"
    },
    {
      "prompt": [
        "다운로드 페이지가 파일과 그 SHA-256 값을 같은 서버에서 제공해요. 서버가 장악되면 이 체크섬이 여전히 잡아내는 것은?",
        "A download page serves a file and its SHA-256 from the same server. If that server is compromised, what does the checksum still detect?"
      ],
      "choices": [
        [
          "전송 중 우연한 손상만 잡는다. 공격자는 둘 다 바꿀 수 있다",
          "Only accidental corruption in transit; an attacker can replace both"
        ],
        [
          "악의적으로 바꿔치기한 파일",
          "A maliciously replaced file"
        ],
        [
          "배포자가 진짜인지 여부",
          "Whether the publisher is genuine"
        ],
        [
          "파일에 악성 코드가 있는지 여부",
          "Whether the file contains malware"
        ]
      ],
      "explanation": [
        "같은 곳에 있는 해시는 함께 바뀔 수 있어요. 출처를 증명하려면 독립된 키로 만든 디지털 서명이 필요해요.",
        "A hash hosted alongside the file can be swapped with it. Proving origin needs a digital signature made with an independent key."
      ],
      "concept": "checksum-vs-signature",
      "reference": "https://csrc.nist.gov/glossary/term/digital_signature"
    },
    {
      "prompt": [
        "로그인 때 서버는 입력한 비밀번호를 저장된 bcrypt 값과 어떻게 대조하나요?",
        "At login, how does the server check a typed password against the stored bcrypt value?"
      ],
      "choices": [
        [
          "저장값에 든 솔트와 cost로 입력을 다시 해시해 비교한다",
          "Re-hash the input with the salt and cost stored in the value, then compare"
        ],
        [
          "저장값을 복호화해 평문끼리 비교한다",
          "Decrypt the stored value and compare plaintexts"
        ],
        [
          "입력을 새 무작위 솔트로 해시해 비교한다",
          "Hash the input with a new random salt and compare"
        ],
        [
          "입력 앞 8글자를 해시 앞 8글자와 비교한다",
          "Compare the input's first 8 characters with the hash's first 8"
        ]
      ],
      "explanation": [
        "해시는 되돌릴 수 없으니 같은 조건으로 다시 계산해 비교해요. 새 솔트를 쓰면 맞는 비밀번호도 다른 값이 나와 항상 실패해요.",
        "A hash cannot be reversed, so the server recomputes it under the same parameters. A new salt would make even the right password fail."
      ],
      "concept": "password-verify-flow",
      "reference": "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html"
    }
  ]
} satisfies AuthoredLesson;
