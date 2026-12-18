import React from 'react'
import { Image, ImageSourcePropType, Text, View, Dimensions } from 'react-native'

const { width } = Dimensions.get('window');

interface StackCardProps {
  index: number
  name: string
  founder: string
  yearInvented: string
  use: string[]
  logo: ImageSourcePropType | undefined
  cardBackground: string
}

function StackCard({ index, name, founder, yearInvented, use, logo, cardBackground }: StackCardProps) {
  const isEven = index % 2 === 0;
  const isSmallScreen = width < 380;
  
  return (
    <View
      className={`rounded-2xl overflow-hidden shadow-lg ${cardBackground}`}
      style={{
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
      }}
    >
      <View className={`flex ${isSmallScreen ? 'flex-col' : (isEven ? 'flex-row-reverse' : 'flex-row')} items-center p-4`}>
        {/* Image Container */}
        <View className={`${isSmallScreen ? 'w-full mb-4' : 'w-5/12'} items-center justify-center`}>
          <View 
            className="bg-white rounded-xl p-3 shadow-md"
            style={{
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.08,
              shadowRadius: 4,
              elevation: 3,
            }}
          >
            <Image
              source={logo}
              className={`${isSmallScreen ? 'w-32 h-32' : 'w-28 h-28'} rounded-lg`}
              resizeMode="contain"
            />
          </View>
        </View>

        {/* Content Container */}
        <View className={`${isSmallScreen ? 'w-full' : 'w-7/12'} ${isEven && !isSmallScreen ? 'pr-4' : 'pl-4'}`}>
          <Text className='text-2xl font-bold text-white mb-2' numberOfLines={2}>
            {name}
          </Text>
          
          <View className="mb-3">
            <Text className='text-xs font-semibold text-white/80 uppercase tracking-wide mb-1'>
              Founded by
            </Text>
            <Text className="text-sm font-medium text-white/95">
              {founder}
            </Text>
          </View>

          <View className="mb-3">
            <Text className='text-xs font-semibold text-white/80 uppercase tracking-wide mb-1'>
              Year
            </Text>
            <Text className="text-sm font-medium text-white/95">
              {yearInvented}
            </Text>
          </View>

          <View>
            <Text className='text-xs font-semibold text-white/80 uppercase tracking-wide mb-1'>
              Used for
            </Text>
            <View className="flex-row flex-wrap gap-2">
              {use.map((item, idx) => (
                <View 
                  key={idx} 
                  className="bg-white/20 px-3 py-1 rounded-full"
                >
                  <Text className="text-xs font-medium text-white">
                    {item}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </View>
    </View>
  )
}

export default StackCard;