import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors as theme } from '../../constants/Colors'
import ViewSafe from '../../components/ViewSafe'
import { globalStyles } from '../../constants/globalStyles'


const Files = () => {
  return (
        <ViewSafe style={[globalStyles.container]}>
            <Text style={{color: theme.text}}>Files</Text>
        </ViewSafe>   
  )
}

export default Files

const styles = StyleSheet.create({})