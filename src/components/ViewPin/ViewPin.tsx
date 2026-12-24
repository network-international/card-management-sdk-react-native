import React, { useEffect, useEffectEvent, useState } from 'react';
import { Text, type TextStyle, View } from 'react-native';

import styles from './styles';
import { themeColors } from '../../config/themeColors';
import {
  NILabels,
  NILanguageEnum,
  NIThemeEnum,
} from '../../interfaces/NiInputInterfaces';
import { type NIViewPin } from '../../interfaces/NiInterfaces';
import CapturePin from '../Pin/CapturePin';
import localLabels from '../../utils/localization';
import {
  pinDisplaySeconds,
  startPinDisplayTimer,
} from '../../utils/pinDisplayTimer';

function ViewPin({
  pinType,
  input,
  result,
  countdownTime,
  onExpire,
}: NIViewPin): JSX.Element {
  const displaySeconds = pinDisplaySeconds(countdownTime);
  const [showPin, setShowPin] = useState<boolean>(true);
  const [pinCount, setPinCount] = useState<number>(displaySeconds);
  const [maskedLength, setMaskedLength] = useState<number>(0);
  const expire = useEffectEvent((pinLength: number) => {
    setMaskedLength(pinLength);
    setShowPin(false);
    onExpire?.();
  });
  const displayedPin = showPin ? result : '*'.repeat(maskedLength);

  const { displayAttributes } = input || {};
  const language =
    (displayAttributes?.language as string) || NILanguageEnum.english;
  const theme = displayAttributes?.theme || NIThemeEnum.light;

  const countdownLabelFont =
    input &&
    input.displayAttributes &&
    input.displayAttributes.fonts &&
    input.displayAttributes.fonts.filter(
      (item) => item.label === NILabels.viewPinCountDownDescription
    );
  const countdownLabelStyle: TextStyle = {
    color:
      theme === NIThemeEnum.light
        ? themeColors.light.color
        : themeColors.dark.color,
    fontSize:
      countdownLabelFont === undefined || countdownLabelFont === null
        ? 17
        : countdownLabelFont[0]?.font.size,
    fontFamily:
      countdownLabelFont === undefined || countdownLabelFont === null
        ? 'Helvetica'
        : countdownLabelFont[0]?.font.name,
  };

  useEffect(() => {
    if (!result) {
      return undefined;
    }
    setShowPin(true);
    setPinCount(displaySeconds);
    return startPinDisplayTimer(displaySeconds, setPinCount, () =>
      expire(result.length)
    );
  }, [result, displaySeconds]);

  return (
    <View style={styles.container}>
      {!!displayedPin && (
        <CapturePin
          setPin={{
            pin: displayedPin,
            setPin: (pin: string) => pin,
            pinEditable: false,
          }}
          setNextStep={{
            step: 0,
            setNextStep: (step: number) => step,
          }}
          pinType={pinType}
          title={''}
          pinLabel={''}
          pinLabelIndex={NILabels.viewPinDescriptionLabel}
          showHideLabels={{
            show: '',
            hide: '',
          }}
          theme={theme}
          input={input}
          showPin={showPin}
        />
      )}
      {!!result && !!pinCount && (
        <Text style={[styles.countdownLabelSection, countdownLabelStyle]}>
          {(localLabels(language).viewPinCountdownLabel as Function)(pinCount)}
        </Text>
      )}
    </View>
  );
}

export default ViewPin;
