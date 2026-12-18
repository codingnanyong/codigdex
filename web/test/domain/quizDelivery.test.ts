import { deflateRawSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import { unpackTopic } from "@codigdex/quiz-content/progression/unpack";

describe("portable compressed quiz delivery", () => {
  it("preserves bilingual text, Unicode code examples, choices and exact numbers", () => {
    for (const suffix of ["", "x", "xy", "xyz"]) {
      const authored = {
        levels: [],
        prompt: ["입력 '가나다라마바사아자차'의 UTF-8 크기는?", "What is the UTF-8 size of '가나다라마바사아자차'?"],
        choices: ["30 bytes", "20 bytes", "10 bytes", "40 bytes"],
        code: `const value = "🦉"; // ${suffix}`,
        ratio: 0.999,
      };
      const packed = deflateRawSync(Buffer.from(JSON.stringify(authored))).toString("base64");
      expect(unpackTopic(packed)).toEqual(authored);
    }
  });

  it("fails a corrupt chunk rather than silently creating an empty quiz", () => {
    expect(() => unpackTopic("corrupt-payload")).toThrow();
  });
});
