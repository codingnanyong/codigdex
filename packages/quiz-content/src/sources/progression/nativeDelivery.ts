type NativeTopicLoader = (topicId: string) => Promise<string>;

let loader: NativeTopicLoader | undefined;

/** The native app owns bundled-file access; this package stays platform neutral. */
export function configureNativeQuizDelivery(load: NativeTopicLoader) {
  loader = load;
}

export async function loadNativeQuizTopic(topicId: string): Promise<{ default: string }> {
  if (!loader) throw new Error("Native quiz delivery is not configured");
  return { default: await loader(topicId) };
}
