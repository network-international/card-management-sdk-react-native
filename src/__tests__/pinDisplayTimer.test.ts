import {
  DEFAULT_PIN_DISPLAY_SECONDS,
  MAX_PIN_DISPLAY_SECONDS,
  pinDisplaySeconds,
  startPinDisplayTimer,
} from '../utils/pinDisplayTimer';

describe('pinDisplaySeconds', () => {
  it.each([undefined, 0, -5, Number.NaN, Number.POSITIVE_INFINITY])(
    'uses the default when the timer is %p',
    (timer) => {
      expect(pinDisplaySeconds(timer)).toBe(DEFAULT_PIN_DISPLAY_SECONDS);
    }
  );

  it('keeps a positive timer within the maximum', () => {
    expect(pinDisplaySeconds(5)).toBe(5);
    expect(pinDisplaySeconds(2.5)).toBe(3);
    expect(pinDisplaySeconds(MAX_PIN_DISPLAY_SECONDS + 1)).toBe(
      MAX_PIN_DISPLAY_SECONDS
    );
  });
});

describe('startPinDisplayTimer', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('counts down and expires once after the given seconds', () => {
    const onTick = jest.fn();
    const onExpire = jest.fn();
    startPinDisplayTimer(3, onTick, onExpire);

    jest.advanceTimersByTime(2000);
    expect(onTick.mock.calls).toEqual([[2], [1]]);
    expect(onExpire).not.toHaveBeenCalled();

    jest.advanceTimersByTime(5000);
    expect(onTick).toHaveBeenLastCalledWith(0);
    expect(onExpire).toHaveBeenCalledTimes(1);
  });

  it('hides the PIN by default when no timer is given', () => {
    const onExpire = jest.fn();
    startPinDisplayTimer(pinDisplaySeconds(undefined), jest.fn(), onExpire);

    jest.advanceTimersByTime(DEFAULT_PIN_DISPLAY_SECONDS * 1000);
    expect(onExpire).toHaveBeenCalledTimes(1);
  });

  it('stops when cancelled', () => {
    const onTick = jest.fn();
    const onExpire = jest.fn();
    const cancel = startPinDisplayTimer(3, onTick, onExpire);

    jest.advanceTimersByTime(1000);
    cancel();
    jest.advanceTimersByTime(5000);
    expect(onTick).toHaveBeenCalledTimes(1);
    expect(onExpire).not.toHaveBeenCalled();
  });
});
