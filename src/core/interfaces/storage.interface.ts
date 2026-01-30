export interface IStorageDataSource {
  save(key: string, value: any): Promise<void>;
  get<T>(key: string): Promise<T | null>;
}
