import { Cat, Result } from '@/src/core/entities';
import { ICatApiDataSource, IStorageDataSource } from '@/src/core/interfaces';
import { to } from '../helpers';
import { TCat } from '../types/responses/cat.type';

export class CatApiRepository {
  constructor(
    private readonly catApiService: ICatApiDataSource,
    private readonly storageService: IStorageDataSource,
  ) {}

  async getCatList(): Promise<Result<Cat[]>> {
    const result = await to<TCat[]>(this.catApiService.getCatList());

    if (result.type === 'error') {
      return result;
    }

    return Result.ok(result.data?.map(Cat.fromJson) || []);
  }

  async getFavorites() {
    const result = await to(this.storageService.get<Cat[]>('@favorites'));

    if (result.type === 'error') {
      return result;
    }

    return Result.ok(result.data?.map(Cat.fromJson) || []);
  }

  async saveFavorites(cats: Cat[]) {
    return to(
      this.storageService.save(
        '@favorites',
        cats.map((c) => c.toJson()),
      ),
    );
  }
}
