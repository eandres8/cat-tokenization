import AsyncStorage from '@react-native-async-storage/async-storage';

import { IStorageDataSource } from '@/src/core/interfaces';

export function StorageService(): IStorageDataSource {
  const save = async (key: string, value: any) => {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  };

  const get = async <T>(key: string) => {
    const data = await AsyncStorage.getItem(key);
    return data ? (JSON.parse(data) as T) : null;
  };

  return {
    save,
    get,
  };
}
