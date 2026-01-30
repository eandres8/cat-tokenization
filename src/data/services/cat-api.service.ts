import { ICatApiDataSource } from '@/src/core/interfaces';

export function CatApiService(): ICatApiDataSource {
  const getCatList = () => {
    return fetch(
      'https://api.thecatapi.com/v1/images/search?x-api-key=live_THYDhwi61hFxVVBt8VWnE9jrO7rNclh718Y4fLMqul430fyaB38EAjMAAeGObohC&limit=100',
    ).then((resp) => resp.json());
  };

  return {
    getCatList,
  };
}
