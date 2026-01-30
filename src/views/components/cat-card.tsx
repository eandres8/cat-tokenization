import Ionicons from "@expo/vector-icons/Ionicons";
import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

import { Cat } from "@/src/core/entities";

type Props = {
  cat: Cat;
  onPress: () => void;
};

const CatCard: React.FC<Props> = ({ cat, onPress }) => {
  return (
    <View className="bg-white rounded-lg shadow-md p-4 w-full">
      <View className="flex-row items-start gap-4">
        {cat.url && (
          <Image
            source={{ uri: cat.url }}
            className="h-20 w-20 rounded-t-lg mb-4"
            alt={cat.id}
          />
        )}
        <View className="mb-4 flex-1">
          <Text className="text-xl font-bold text-gray-900">{cat.id}</Text>
          <Text className="text-gray-600">
            {cat.width}x{cat.height}
          </Text>
        </View>
        <TouchableOpacity
          onPress={onPress}
          className="p-2 rounded-md items-center"
        >
          <Ionicons
            name={cat.isFav ? "heart" : "heart-outline"}
            size={32}
            color="#810081"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CatCard;
