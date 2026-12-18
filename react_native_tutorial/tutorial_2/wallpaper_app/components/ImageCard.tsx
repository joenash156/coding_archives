import { View, Text } from 'react-native'
import React from 'react'

interface ImageCard {
  item: string;
}

const ImageCard = ({ item }: ImageCard) => {
  return (
    <View>
      <Text>ImageCard</Text>
    </View>
  )
}

export default ImageCard