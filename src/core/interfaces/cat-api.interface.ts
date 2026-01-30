import { TCat } from "@/src/data/types/responses/cat.type";

export interface ICatApiDataSource {
  getCatList: () => Promise<TCat[]>;
}
