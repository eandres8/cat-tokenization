import { httpClient } from '@/src/config';
import { ICatApiDataSource } from '@/src/core/interfaces';
import { TCat } from '../types/responses/cat.type';

export function CatApiService(): ICatApiDataSource {
  const getCatList = (limit: number = 100) => {
    return httpClient
      .get<TCat[]>('/v1/images/search', {
        params: {
          'x-api-key': process.env.EXPO_PUBLIC_API_KEY,
          limit,
        },
      })
      .then((resp) => resp.data);
  };

  return {
    getCatList,
  };
}
