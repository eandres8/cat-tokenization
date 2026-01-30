import { createContext, useContext } from "react";

import { CatApiRepository } from "../data/repositories";
import { PaymentRepository } from "../data/repositories/payments.repository";
import { PaymentsService, StorageService } from "../data/services";
import { CatApiService } from "../data/services/cat-api.service";

interface IDIDependencies {
  catsRepository: CatApiRepository;
  paymentsRepository: PaymentRepository;
}

const DIContext = createContext<IDIDependencies>({} as IDIDependencies);

export const DIProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const apiService = CatApiService();
  const storageService = StorageService();
  const paymentService = PaymentsService();

  const catsRepository = new CatApiRepository(apiService, storageService);
  const paymentsRepository = new PaymentRepository(
    paymentService,
    storageService,
  );

  return (
    <DIContext value={{ catsRepository, paymentsRepository }}>
      {children}
    </DIContext>
  );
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
