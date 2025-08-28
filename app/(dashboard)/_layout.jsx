import { View, Text,} from 'react-native'
import React from 'react'
import { Stack, Tabs } from 'expo-router'
import { StatusBar } from 'react-native'
import { Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons'
import { Colors as theme } from '../../constants/Colors'

const DashboardLayout = () => {

  return (
    <>
        <Tabs 
            screenOptions={{headerShown: false, tabBarStyle: {
                backgroundColor: theme.navBackground,
                paddingTop: 10,
                height: 110
            },
            tabBarActiveTintColor: theme.iconColorFocused,
            tabBarInactiveTintColor: theme.iconColor
        }}>
            <Tabs.Screen 
                name="index" 
                options={{title: 'Home', tabBarIcon: ({focused}) => (
                    <Ionicons
                        size={24}
                        name={focused ? 'home' : 'home-outline'}
                        color={focused ? theme.iconColorFocused : theme.iconColor}
                    />
                )}}
            />
            <Tabs.Screen 
                name="Search" 
                options={{title: 'Search', tabBarIcon: ({focused}) => (
                    <Ionicons
                        size={24}
                        name={focused ? 'search' : 'search-outline'}
                        color={focused ? theme.iconColorFocused : theme.iconColor}
                    />
                )}}
            />
            <Tabs.Screen 
                name="Playlists" 
                options={{title: 'Playlists', tabBarIcon: ({focused}) => (
                    <MaterialCommunityIcons
                        size={24}
                        name={focused ? 'playlist-music' : 'playlist-music-outline'}
                        color={focused ? theme.iconColorFocused : theme.iconColor}
                    />
                    // <Ionicons
                    //     size={24}
                    //     name={focused ? 'search' : 'search-outline'}
                    //     color={focused ? theme.iconColorFocused : theme.iconColor}
                    // />
                )}}
            />
            <Tabs.Screen 
                name="Videos" 
                options={{title: 'Videos', tabBarIcon: ({focused}) => (
                    <MaterialIcons
                        size={24}
                        name={focused ? 'play-circle' : 'play-circle-outline'}
                        color={focused ? theme.iconColorFocused : theme.iconColor}
                    />
                )}}
            />
            <Tabs.Screen 
                name="Files" 
                options={{title: 'Files', tabBarIcon: ({focused}) => (
                    <MaterialCommunityIcons
                        size={24}
                        name={focused ? 'file-download' : 'file-download-outline'}
                        color={focused ? theme.iconColorFocused : theme.iconColor}
                    />
                )}}
            />
        </Tabs>
    </>
  )
}

export default DashboardLayout