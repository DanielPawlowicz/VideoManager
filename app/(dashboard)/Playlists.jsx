import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors as theme } from '../../constants/Colors'
import ViewSafe from '../../components/ViewSafe'
import { globalStyles } from '../../constants/globalStyles'


const Playlists = () => {
  return (
        <ViewSafe style={[globalStyles.container]}>
            <Text style={{color: theme.text}}>Playlists</Text>
        </ViewSafe>   
  )
}

export default Playlists

const styles = StyleSheet.create({})