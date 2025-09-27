import { Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-gray-100">
      <View className="bg-white p-6 rounded-2xl shadow-xl">
        <Text className="text-3xl font-extrabold text-blue-600">
          🚀 NativeWind is Working!
        </Text>
        <Text className="mt-2 text-base text-gray-700">
          Styled with Tailwind classes ✨
        </Text>
      </View>
    </View>
  );
}
