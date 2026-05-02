import { View, Text, Pressable } from 'react-native'
import React from 'react'
import { Image } from 'react-native';
import { formatCurrency, formatSubscriptionDateTime, formatStatusLabel } from '@/app/lib/utils';
import clsx from 'clsx';

const SubscriptionCard = ({ 
  name, 
  price, 
  currency, 
  icon,
  billing,
  color,
  category,
  plan,
  expanded,
  renewalDate,
  paymentMethod,
  startDate,
  status,
  onPress
}: SubscriptionCardProps) => {
  return (
    <Pressable 
    onPress={onPress}
      className={clsx("sub-card", 
        expanded? 'sub-card-expanded':"bg-card")} 
      style={!expanded && color ? { backgroundColor: color } : undefined}
    >
      <View className="sub-head">
        <View className="sub-main">

          <Image 
            source={icon} 
            style={{ width: 40, height: 40, borderRadius: 10 }} 
          />

          <View className="sub-copy">
            <Text numberOfLines={1} className="sub-title">
              {name}
            </Text>

            <Text 
              numberOfLines={1} 
              ellipsizeMode='tail'
              className="sub-meta"
            >
              {
                category?.trim() ||
                plan?.trim() ||
                (renewalDate 
                  ? formatSubscriptionDateTime(renewalDate) 
                  : "No details")
              }
            </Text>
          </View>

        </View>

        <View>
          <View className="sub-price-box">

            <Text className="sub-price">
              {formatCurrency(price, currency)}
            </Text>

            <Text className="sub-billing">
              {billing}
            </Text>

          </View>
        </View>

      </View>


      {expanded && (
        <View className="sub-bdy">
           <View className="sub-details">
            <View className="sub-row">
                <View className="sub-row-copy">
                    <Text className="sub-label">
                    Payment:
                    </Text>
                    <Text className="sub-value" numberOfLines={1}
                    ellipsizeMode='tail'>
                        {paymentMethod?.trim()}
                        </Text>
                </View>
            </View>


              <View className="sub-row">
                <View className="sub-row-copy">
                    <Text className="sub-label">
                    Category:
                    </Text>
                    <Text className="sub-value" numberOfLines={1}
                    ellipsizeMode='tail'>
                        {category?.trim() || plan?.trim()}
                        </Text>
                </View>
            </View>



              <View className="sub-row">
                <View className="sub-row-copy">
                    <Text className="sub-label">
                    Started:
                    </Text>
                    <Text className="sub-value" numberOfLines={1}
                    ellipsizeMode='tail'>
                        {startDate ? formatSubscriptionDateTime(startDate) : "No details"}
                        </Text>
                </View>
            </View>


              <View className="sub-row">
                <View className="sub-row-copy">
                    <Text className="sub-label">
                    Renewal date:
                    </Text>
                    <Text className="sub-value" numberOfLines={1}
                    ellipsizeMode='tail'>
                        {renewalDate ? formatSubscriptionDateTime(renewalDate) : ""}
                        </Text>
                </View>
            </View>


            <View className="sub-row">
                <View className="sub-row-copy">
                    <Text className="sub-label">
                    status:
                    </Text>
                    <Text className="sub-value" numberOfLines={1}
                    ellipsizeMode='tail'>
                        {status ? formatStatusLabel(status) : ""}
                        </Text>
                </View>
            </View>




           </View>
            </View>
            
    )}
    </Pressable>
  )
}

export default SubscriptionCard