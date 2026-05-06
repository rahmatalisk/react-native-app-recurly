import { formatCurrency } from "@/lib/utils";
import React from "react";
import { Image, ImageSourcePropType, Text, View } from "react-native";

const UpcomingSubscriptionCard = ({
  name,
  price,
  daysLeft,
  icon,
  currency,
}: UpcomingSubscription) => {
  return (
    <View className="py-5 px-3.5 border border-[#C6BFA2] rounded-[16px] gap-3.5 w-[160px]">
      <View className="flex-row items-center gap-2.5">
        <View className="bg-[#F6ECC9] rounded-[10px] aspect-square size-[50px] justify-center items-center">
          <Image
            source={icon as ImageSourcePropType}
            className="size-[30px] rounded-full"
          />
        </View>

        <View className="flex flex-col gap-2">
          <Text className="text-primary text-lg -tracking-[0.36px] font-sans-bold leading-[18px]">
            {formatCurrency(price, currency)}
          </Text>
          <Text
            className="text-[#435875] text-sm font-sans-semibold -tracking-[0.28px] leading-[14px]"
            numberOfLines={1}
          >
            {daysLeft > 1 ? `${daysLeft} days left` : "Renewing soon"}
          </Text>
        </View>
      </View>
      <Text
        className="text-primary -tracking-[0.36px] leading-[19.8px] font-sans-bold text-lg"
        numberOfLines={1}
      >
        {name}
      </Text>
    </View>
  );
};

export default UpcomingSubscriptionCard;
