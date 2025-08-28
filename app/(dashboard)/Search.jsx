import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Colors as theme } from '../../constants/Colors'
import ViewSafe from '../../components/ViewSafe'
import { globalStyles } from '../../constants/globalStyles'


const Search = () => {
  return (
        <ViewSafe style={[globalStyles.container]}>
            <Text style={{color: theme.text}}>Search</Text>
        </ViewSafe>   
  )
}

export default Search

const styles = StyleSheet.create({})