import { View, Text, SafeAreaView } from 'react-native'
import React from 'react'
import { Colors as theme } from '../constants/Colors'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const ViewSafe = ({style, ...props}) => {

    const insets = useSafeAreaInsets()

    return (
      <View style={[{
        backgroundColor: theme.background,
        paddingTop: insets.top,
        paddingBottom: insets.bottom, 
      }, style]} {...props}/>
    )
}

export default ViewSafe