import React, { useContext } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

type SetPinProps = NativeStackScreenProps<RootStackParamList, 'SetPin'>;

import { SetPinView } from '@networkinternational/ni-card-management-sdk';
import type { NIErrorResponse } from '@networkinternational/ni-card-management-sdk';
import { type RootStackParamList } from '../navigation/RootNavigator';
import { InputContext } from './ContextView';
import { goBackWithFeedback } from '../utils/goBackWithFeedback';
import { logCallback } from '../utils/logCallback';

function SetPinScreen({ navigation, route }: SetPinProps): JSX.Element {
  const { inputData: input } = useContext(InputContext);
  const { type } = route.params;

  return (
    <SetPinView
      input={input}
      type={type}
      callback={(
        error: NIErrorResponse | null,
        result: string | null = null
      ) => {
        logCallback('SetPinScreen - callback', error, result);
        goBackWithFeedback(navigation, error, result);
      }}
    />
  );
}

export default SetPinScreen;
