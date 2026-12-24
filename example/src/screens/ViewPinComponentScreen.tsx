import React, { useContext } from 'react';
import { type NativeStackScreenProps } from '@react-navigation/native-stack';

import { type RootStackParamList } from '../navigation/RootNavigator';
import { InputContext } from './ContextView';
import { ViewPinComponent } from '@networkinternational/ni-card-management-sdk';
import type { NIErrorResponse } from '@networkinternational/ni-card-management-sdk';
import { View, type TextStyle } from 'react-native';
import { logCallback } from '../utils/logCallback';

type ViewPinProps = NativeStackScreenProps<
  RootStackParamList,
  'ViewPinComponent'
>;

function ViewPinComponentScreen({ route }: ViewPinProps): JSX.Element {
  const { inputData: input } = useContext(InputContext);
  const { type } = route.params;

  const viewPinScreenStyle: TextStyle = {
    backgroundColor: 'darkgray',
    height: '100%',
    alignItems: 'center',
    paddingTop: 200,
  };

  return (
    <View style={viewPinScreenStyle}>
      <ViewPinComponent
        input={input}
        type={type}
        callback={(
          error: NIErrorResponse | null,
          result: string | null = null
        ) => {
          logCallback('ViewPinComponentScreen - callback', error, result);
        }}
      />
    </View>
  );
}

export default ViewPinComponentScreen;
