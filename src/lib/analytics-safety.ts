/** Keep telemetry out of the user action's success and failure paths. */
export function trackBestEffort(send: () => unknown): void {
  try {
    void Promise.resolve(send()).catch(() => {});
  } catch {
    // An analytics error must never interrupt the guide.
  }
}
