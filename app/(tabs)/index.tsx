import {
  HOME_BALANCE,
  HOME_SUBSCRIPTIONS,
  HOME_USER,
  UPCOMING_SUBSCRIPTIONS,
} from "@/assets/constants/data";
import { icons } from "@/assets/constants/icons";
import images from "@/assets/constants/images";
import SectionHeading from "@/components/common/SectionHeading";
import SubscriptionCard from "@/components/common/SubscriptionCard";
import UpcomingSubscriptionCard from "@/components/common/UpcomingSubscriptionCard";
import "@/global.css";
import { formatCurrency } from "@/lib/utils";
import dayjs from "dayjs";
import { useState } from "react";
import {
  FlatList,
  Image,
  ImageSourcePropType,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function Index() {
  const [expandedSubscriptionId, setExpandedSubscriptionId] = useState<
    string | null
  >(null);
  return (
    <SafeAreaView className="flex-1 bg-background p-5 flex-col gap-6">
      {/* header  */}
      <View className=" flex-row items-center justify-between">
        <View className="flex-row items-center">
          <Image
            source={images.avatar as ImageSourcePropType}
            className="size-12 rounded-fullll "
            alt="User"
          />
          <Text className="ml-3 text-2xl font-sans-bold text-primary">
            {HOME_USER.name}
          </Text>
        </View>
        <View className="size-11 rounded-full flex justify-center items-center border border-[#C6BFA2]">
          <Image
            source={icons.add as ImageSourcePropType}
            className="size-6"
            alt=""
          />
        </View>
      </View>
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="gap-6 pb-24">
          {/* balance card  */}
          <View className=" min-h-[50px] justify-between gap-6 rounded-bl-[20px] rounded-tr-[20px] bg-[#EA7A53] p-6">
            <Text className="text-xl font-sans-semibold text-white/80">
              Balance
            </Text>
            <View className="flex-row items-center justify-between">
              <Text className="text-4xl font-sans-extrabold text-white">
                {formatCurrency(HOME_BALANCE.amount)}
              </Text>
              <Text className="text-xl font-sans-semibold text-white">
                {dayjs(HOME_BALANCE.nextRenewalDate).format("MM/DD")}
              </Text>
            </View>
          </View>

          {/* upcomming  */}
          <View className="gap-5">
            <SectionHeading title="Upcomming" />

            <View>
              <FlatList
                data={UPCOMING_SUBSCRIPTIONS}
                renderItem={({ item }) => (
                  <UpcomingSubscriptionCard {...item} />
                )}
                keyExtractor={(item) => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 14 }}
                ListEmptyComponent={
                  <Text className="text-center text-primary text-sm font-sans-semibold -tracking-[0.28px] leading-[14px]">
                    No upcoming subscriptions
                  </Text>
                }
              />
            </View>
          </View>
          {/* All Subscriptions  */}
          <View className="gap-5">
            <SectionHeading title="All Subscriptions" />

            <FlatList
              data={HOME_SUBSCRIPTIONS}
              renderItem={({ item }) => (
                <SubscriptionCard
                  {...item}
                  expanded={expandedSubscriptionId === item.id}
                  onPress={() =>
                    setExpandedSubscriptionId(
                      expandedSubscriptionId === item.id ? null : item.id,
                    )
                  }
                />
              )}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ gap: 14, paddingBottom: 20 }}
              ListEmptyComponent={
                <Text className="text-center text-primary text-sm font-sans-semibold -tracking-[0.28px] leading-[14px]">
                  No active subscriptions
                </Text>
              }
              extraData={expandedSubscriptionId}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
