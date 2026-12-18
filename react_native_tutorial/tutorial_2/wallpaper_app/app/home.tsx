import Categories from "@/components/categories";
import { hp } from "@/helpers/common";
import { apiCall } from "@/services/api";
import { Feather, FontAwesome6, Ionicons } from "@expo/vector-icons";
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ImageGrid from "@/components/ImageGrid";


const HomeScreen = () => {

  const { top } = useSafeAreaInsets();
  const paddingTop = top > 0 ? top : 30;
  const searchInputRef = useRef<TextInput | null>(null);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState(null);
  const [images, setImages] = useState<any[]>([]);

  function handleChangeCategory(cat: any) {
    setActiveCategory(cat);
  }

  //console.log(activeCategory)
  useEffect(() => {
    fetchImages();
  }, [])

  async function fetchImages(params: any = {page: 1}, append=true) {
    let res = await apiCall(params);
    
    if(!res) {
      console.log("No data found from the API")
      return;
    }
    //console.log(res.data.hits)
    if(res.success && res?.data?.hits) {
      if(append) {
        setImages([...images, ...res.data.hits])
      } else {
        setImages([...res.data.hits])
      }
    }
  }

  return (
    <View
      className="px-1"
      style={[
        { paddingTop },

      ]}
    >
      <StatusBar
        hidden={false}
        style="dark"
      //backgroundColor="#cccaca"
      />
      {/* header */}
      <View className="flex-row justify-between items-center px-1 bg-red-5 py-1 mb-2">
        <Pressable>
          <Text
            style={{
              fontSize: hp(4)
            }}
            className="font-bold text-gray-700"
          >
            Pixels
          </Text>
        </Pressable>
        <Pressable className="px-2 py-1 rounded">
          <FontAwesome6
            name="bars-staggered"
            size={26}
            color="#303030"
          />
        </Pressable>
      </View>
      {/* content */}
      <ScrollView
        contentContainerStyle={{
          gap: 15
        }}
      >
        {/* search bar */}
        <View className="search-bar flex-row items-center mx-1 px-1 border border-gray-300 bg-white rounded-xl">
          <View className="search-icon pl-2">
            <Feather
              name="search"
              size={24}
              color={"#858585"}
            />
          </View>
          <TextInput
            placeholder="Search for photos..."
            ref={searchInputRef}
            value={search}
            onChangeText={(value) => setSearch(value)}
            className="flex-1 text-gray-600"
            style={{
              textDecorationLine: "none"
            }}
          />
          {search && (
            <Pressable
              className="close-icon"

            >
              <Ionicons
                name="close"
                size={24}
                color={"#858585"}
              />
            </Pressable>
          )}

        </View>

        {/* categories */}
        <View
          className=""
        >
          <Categories activeCategory={activeCategory} handleChangeCategory={handleChangeCategory} />
        </View>

        {/* images grid */}
        <View>
          {images.length > 0 && (
            <ImageGrid
              images={images}
            />
          )}
        </View>

      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({

})

export default HomeScreen