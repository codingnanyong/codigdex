/** Serialize engine ownership across retries and client-side remounts. */
export function createRuntimeQueue() {
  let tail = Promise.resolve(true);
  return () => {
    const previous = tail;
    let release!: (clean: boolean) => void;
    const teardown = new Promise<boolean>(resolve => { release = resolve; });
    // A cancelled queued mount cannot release the engine owned by its predecessor.
    // An unacknowledged teardown requires a full page load for every later mount.
    tail = previous.then(prior => teardown.then(clean => prior && clean));
    return { previous, release };
  };
}
