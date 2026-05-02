import "@/global.css";
import { Text, View, Image, FlatList } from "react-native";
import { styled } from "nativewind";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

import images from "@/constants/images";
import { HOME_BALANCE, HOME_SUBSCRIPTIONS, HOME_USER, UPCOMING_SUBSCRIPTIONS } from "@/constants/data";
import { icons } from "@/constants/icons";

import { formatCurrency } from "../lib/utils";
import dayjs from "dayjs";

import ListHeading from "@/components/ListHeading";
import UpcomingSubscriptionCard from "@/components/UpcomingSubscriptionCard";
import SubscriptionCard from "@/components/SubscriptionCard";

import { useState } from "react";

const SafeAreaView = styled(RNSafeAreaView);

export default function App() {

  const [expandedSubscriptionId, setExpandedSubscriptionId] = useState<string | null>(null);

  return (
    <SafeAreaView className="flex-1 bg-background p-5">

      <FlatList
        data={HOME_SUBSCRIPTIONS}
        keyExtractor={(item) => item.id}

        // 🔥 HEADER (sab upar ka content yahin jayega)
        ListHeaderComponent={() => (
          <View>

            {/* HEADER */}
            <View className="home-user">
              <Image source={images.avatar} className="home-avatar" />
              <Text className="home-user-name">{HOME_USER.name}</Text>
              <Image source={icons.add} className="home-add-icon" />
            </View>

            {/* BALANCE */}
            <View className="home-balance-card">
              <Text className="home-balance-label">Balance</Text>

              <View className="home-balance-row">
                <Text className="home-balance-amount">
                  {formatCurrency(HOME_BALANCE.amount)}
                </Text>

                <Text className="home-balance-date">
                  {dayjs(HOME_BALANCE.nextRenewalDate).format("MM/DD")}
                </Text>
              </View>
            </View>

            {/* UPCOMING */}
            <View className="mb-5">
              <ListHeading title="Upcoming" />

              <FlatList
                data={UPCOMING_SUBSCRIPTIONS}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <UpcomingSubscriptionCard {...item} />
                )}
                horizontal
                showsHorizontalScrollIndicator={false}
                ListEmptyComponent={
                  <Text className="home-empty-state">
                    No upcoming renewals yet.
                  </Text>
                }
              />
            </View>

            {/* ALL SUBSCRIPTIONS HEADING */}
            <View>
              <ListHeading title="All Subscriptions" />
            </View>

          </View>
        )}

        // 🔥 MAIN LIST (subscriptions)
        renderItem={({ item }) => (
          <SubscriptionCard
            {...item}
            expanded={expandedSubscriptionId === item.id}
            onPress={() =>
              setExpandedSubscriptionId((currentId) =>
                currentId === item.id ? null : item.id
              )
            }
          />
        )}

        extraData={expandedSubscriptionId}

        ItemSeparatorComponent={() => <View className="h-4" />}

        showsVerticalScrollIndicator={false}

        ListEmptyComponent={
          <Text className="home-empty-state">
            No subscriptions found. Start adding some!
          </Text>
        }
        contentContainerClassName="pb-25"
      />
      

    </SafeAreaView>
  );
}