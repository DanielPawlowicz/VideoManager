import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import ViewSafe from '../../components/ViewSafe'
import { Colors as theme } from '../../constants/Colors'
import { globalStyles } from '../../constants/globalStyles'
import TrackPlayer from 'react-native-track-player';
import trackPlayerService from '../../services/TrackPlayerService'

TrackPlayer.registerPlaybackService(() => trackPlayerService);

const index = () => {
  return (
        <ViewSafe style={[globalStyles.container]}>
            <Text style={{color: theme.text}}>Home / Index</Text>
        </ViewSafe>    
    )
}

export default index

const styles = StyleSheet.create({
  
})