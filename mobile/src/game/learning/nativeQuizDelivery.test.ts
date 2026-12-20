import { beforeEach, expect, it, vi } from "vitest";
import { deflateRawSync } from "node:zlib";
import { loadNativeQuizTopic } from "@codigdex/quiz-content/progression/native-delivery";
import { unpackTopic } from "@codigdex/quiz-content/progression/unpack";
import { readBundledQuizTopic } from "./nativeQuizDelivery";

const files = vi.hoisted(() => ({
  download: vi.fn(), read: vi.fn(), fromModule: vi.fn(), open: vi.fn(), asset: vi.fn(() => 42),
}));

vi.mock("expo-asset", () => ({ Asset: {
  fromModule: files.fromModule.mockImplementation(() => ({ downloadAsync: files.download })),
} }));
vi.mock("expo-file-system", () => ({ File: class {
  constructor(uri: string) { files.open(uri); }
  text() { return files.read(); }
} }));
vi.mock("../../generated/quizAssets", () => ({ QUIZ_TOPIC_ASSETS: { "oss-airflow": files.asset } }));

beforeEach(() => {
  vi.clearAllMocks();
  files.download.mockResolvedValue({ localUri: "file:///bundled/airflow.quiz" });
});

it("loads only the requested bundled file and restores its bilingual content", async () => {
  const topic = { levels: [], example: "🦉", prompt: ["한글", "English"] };
  files.read.mockResolvedValue(deflateRawSync(Buffer.from(JSON.stringify(topic))).toString("base64"));
  expect(files.asset).not.toHaveBeenCalled();
  const result = await loadNativeQuizTopic("oss-airflow");
  expect(unpackTopic(result.default)).toEqual(topic);
  expect(files.fromModule).toHaveBeenCalledWith(42);
  expect(files.open).toHaveBeenCalledWith("file:///bundled/airflow.quiz");
});

it("rejects an unknown topic before accessing native files", async () => {
  await expect(readBundledQuizTopic("unknown")).rejects.toThrow("Unknown bundled quiz topic");
  expect(files.fromModule).not.toHaveBeenCalled();
});

it("reports missing local data and permits another attempt after asset or file failures", async () => {
  files.download.mockRejectedValueOnce(new Error("unavailable"));
  await expect(loadNativeQuizTopic("oss-airflow")).rejects.toThrow("unavailable");
  files.download.mockResolvedValueOnce({ localUri: null });
  await expect(loadNativeQuizTopic("oss-airflow")).rejects.toThrow("not available locally");
  files.read.mockRejectedValueOnce(new Error("read failed")).mockResolvedValueOnce("recovered");
  await expect(loadNativeQuizTopic("oss-airflow")).rejects.toThrow("read failed");
  await expect(loadNativeQuizTopic("oss-airflow")).resolves.toEqual({ default: "recovered" });
});
