export function StorageService() {
  const saveFavorites = async (favorites: unknown) => {
    // await AsyncStorage.setItem('@favorites', JSON.stringify(favorites));
  };

  const getFavorites = async () => {
    // const data = await AsyncStorage.getItem('@favorites');
    // return data ? JSON.parse(data) : [];
  };

  return {
    saveFavorites,
    getFavorites,
  };
}
