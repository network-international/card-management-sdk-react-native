export const DEFAULT_PIN_DISPLAY_SECONDS = 30;
export const MAX_PIN_DISPLAY_SECONDS = 60;

export function pinDisplaySeconds(timer?: number): number {
  if (typeof timer !== 'number' || !Number.isFinite(timer) || timer <= 0) {
    return DEFAULT_PIN_DISPLAY_SECONDS;
  }
  return Math.min(Math.ceil(timer), MAX_PIN_DISPLAY_SECONDS);
}

export function startPinDisplayTimer(
  seconds: number,
  onTick: (remainingSeconds: number) => void,
  onExpire: () => void
): () => void {
  let remaining = seconds;
  const interval = setInterval(() => {
    remaining -= 1;
    onTick(remaining);
    if (remaining <= 0) {
      clearInterval(interval);
      onExpire();
    }
  }, 1000);
  return () => clearInterval(interval);
}
