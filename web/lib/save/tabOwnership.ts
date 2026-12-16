export const SAVE_WRITER_LOCK = "codigdex:local-save-writer";
export type WriterStatus = "owned" | "busy" | "unavailable";

export interface SaveWriter {
  status: WriterStatus;
  release(): void;
}

/** Hold an origin-wide lock until the engine has stopped making synchronous writes.
 * A second tab never boots a writable registry. Unsupported browsers fail closed.
 */
export function acquireSaveWriter(signal: AbortSignal): Promise<SaveWriter> {
  if (!navigator.locks) return Promise.resolve({ status: "unavailable", release() {} });
  return new Promise(resolve => {
    let settled = false;
    const finish = (writer: SaveWriter) => {
      if (!settled) { settled = true; resolve(writer); }
    };
    void navigator.locks.request(SAVE_WRITER_LOCK, { ifAvailable: true }, lock => {
      if (!lock || signal.aborted) {
        finish({ status: "busy", release() {} });
        return;
      }
      return new Promise<void>(release => {
        const stop = () => { signal.removeEventListener("abort", stop); release(); };
        signal.addEventListener("abort", stop, { once: true });
        finish({ status: "owned", release: stop });
      });
    }).catch(() => finish({ status: "unavailable", release() {} }));
  });
}
