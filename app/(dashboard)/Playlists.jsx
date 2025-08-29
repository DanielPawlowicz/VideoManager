import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors as theme } from '../../constants/Colors'
import ViewSafe from '../../components/ViewSafe'
import { globalStyles } from '../../constants/globalStyles'
import Constants from "expo-constants";


const Playlists = () => {

  const { youtubeApiKey } = Constants.expoConfig.extra;

console.log("YT KEY:", youtubeApiKey);

  return (
        <ViewSafe style={[globalStyles.container]}>
            <Text style={{color: theme.text}}>Playlists {youtubeApiKey}</Text>
        </ViewSafe>   
  )
}

export default Playlists

const styles = StyleSheet.create({})