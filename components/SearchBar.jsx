import React from 'react';
import { StyleSheet, View, TextInput, Image, Pressable } from 'react-native';
import { Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons'
import { Colors as theme } from '../constants/Colors'


const SearchBar = ({ placeholder, onPress, value, onChangeText }) => {
  return (
    <Pressable onPress={onPress}>
      <View style={styles.container}>
        <Ionicons
            size={24}
            name={'search'}
            color={theme.text}
        />
        <TextInput
          onPressIn={onPress}
          placeholder={placeholder}
          value={value}
          onChangeText={onChangeText}
          placeholderTextColor="#a8b5db"
          style={styles.input}
        />
      </View>
    </Pressable>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1e1e2d', // similar to your "bg-dark-200"
    borderRadius: 999, // makes it rounded full
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  icon: {
    width: 20,
    height: 20,
    tintColor: '#ab8bff',
  },
  input: {
    flex: 1,
    marginLeft: 8,
    color: '#ffffff',
  },
});
