import { icons } from '@/constants/icons';
import { images } from '@/constants/images';
import { ImageBackground } from 'expo-image';
import { Tabs } from 'expo-router';
import React from 'react';
import { Image, Text, View } from "react-native";


const TabIcon = ({ focused, icon, title }: any) => {
  if (focused) {
    return (
      <ImageBackground source={images.highlight}
        className=""
        style={{
          flex: 1,
          flexDirection: "row",
          minWidth: 100,
          minHeight: 50,
          width: "100%",
          height: "100%",
          marginTop: 2,
          borderRadius: 50,
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          
        }}>
        <Image source={icon} className="size-5" tintColor="#151312" />
        <Text className="text-gray-800 font-semibold ml-1 text-sm">{title}</Text>
      </ImageBackground>
    );
  }
  return (
    <View className="flex flex-row size-full justify-center items-center rounded-full">
      <Image source={icon} className="size-5" tintColor="#a8b5db" />
    </View>
  );
}

const _Layout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarItemStyle: {
          width: "100%",
          height: "100%",
          justifyContent: "center",
          alignItems: "center",
          marginTop: 4,
        },
        tabBarStyle: {
          backgroundColor: "#0f0d23",
          borderRadius: 50,
          marginHorizontal: 15,
          marginBottom: 36,
          height: 49,
          position: "absolute",
          overflow: "hidden",
          borderWidth: 1,
          borderColor: "#0f0d23"
        }
      }}
    >
      <Tabs.Screen
        name='index'
        options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.home} title="Home" />
          )
        }}
      />
      <Tabs.Screen
        name='search'
        options={{
          title: "Search",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.search} title="Search" />
          )
        }}
      />
      <Tabs.Screen
        name='saved'
        options={{
          title: "Saved",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.save} title="Saved" />
          )
        }}
      />
      <Tabs.Screen
        name='profile'
        options={{
          title: "Profile",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon={icons.person} title="Profile" />
          )
        }}
      />
    </Tabs>
  )
}

export default _Layout