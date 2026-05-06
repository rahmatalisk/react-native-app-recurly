import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

const SectionHeading = ({ title }: { title: string }) => {
  return (
    <View className="flex-row items-center justify-between">
      <Text className="text-xl font-sans-bold text-primary -tracking-[0.4px] leading-[110%]">
        {title}
      </Text>
      <TouchableOpacity
        className="px-3.5 py-2.5 border border-border rounded-full"
        activeOpacity={0.8}
      >
        <Text className="text-base font-sans-semibold text-primary leading-[16px] -tracking-[0.32px]">
          View all
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default SectionHeading;
