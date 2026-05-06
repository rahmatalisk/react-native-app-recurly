import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const stats = [
  { label: "Revenue", value: "$12,400", change: "+8%" },
  { label: "Users", value: "3,280", change: "+3%" },
  { label: "Orders", value: "642", change: "-2%" },
  { label: "Growth", value: "18%", change: "+5%" },
];

export default function Dashboard() {
  return (
    <SafeAreaView className="flex-1 bg-gray-100">
      <ScrollView className="px-4 py-6">
        {/* Header */}
        <Text className="text-2xl font-bold text-gray-800 mb-1">Dashboard</Text>
        <Text className="text-sm text-gray-500 mb-6">Welcome back 👋</Text>

        {/* Stats Grid */}
        <View className="flex-row flex-wrap gap-3">
          {stats.map((stat) => (
            <View
              key={stat.label}
              className="bg-white rounded-2xl p-4 w-[47%] shadow-sm"
            >
              <Text className="text-gray-500 text-xs mb-1">{stat.label}</Text>
              <Text className="text-xl font-bold text-gray-800">
                {stat.value}
              </Text>
              <Text
                className={`text-xs mt-1 font-medium ${
                  stat.change.startsWith("+")
                    ? "text-green-500"
                    : "text-red-400"
                }`}
              >
                {stat.change} this week
              </Text>
            </View>
          ))}
        </View>

        {/* Recent Activity */}
        <Text className="text-lg font-semibold text-gray-700 mt-8 mb-3">
          Recent Activity
        </Text>
        {[1, 2, 3].map((i) => (
          <View
            key={i}
            className="bg-white rounded-xl px-4 py-3 mb-2 flex-row items-center justify-between shadow-sm"
          >
            <View className="flex-row items-center gap-3">
              <View className="w-9 h-9 rounded-full bg-indigo-100 items-center justify-center">
                <Text className="text-indigo-600 font-bold">U{i}</Text>
              </View>
              <View>
                <Text className="text-gray-800 font-medium text-sm">
                  User {i} placed an order
                </Text>
                <Text className="text-gray-400 text-xs">2 min ago</Text>
              </View>
            </View>
            <Text className="text-green-500 text-sm font-semibold">+$120</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
