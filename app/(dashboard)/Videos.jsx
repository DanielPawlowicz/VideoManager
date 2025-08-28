import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors as theme } from '../../constants/Colors'
import ViewSafe from '../../components/ViewSafe'
import { globalStyles } from '../../constants/globalStyles'


const Videos = () => {
  return (
        <ViewSafe style={[globalStyles.container]}>
            <Text style={{color: theme.text}}>Videos</Text>
        </ViewSafe>   
  )
}

export default Videos

const styles = StyleSheet.create({})