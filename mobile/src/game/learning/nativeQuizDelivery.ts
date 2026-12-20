import { Asset } from "expo-asset";
import { File } from "expo-file-system";
import { configureNativeQuizDelivery } from "@codigdex/quiz-content/progression/native-delivery";
import { QUIZ_TOPIC_ASSETS } from "../../generated/quizAssets";

export async function readBundledQuizTopic(topicId: string): Promise<string> {
  const loadAsset = QUIZ_TOPIC_ASSETS[topicId];
  if (!loadAsset) throw new Error(`Unknown bundled quiz topic: ${topicId}`);
  const asset = await Asset.fromModule(loadAsset()).downloadAsync();
  if (!asset.localUri) throw new Error(`Quiz asset is not available locally: ${topicId}`);
  return new File(asset.localUri).text();
}

configureNativeQuizDelivery(readBundledQuizTopic);
