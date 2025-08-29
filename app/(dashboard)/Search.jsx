import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { Colors as theme } from '../../constants/Colors'
import ViewSafe from '../../components/ViewSafe'
import { globalStyles } from '../../constants/globalStyles'
import SearchBar from '../../components/SearchBar'

const Search = () => {

  const [searchValue, setSearchValue] = useState('');

  const handleSearchPress = () => {
    console.log('Search bar pressed!');
  };

  const handleTextChange = (text) => {
    setSearchValue(text);
  };

  return (
        <ViewSafe style={[globalStyles.container]}>
            <Text style={{color: theme.text}}>Search</Text>
            <SearchBar 
              placeholder="Search here..."
              onPress={handleSearchPress}
              value={searchValue}
              onChangeText={handleTextChange}
            />
        </ViewSafe>   
  )
}

export default Search

const styles = StyleSheet.create({})