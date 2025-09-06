import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import ViewSafe from '../../components/ViewSafe'
import { Colors as theme } from '../../constants/Colors'
import { globalStyles } from '../../constants/globalStyles'
// import TrackPlayer from 'react-native-track-player';
// import trackPlayerService from '../../services/TrackPlayerService'


const Home = () => {
    // TrackPlayer.registerPlaybackService(() => trackPlayerService);
  return (
        <ViewSafe style={[globalStyles.container]}>
            <Text style={{color: theme.text}}>Home / Index</Text>
        </ViewSafe>    
    )
}

export default Home

const styles = StyleSheet.create({
  
})