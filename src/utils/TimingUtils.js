/**
 * Sleeps for {ms} milliseconds
 * @param ms
 * @returns {Promise<unknown>}
 */
export function Sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Sleeps for {ms} milliseconds
 * @param ms
 */
export function NativeSleep(ms) {
  const date = Date.now();
  let currentDate = null;
  do {
    currentDate = Date.now();
  } while (currentDate - date < ms);
}
