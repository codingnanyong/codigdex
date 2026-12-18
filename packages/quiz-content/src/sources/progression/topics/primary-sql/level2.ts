import type { AuthoredLesson } from "../../types";

export default {
  "goal": [
    "테이블 지킴이가 길을 막고 있어요. 기본 키와 제약 조건이 실제 INSERT/DELETE 결과를 어떻게 바꾸는지 예측하세요.",
    "Table Keeper blocks the path. Predict how primary keys and constraints change real INSERT/DELETE outcomes."
  ],
  "example": "-- Assume PostgreSQL\nCREATE TABLE users (\n  id    integer PRIMARY KEY,\n  email text UNIQUE\n);\nINSERT INTO users VALUES (1, 'a@x.io');\nINSERT INTO users VALUES (1, 'b@x.io');  -- ?",
  "questions": [
    {
      "prompt": [
        "users(id integer PRIMARY KEY, email text)에 (1, 'a@x.io')가 있다. INSERT INTO users VALUES (1, 'b@x.io')의 결과는?",
        "users(id integer PRIMARY KEY, email text) holds (1, 'a@x.io'). What does INSERT INTO users VALUES (1, 'b@x.io') do?"
      ],
      "choices": [
        [
          "중복 키 오류로 거부되고 기존 행은 그대로다",
          "It fails with a duplicate-key error and the existing row is unchanged"
        ],
        [
          "기존 1번 행의 email이 b@x.io로 바뀐다",
          "Row 1's email is changed to b@x.io"
        ],
        [
          "id가 1인 행이 두 개가 된다",
          "There are now two rows with id 1"
        ],
        [
          "새 행이 id 2로 자동 저장된다",
          "The new row is saved as id 2 automatically"
        ]
      ],
      "explanation": [
        "기본 키는 UNIQUE + NOT NULL이라 같은 값은 거부됩니다. 일반 INSERT는 덮어쓰지도, 번호를 바꾸지도 않습니다. 덮어쓰려면 ON CONFLICT를 명시해야 합니다.",
        "A primary key is UNIQUE plus NOT NULL, so the duplicate is rejected. A plain INSERT never overwrites or renumbers; that needs an explicit ON CONFLICT clause."
      ],
      "concept": "pk-duplicate-insert-rejected",
      "reference": "https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-PRIMARY-KEYS"
    },
    {
      "prompt": [
        "users(id integer PRIMARY KEY, email text)에 INSERT INTO users VALUES (NULL, 'c@x.io')를 실행하면?",
        "What happens with INSERT INTO users VALUES (NULL, 'c@x.io') on users(id integer PRIMARY KEY, email text)?"
      ],
      "choices": [
        [
          "NOT NULL 위반 오류로 거부된다",
          "It is rejected with a not-null violation"
        ],
        [
          "id가 NULL인 행으로 저장된다",
          "It is stored with a NULL id"
        ],
        [
          "데이터베이스가 다음 번호를 자동으로 채운다",
          "The database fills in the next number"
        ],
        [
          "UNIQUE는 NULL끼리 다르다고 보므로 성공한다",
          "It succeeds because UNIQUE treats NULLs as distinct"
        ]
      ],
      "explanation": [
        "기본 키는 NOT NULL을 함께 강제합니다. 'NULL끼리는 다르다'는 규칙은 일반 UNIQUE 열의 이야기이고, 자동 번호는 identity나 default를 선언해야만 생깁니다.",
        "A primary key also enforces NOT NULL. 'NULLs are distinct' applies to plain UNIQUE columns, and automatic numbering only exists if an identity or default is declared."
      ],
      "concept": "pk-implies-not-null",
      "reference": "https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-PRIMARY-KEYS"
    },
    {
      "prompt": [
        "PostgreSQL 기본 설정에서 email text UNIQUE(NOT NULL 없음) 열에 email이 NULL인 행 두 개를 넣으면?",
        "With PostgreSQL defaults, you insert two rows with email NULL into a column declared email text UNIQUE (no NOT NULL). What happens?"
      ],
      "choices": [
        [
          "두 행 모두 들어간다",
          "Both rows are inserted"
        ],
        [
          "두 번째 행이 중복으로 거부된다",
          "The second row is rejected as a duplicate"
        ],
        [
          "첫 번째 행부터 거부된다",
          "Even the first row is rejected"
        ],
        [
          "두 행이 한 행으로 합쳐진다",
          "The two rows are merged into one"
        ]
      ],
      "explanation": [
        "기본적으로 UNIQUE는 NULL끼리를 같다고 보지 않아 여러 NULL을 허용합니다. 값이 반드시 있어야 하면 NOT NULL을 함께 걸어야 합니다.",
        "By default UNIQUE does not consider NULLs equal, so multiple NULLs are allowed. Add NOT NULL if every row must have a value."
      ],
      "concept": "unique-allows-multiple-nulls",
      "reference": "https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-UNIQUE-CONSTRAINTS"
    },
    {
      "prompt": [
        "order_lines에 PRIMARY KEY (order_id, line_no)가 있고 (10,1), (10,2) 행이 있다. 거부되는 새 행은?",
        "order_lines has PRIMARY KEY (order_id, line_no) and rows (10,1) and (10,2). Which new row is rejected?"
      ],
      "choices": [
        [
          "(10, 2)",
          "(10, 2)"
        ],
        [
          "(11, 1)",
          "(11, 1)"
        ],
        [
          "(10, 3)",
          "(10, 3)"
        ],
        [
          "(11, 2)",
          "(11, 2)"
        ]
      ],
      "explanation": [
        "복합 키는 열 조합 전체가 유일해야 합니다. order_id나 line_no가 각각 겹치는 것은 괜찮고, (10,2) 조합만 이미 있습니다.",
        "A composite key requires the whole combination to be unique. Repeating order_id or line_no alone is fine; only the pair (10,2) already exists."
      ],
      "concept": "composite-pk-uniqueness",
      "reference": "https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-PRIMARY-KEYS"
    },
    {
      "prompt": [
        "orders.user_id가 users(id)를 REFERENCES로 참조하고 users에는 id 1, 2만 있다. user_id = 7인 주문을 INSERT하면?",
        "orders.user_id REFERENCES users(id), and users holds only ids 1 and 2. What happens when you insert an order with user_id = 7?"
      ],
      "choices": [
        [
          "외래 키 위반으로 거부된다",
          "It is rejected with a foreign-key violation"
        ],
        [
          "주문이 들어가고 users에 7번이 자동 생성된다",
          "The order is inserted and user 7 is created automatically"
        ],
        [
          "주문이 user_id NULL로 바뀌어 들어간다",
          "The order is inserted with user_id changed to NULL"
        ],
        [
          "일단 들어가고 나중에 일괄 검사된다",
          "It is inserted now and checked later in a batch"
        ]
      ],
      "explanation": [
        "외래 키는 참조 대상 행이 있어야만 쓰기를 허용합니다. 부모 행을 자동으로 만들거나 값을 바꾸지 않으며, 기본(지연 불가) 제약은 해당 문장에서 바로 검사됩니다.",
        "A foreign key allows the write only if the referenced row exists. It never creates the parent or rewrites the value, and a default (non-deferrable) constraint is checked at that statement."
      ],
      "concept": "fk-insert-missing-parent",
      "reference": "https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-FK"
    },
    {
      "prompt": [
        "orders.user_id가 ON DELETE 옵션 없이 users(id)를 참조하고, 1번 사용자의 주문이 있다. DELETE FROM users WHERE id = 1 의 결과는?",
        "orders.user_id REFERENCES users(id) with no ON DELETE option, and user 1 has orders. What does DELETE FROM users WHERE id = 1 do?"
      ],
      "choices": [
        [
          "외래 키 위반으로 삭제가 거부된다",
          "The delete is rejected with a foreign-key violation"
        ],
        [
          "사용자와 그 주문이 함께 삭제된다",
          "The user and their orders are all deleted"
        ],
        [
          "사용자는 삭제되고 주문의 user_id는 NULL이 된다",
          "The user is deleted and the orders' user_id becomes NULL"
        ],
        [
          "사용자만 삭제되고 주문은 1을 그대로 가진다",
          "Only the user is deleted and the orders keep user_id 1"
        ]
      ],
      "explanation": [
        "기본 동작은 NO ACTION이라 참조하는 행이 남아 있으면 삭제가 실패합니다. CASCADE나 SET NULL은 명시해야만 적용됩니다.",
        "The default action is NO ACTION, so the delete fails while referencing rows exist. CASCADE or SET NULL apply only when declared."
      ],
      "concept": "fk-delete-default-no-action",
      "reference": "https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-FK"
    },
    {
      "prompt": [
        "users에 (1, 'a@x.io')가 있다. INSERT INTO users VALUES (1, 'b@x.io') ON CONFLICT (id) DO UPDATE SET email = EXCLUDED.email 실행 후 상태는?",
        "users holds (1, 'a@x.io'). After INSERT INTO users VALUES (1, 'b@x.io') ON CONFLICT (id) DO UPDATE SET email = EXCLUDED.email, what is the state?"
      ],
      "choices": [
        [
          "한 행 (1, 'b@x.io')",
          "One row: (1, 'b@x.io')"
        ],
        [
          "두 행 (1, 'a@x.io')과 (1, 'b@x.io')",
          "Two rows: (1, 'a@x.io') and (1, 'b@x.io')"
        ],
        [
          "한 행 (1, 'a@x.io') 그대로",
          "One row: (1, 'a@x.io') unchanged"
        ],
        [
          "중복 키 오류로 아무것도 바뀌지 않는다",
          "A duplicate-key error; nothing changes"
        ]
      ],
      "explanation": [
        "ON CONFLICT DO UPDATE는 키 충돌 시 기존 행을 갱신하고, EXCLUDED는 넣으려던 새 값을 가리킵니다. 값을 그대로 두는 것은 DO NOTHING일 때입니다.",
        "ON CONFLICT DO UPDATE updates the existing row on a key conflict, and EXCLUDED refers to the proposed new values. Leaving it unchanged would be DO NOTHING."
      ],
      "concept": "pk-upsert-excluded",
      "reference": "https://www.postgresql.org/docs/current/sql-insert.html#SQL-ON-CONFLICT"
    },
    {
      "prompt": [
        "id가 GENERATED ALWAYS AS IDENTITY인 빈 테이블. 'a' 삽입 후 커밋, 'b' 삽입 후 ROLLBACK, 그다음 'c'를 삽입해 커밋했다. 'c'의 id는?",
        "An empty table has id GENERATED ALWAYS AS IDENTITY. Insert 'a' and commit, insert 'b' and ROLLBACK, then insert 'c' and commit. What is 'c''s id?"
      ],
      "choices": [
        [
          "3",
          "3"
        ],
        [
          "2",
          "2"
        ],
        [
          "1",
          "1"
        ],
        [
          "오류: 번호가 비어 있다",
          "An error: a number was skipped"
        ]
      ],
      "explanation": [
        "identity는 시퀀스를 쓰며, 시퀀스에서 받은 값은 롤백돼도 되돌아가지 않습니다. 그래서 2가 빈 채로 남고, 키 번호가 연속이라고 가정하면 안 됩니다.",
        "Identity columns use a sequence, and values taken from it are not returned on rollback. 2 stays as a gap, so never assume key numbers are contiguous."
      ],
      "concept": "identity-sequence-gaps",
      "reference": "https://www.postgresql.org/docs/current/functions-sequence.html"
    },
    {
      "prompt": [
        "products의 SKU 코드는 기획팀이 가끔 바꾸고, order_lines가 products를 참조한다. SKU가 바뀌어도 order_lines를 고치지 않으려면 어떤 키 설계가 맞나?",
        "Merchandising sometimes renames product SKUs, and order_lines references products. Which key design avoids touching order_lines when a SKU changes?"
      ],
      "choices": [
        [
          "대리 키 id를 PRIMARY KEY로, sku에는 UNIQUE NOT NULL",
          "A surrogate id as PRIMARY KEY, with sku UNIQUE NOT NULL"
        ],
        [
          "sku를 PRIMARY KEY로 두고 order_lines가 sku를 참조",
          "sku as PRIMARY KEY, referenced by order_lines"
        ],
        [
          "(sku, name) 복합 PRIMARY KEY",
          "A composite PRIMARY KEY on (sku, name)"
        ],
        [
          "PRIMARY KEY 없이 name에 UNIQUE 인덱스",
          "No PRIMARY KEY, only a UNIQUE index on name"
        ]
      ],
      "explanation": [
        "외래 키가 변하지 않는 id를 가리키면 SKU 변경은 products 한 행만 바꿉니다. sku나 (sku, name)을 키로 쓰면 변경이 참조 행까지 번지고, UNIQUE가 SKU 중복은 계속 막아 줍니다.",
        "When foreign keys point at a stable id, a SKU change edits one products row. Keying on sku or (sku, name) spreads the change to referencing rows, while UNIQUE still blocks duplicate SKUs."
      ],
      "concept": "surrogate-key-stable-reference",
      "reference": "https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-FK"
    },
    {
      "prompt": [
        "기존 events 테이블의 id 값이 1, 2, 2다. ALTER TABLE events ADD PRIMARY KEY (id)의 결과는?",
        "An existing events table has id values 1, 2, 2. What does ALTER TABLE events ADD PRIMARY KEY (id) do?"
      ],
      "choices": [
        [
          "중복 값 때문에 실패하고 테이블은 바뀌지 않는다",
          "It fails because of the duplicates and the table is unchanged"
        ],
        [
          "성공하고 중복된 2 중 하나를 지운다",
          "It succeeds and deletes one of the duplicate 2s"
        ],
        [
          "성공하고 이후 새 행에만 적용된다",
          "It succeeds and applies only to new rows"
        ],
        [
          "성공하고 두 번째 2를 3으로 바꾼다",
          "It succeeds and renumbers the second 2 to 3"
        ]
      ],
      "explanation": [
        "제약을 추가할 때 기존 데이터도 검사하며, 위반하면 명령 전체가 실패합니다. 데이터를 자동으로 지우거나 바꾸지 않으니 중복부터 정리해야 합니다.",
        "Adding the constraint checks existing data, and any violation fails the whole command. The data is never deleted or renumbered automatically, so fix the duplicates first."
      ],
      "concept": "add-pk-existing-duplicates",
      "reference": "https://www.postgresql.org/docs/current/sql-altertable.html"
    }
  ]
} satisfies AuthoredLesson;
