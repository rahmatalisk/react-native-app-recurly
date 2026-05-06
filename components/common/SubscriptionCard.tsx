import {
  formatCurrency,
  formatStatusLabel,
  formatSubscriptionDateTime,
} from "@/lib/utils";
import { clsx } from "clsx";
import React from "react";
import {
  Image,
  ImageSourcePropType,
  Pressable,
  Text,
  View,
} from "react-native";

const SubscriptionCard = ({
  name,
  price,
  currency,
  icon,
  billing,
  color,
  category,
  plan,
  renewalDate,
  onPress,
  expanded,
  paymentMethod,
  startDate,
  status,
}: SubscriptionCardProps) => {
  return (
    <Pressable
      onPress={onPress}
      className={clsx(
        "p-5 rounded-tr-[20px] rounded-bl-[20px] border border-border gap-2.5",
      )}
      style={{ backgroundColor: expanded ? "#8BCBB8" : color ? color : "#fff" }}
    >
      <View className="flex-row items-center gap-2.5">
        <View className="bg-[#F6ECC9] rounded-[10px] aspect-square size-[50px] justify-center items-center">
          <Image
            source={icon as ImageSourcePropType}
            className="size-[30px] rounded-full"
          />
        </View>
        <View className="flex-1 flex-col gap-2">
          <Text
            className="text-primary text-lg -tracking-[0.36px] font-sans-bold leading-[18px]"
            numberOfLines={1}
          >
            {name}
          </Text>
          <Text
            className="text-[#435875] text-sm font-sans-semibold -tracking-[0.28px] leading-[14px]"
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {category?.trim() ||
              plan?.trim() ||
              (renewalDate ? formatSubscriptionDateTime(renewalDate) : "")}
          </Text>
        </View>
        <View className="flex flex-col gap-2">
          <Text
            className="text-primary text-lg -tracking-[0.36px] font-sans-bold leading-[18px]"
            numberOfLines={1}
          >
            {formatCurrency(price, currency)}
          </Text>
          <Text
            className="text-[#435875] text-sm font-sans-semibold -tracking-[0.28px] leading-[14px]"
            numberOfLines={1}
          >
            {billing}
          </Text>
        </View>
      </View>

      {expanded && (
        <>
          <View className="flex flex-col gap-6 py-2.5">
            <View className="gap-4">
              {/* row item  */}
              <View className="flex-row items-center gap-2.5">
                <Text className="text-base font-sans-semibold leading-[17.6px] -tracking-[0.32px] text-[#435875]">
                  Payment:
                </Text>
                <Text
                  className="text-primary text-base -tracking-[0.36px] font-sans-bold leading-[18px]  "
                  ellipsizeMode="tail"
                  numberOfLines={1}
                >
                  {paymentMethod?.trim() || "N/A"}
                </Text>
              </View>
              {/* row item  */}
              <View className="flex-row items-center gap-2.5">
                <Text className="text-base font-sans-semibold leading-[17.6px] -tracking-[0.32px] text-[#435875]">
                  Category:
                </Text>
                <Text
                  className="text-primary text-base -tracking-[0.36px] font-sans-bold leading-[18px]  "
                  ellipsizeMode="tail"
                  numberOfLines={1}
                >
                  {category?.trim() || plan?.trim()}
                </Text>
              </View>
              {/* row item  */}
              <View className="flex-row items-center gap-2.5">
                <Text className="text-base font-sans-semibold leading-[17.6px] -tracking-[0.32px] text-[#435875]">
                  Started:
                </Text>
                <Text
                  className="text-primary text-base -tracking-[0.36px] font-sans-bold leading-[18px]  "
                  ellipsizeMode="tail"
                  numberOfLines={1}
                >
                  {startDate ? formatSubscriptionDateTime(startDate) : "N/A"}
                </Text>
              </View>
              <View className="flex-row items-center gap-2.5">
                <Text className="text-base font-sans-semibold leading-[17.6px] -tracking-[0.32px] text-[#435875]">
                  Renewal date:
                </Text>
                <Text
                  className="text-primary text-base -tracking-[0.36px] font-sans-bold leading-[18px]  "
                  ellipsizeMode="tail"
                  numberOfLines={1}
                >
                  {renewalDate
                    ? formatSubscriptionDateTime(renewalDate)
                    : "N/A"}
                </Text>
              </View>
              {/* row item  */}
              <View className="flex-row items-center gap-2.5">
                <Text className="text-base font-sans-semibold leading-[17.6px] -tracking-[0.32px] text-[#435875]">
                  Status:
                </Text>
                <Text
                  className="text-primary text-base -tracking-[0.36px] font-sans-bold leading-[18px]  "
                  ellipsizeMode="tail"
                  numberOfLines={1}
                >
                  {status ? formatStatusLabel(status) : "N/A"}
                </Text>
              </View>
            </View>
          </View>
        </>
      )}
    </Pressable>
  );
};

export default SubscriptionCard;
