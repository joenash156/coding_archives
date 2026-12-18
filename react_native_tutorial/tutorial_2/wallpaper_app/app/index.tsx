import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { Image, Pressable, Text, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { hp, wp } from "../helpers/common";
import { useRouter } from "expo-router";

export default function Index() {

  const router = useRouter();

  return (
    <View className="flex-1">
      <StatusBar
        style="light"
        hidden={true}
      />
      <Image
        source={require("../assets/images/welcome.png")}
        resizeMode="cover"
        className=""
        style={{
          width: wp(100),
          height: hp(100),
          position: "absolute"
        }}
      />

      {/* linear gradient overlay*/}
      <Animated.View entering={FadeInDown.duration(600)} style={{ flex: 1 }}>
        <LinearGradient
          colors={['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.5)', 'white', 'white']}
          style={{
            width: wp(100),
            height: hp(75),
            bottom: 0,
            position: "absolute"
          }}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 0.8 }}
        />
        {/* content */}
        <View className="flex-1 items-center justify-end gap-4">
          <Animated.Text
            entering={FadeInDown.delay(400).springify()} 
            className="text-gray-800 font-bold" 
            style={{
            fontSize: hp(7)
          }}>
            Pixels
          </Animated.Text>
          <Animated.Text 
            entering={FadeInDown.delay(500).springify()}
            className="tracking-[0.5px] mb-4 font-semibold" 
            style={{
              fontSize: hp(2)
          }}>
            Every Pixel Tells a Story
          </Animated.Text>
          <Animated.View
            entering={FadeInDown.delay(600).springify()}
          >
            <Pressable
              className="mb-14 bg-gray-800 px-16 py-3 rounded-2xl"
              onPress={() => router.push("/home")}
            >
              <Text
              className="text-white tracking-[0.5px]"
              style={{
                fontSize: hp(3)
              }}
              >Start Explore</Text>
            </Pressable>
          </Animated.View>
        </View>
      </Animated.View>

    </View>
  );
}
