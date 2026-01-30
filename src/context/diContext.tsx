import { createContext, useContext } from "react";

import { CatApiRepository } from "../data/repositories";
import { CatApiService } from "../data/services/cat-api.service";

interface IDIDependencies {
  catsRepository: CatApiRepository;
}

const DIContext = createContext<IDIDependencies>({} as IDIDependencies);

export const DIProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const apiService = CatApiService();
  //   const storageService = new StorageService();
  const catsRepository = new CatApiRepository(apiService);

  return <DIContext value={{ catsRepository }}>{children}</DIContext>;
};

/**
 * Create and share a set of repositories instances
 * @return { IDIDependencies }
 */
export const useDI = () => {
  const context = useContext(DIContext);

  if (!context) throw new Error("useDI debe usarse dentro de DIProvider");

  return context;
};
