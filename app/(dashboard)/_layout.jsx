import { View, Text,} from 'react-native'
import React from 'react'
import { Stack, Tabs } from 'expo-router'
import { StatusBar } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { Colors as theme } from '../../constants/Colors'

const DashboardLayout = () => {

  return (
    <>
        <Tabs 
            screenOptions={{headerShown: false, tabBarStyle: {
                backgroundColor: theme.navBackground,
                paddingTop: 10,
                height: 90
            },
            tabBarActiveTintColor: theme.iconColorFocused,
            tabBarInactiveTintColor: theme.iconColor
        }}>
            <Tabs.Screen 
                name="Home" 
                options={{title: 'Home', tabBarIcon: ({focused}) => (
                    <Ionicons
                        size={24}
                        name={focused ? 'person' : 'person-outline'}
                        color={focused ? theme.iconColorFocused : theme.iconColor}
                    />
                )}}
            />
            <Tabs.Screen 
                name="Search" 
                options={{title: 'Search', tabBarIcon: ({focused}) => (
                    <Ionicons
                        size={24}
                        name={focused ? 'book' : 'book-outline'}
                        color={focused ? theme.iconColorFocused : theme.iconColor}
                    />
                )}}
            />
            <Tabs.Screen 
                name="PLaylists" 
                options={{title: 'Playlists', tabBarIcon: ({focused}) => (
                    <Ionicons
                        size={24}
                        name={focused ? 'create' : 'create-outline'}
                        color={focused ? theme.iconColorFocused : theme.iconColor}
                    />
                )}}
            />
        </Tabs>
    </>
  )
}

export default DashboardLayout