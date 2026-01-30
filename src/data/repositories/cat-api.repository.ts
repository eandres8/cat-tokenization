import { Cat, Result } from '@/src/core/entities';
import { ICatApiDataSource } from '@/src/core/interfaces';
import { to } from '../helpers';
import { TCat } from '../types/responses/cat.type';

export class CatApiRepository {
  constructor(private readonly catApiService: ICatApiDataSource) {}

  async getCatList(): Promise<Result<Cat[]>> {
    const result = await to<TCat[]>(this.catApiService.getCatList());

    if (result.type === 'error') {
      return result;
    }

    return Result.ok(result.data?.map(Cat.fromJson) || []);
  }

  async getFavorites() {
    return [];
  }

  async saveFavorites(cats: Cat[]) {
    return cats;
  }
}
