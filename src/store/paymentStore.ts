import { create } from "zustand";
import { persist } from "zustand/middleware";

import type {
  PaymentState,
  PaymentStatus,
  Transaction,
} from "../types/payment";

interface PaymentActions {
  setStatus: (status: PaymentStatus) => void;

  setCurrentTransaction: (id: string) => void;

  setAttempt: (attempt: number) => void;

  upsertTransaction: (transaction: Transaction) => void;

  selectTransaction: (transaction: Transaction | null) => void;

  resetPayment: () => void;
}

const initialState: PaymentState = {
  status: "idle",
  currentTransactionId: null,
  currentAttempt: 0,
  maxAttempts: 3,
  transactions: [],
  selectedTransaction: null,
};

export const usePaymentStore = create<PaymentState & PaymentActions>()(
  persist(
    (set) => ({
      ...initialState,

      setStatus: (status) => set({ status }),

      setCurrentTransaction: (id) => set({ currentTransactionId: id }),

      setAttempt: (attempt) => set({ currentAttempt: attempt }),

      upsertTransaction: (transaction) =>
        set((state) => {
          const exists = state.transactions.some(
            (item) => item.id === transaction.id,
          );

          return {
            transactions: exists
              ? state.transactions.map((item) =>
                  item.id === transaction.id ? transaction : item,
                )
              : [transaction, ...state.transactions],
          };
        }),

      selectTransaction: (transaction) =>
        set({ selectedTransaction: transaction }),

      resetPayment: () =>
        set({
          status: "idle",
          currentTransactionId: null,
          currentAttempt: 0,
          selectedTransaction: null,
        }),
    }),
    {
      name: "payflow-transactions",

      // Persist transaction history only.
      partialize: (state) =>
        ({
          transactions: state.transactions,
        }) as PaymentState & PaymentActions,
    },
  ),
);
