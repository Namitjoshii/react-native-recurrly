import { View, Text, Image } from "react-native";
import React from "react";
import { formatCurrency } from "../app/lib/utils";

const UpcomingSubscriptionCard = ({
  name,
  price,
  daysLeft,
  icon,
  currency,
}: UpcomingSubscriptionCardProps) => {
  return (
    <View className="upcoming-card">
      <View className="upcoming-row">
        <Image source={icon} style={{ width: 40, height: 40 }} />

        <View>
          <Text className="upcoming-price">
            {formatCurrency(price, currency)}
          </Text>

          <Text className="upcoming-meta">
            {daysLeft > 1
              ? `${daysLeft} days left`
              : "Last day"}
          </Text>
        </View>
      </View>

      <Text className="upcoming-name">
        {name}
      </Text>
    </View>
  );
};

export default UpcomingSubscriptionCard;