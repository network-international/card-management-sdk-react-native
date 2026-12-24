import React from 'react';
import { act, render, renderHook, screen } from '@testing-library/react-native';

import ViewPin from '../components/ViewPin/ViewPin';
import { ViewPinComponent } from '../NICardManagementComponents/ViewPinComponent';
import { useViewPin } from '../hooks/useViewPin';
import { NIPinTypeEnum } from '../interfaces/NiInputInterfaces';
import NICardManagementSDKModule from '../nativeComponents/NICardManagementSDKModule';

jest.mock('../nativeComponents/NICardManagementSDKModule', () => ({
  __esModule: true,
  default: { getPin: jest.fn() },
}));

const mockClearResult = jest.fn();
jest.mock('../hooks/useViewPin', () => {
  const actual = jest.requireActual('../hooks/useViewPin');
  return {
    ...actual,
    useViewPin: () => {
      const hook = actual.useViewPin();
      return {
        ...hook,
        clearResult: () => {
          mockClearResult();
          hook.clearResult();
        },
      };
    },
  };
});

const input = {
  bankCode: 'TEST',
  cardIdentifierId: 'test-card',
  cardIdentifierType: 'EXID',
  connectionProperties: { rootUrl: 'https://example.invalid', token: 't' },
  timer: 1,
};

beforeEach(() => {
  mockClearResult.mockClear();
  (NICardManagementSDKModule.getPin as jest.Mock).mockImplementation(
    (_input: unknown, done: (err: unknown, res: string | null) => void) =>
      done(null, PIN)
  );
});

const PIN = '4821';
const pinDigits = [...PIN];

function expectPinVisible() {
  pinDigits.forEach((digit) =>
    expect(screen.getByDisplayValue(digit)).toBeTruthy()
  );
}

function expectPinMasked() {
  pinDigits.forEach((digit) =>
    expect(screen.queryByDisplayValue(digit)).toBeNull()
  );
  expect(screen.getAllByDisplayValue('*')).toHaveLength(PIN.length);
}

async function advanceSeconds(seconds: number) {
  await act(async () => {
    jest.advanceTimersByTime(seconds * 1000);
  });
}

describe('ViewPin', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('masks the PIN and reports expiry once the display time ends', async () => {
    const onExpire = jest.fn();
    await render(
      <ViewPin
        pinType={NIPinTypeEnum.fourDigits}
        input={null}
        result={PIN}
        countdownTime={2}
        onExpire={onExpire}
      />
    );
    expectPinVisible();

    await advanceSeconds(1);
    expect(onExpire).not.toHaveBeenCalled();

    await advanceSeconds(1);
    expect(onExpire).toHaveBeenCalledTimes(1);
    expectPinMasked();
  });

  it('keeps the mask after the result is cleared', async () => {
    const view = await render(
      <ViewPin
        pinType={NIPinTypeEnum.fourDigits}
        input={null}
        result={PIN}
        countdownTime={1}
      />
    );
    await advanceSeconds(1);

    await view.rerender(
      <ViewPin
        pinType={NIPinTypeEnum.fourDigits}
        input={null}
        result=""
        countdownTime={1}
      />
    );
    expectPinMasked();
  });
});

describe('ViewPinComponent', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('clears the PIN from its state when the display time ends', async () => {
    await render(
      <ViewPinComponent
        input={input as never}
        type={NIPinTypeEnum.fourDigits}
        callback={jest.fn()}
      />
    );
    expectPinVisible();
    expect(mockClearResult).not.toHaveBeenCalled();

    await advanceSeconds(1);
    expect(mockClearResult).toHaveBeenCalledTimes(1);
    expectPinMasked();
  });
});

describe('useViewPin', () => {
  it('drops the PIN when clearResult is called', async () => {
    const { result } = await renderHook(() => useViewPin());

    await act(async () => result.current.onViewPin(input as never));
    expect(result.current.result).toBe(PIN);

    await act(async () => result.current.clearResult());
    expect(result.current.result).toBeNull();
  });
});
