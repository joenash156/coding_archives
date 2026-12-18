import { View, Text, FlatList, Pressable } from 'react-native'
import React from 'react'
import { data } from "@/constants/data";
import { hp, wp } from "@/helpers/common"
import Animated, { FadeInRight } from "react-native-reanimated";

interface CategoryItemProps {
  title: string | null;
  index: number
  isActive: boolean;
  handleChangeCategory: (cat: string | null) => void;
}

interface CategoriesProps {
  activeCategory: string | null;
  handleChangeCategory: (cat: string | null) => void;
}

const Categories = ({ activeCategory, handleChangeCategory }: CategoriesProps) => {

  return (
    <FlatList
      horizontal
      data={data.categories}
      contentContainerStyle={{

      }}
      keyExtractor={(item: any) => item}
      className="px-1 mx-1"
      renderItem={({ item, index }) => (
        <CategoryItem
          title={item}
          index={index}
          isActive={activeCategory === item}
          handleChangeCategory={handleChangeCategory}
        />
      )}
      showsHorizontalScrollIndicator={false}
    />
  )
}

const CategoryItem = ({ title, index, isActive, handleChangeCategory }: CategoryItemProps) => {
  return(
    <Animated.View
      entering={FadeInRight.delay(index * 200).duration(800).springify()}
    >
      <Pressable
        style={[

        ]}
        className={`px-3 ${isActive ? "bg-gray-800" : "bg-white"} mx-1 border border-gray-300/60 py-2.5 rounded-2xl`}
        onPress={() => handleChangeCategory(isActive ? null: title)}
      >
        <Text
          className={`font-semibold ${isActive ? "text-white" : "text-gray-800"}`}
          style={{
            fontSize: hp(1.8)
          }}
        >{title}</Text>
      </Pressable>
    </Animated.View>
  )
}

export default Categories