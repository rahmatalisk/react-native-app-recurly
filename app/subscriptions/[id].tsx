import { Link, useLocalSearchParams } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const SubscriptionDetail = () => {
  const { id } = useLocalSearchParams() as { id: string };
  return (
    <View className="flex-1 justify-center items-center">
      <Text>Subscription detail : {id}</Text>
      <Link href="/">Go to home page</Link>
    </View>
  );
};

export default SubscriptionDetail;
