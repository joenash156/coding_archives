import StackCard from "@/components/StackCard";
import stacks from "@/data/TechStacks";
import { StatusBar } from "expo-status-bar";
import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView className="flex-1 bg-gradient-to-b from-slate-50 to-slate-100">
      <View className="flex-1 bg-slate-50">
        <StatusBar style="dark" />
        <FlatList
          data={stacks}
          keyExtractor={(item, index) => `${item.name}-${index}`}
          showsVerticalScrollIndicator={false}
          contentContainerClassName="px-4 py-6"
          ListHeaderComponent={
            <View className="mb-6">
              <Text className="text-4xl font-bold text-slate-800 mb-2">
                Explore Technologies
              </Text>
              <Text className="text-base text-slate-600">
                Discover the tools that power modern development
              </Text>
            </View>
          }
          renderItem={({ item, index }) => {
            return (
              <StackCard
                key={`${item.name}-${index}`}
                index={index}
                name={item.name}
                founder={item.founder}
                yearInvented={item.yearInvented}
                use={item.use}
                logo={item.logo}
                cardBackground={item.cardBackground}
              />
            );
          }}
          ItemSeparatorComponent={() => <View className="h-4" />}
        />
      </View>
    </SafeAreaView>
  );
}
