import React from "react";
import { FlatList, Text, View } from "react-native";

import CatCard from "@/src/views/components/cat-card";
import { useCatsFavoriteViewModel } from "@/src/views/viewmodels";

const Favorites = () => {
  const { favorites, handleRemoveFavorite } = useCatsFavoriteViewModel();

  return (
    <View className="flex flex-1 bg-white">
      {!!favorites.length ? (
        <FlatList
          className="p-4"
          data={favorites}
          keyExtractor={({ id }) => id}
          renderItem={({ item }) => (
            <View className="mb-4">
              <CatCard cat={item} onPress={() => handleRemoveFavorite(item)} />
            </View>
          )}
        />
      ) : (
        <View className="w-full items-center justify-end h-80">
          <Text>No hay favoritos</Text>
        </View>
      )}
    </View>
  );
};

export default Favorites;
