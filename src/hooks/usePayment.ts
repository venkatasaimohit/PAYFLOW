import { usePaymentStore } from "../store/paymentStore";
import { mockGateway } from "../services/mockGateway";
import { detectCardType } from "../utils/cardDetector";
import { maskCardNumber } from "../utils/cardFormatter";
import { useRef } from "react";

import type {
  PaymentPayload,
  Transaction
} from "../types/payment";



const MAX_ATTEMPTS = 3;
const REQUEST_TIMEOUT = 6000;

export function usePayment() {
  const inFlight = useRef(false);
  const {
    status,
    currentTransactionId,
    currentAttempt,
    transactions,
    setStatus,
    setCurrentTransaction,
    setAttempt,
    upsertTransaction
  } = usePaymentStore();

  async function executePayment(
    values: Omit<PaymentPayload, "transactionId" | "attempt">,
    transactionId: string,
    attempt: number
  ) {
    if (inFlight.current) return null;

    inFlight.current = true;

    setCurrentTransaction(transactionId);
    setAttempt(attempt);
    setStatus("processing");

    const safeTransaction: Transaction = {
      id: transactionId,
      amount: values.amount,
      currency: values.currency,
      status: "processing",
      timestamp: new Date().toISOString(),
      cardholderName: values.cardholderName,
      maskedCardNumber: maskCardNumber(values.cardNumber),
      cardType: detectCardType(values.cardNumber),
      attemptCount: attempt
    };

    upsertTransaction(safeTransaction);

    const controller = new AbortController();

    const timeoutId = setTimeout(() => {
      controller.abort();
    }, REQUEST_TIMEOUT);

    try {
      const response = await mockGateway(
        {
          ...values,
          transactionId,
          attempt
        },
        controller.signal
      );

      const finalStatus = response.status;

      setStatus(finalStatus);

      upsertTransaction({
        ...safeTransaction,
        status: finalStatus,
        timestamp: new Date().toISOString(),
        failureReason:
          finalStatus === "failed"
            ? response.message
            : undefined
      });

      return response;

    } catch (error) {
      if (controller.signal.aborted) {
        setStatus("timeout");

        upsertTransaction({
          ...safeTransaction,
          status: "timeout",
          timestamp: new Date().toISOString(),
          failureReason: "Payment request timed out"
        });

        return null;
      }

      setStatus("failed");

      upsertTransaction({
        ...safeTransaction,
        status: "failed",
        timestamp: new Date().toISOString(),
        failureReason: "Unable to process payment. Please try again."
      });

      return null;

    } finally {
      clearTimeout(timeoutId);
      inFlight.current = false;
    }
  }

  async function pay(
    values: Omit<PaymentPayload, "transactionId" | "attempt">
  ) {
    const transactionId = crypto.randomUUID();

    return executePayment(values, transactionId, 1);
  }

  async function retry(
    values: Omit<PaymentPayload, "transactionId" | "attempt">
  ) {
    if (!currentTransactionId) return;

    if (
      currentAttempt >= MAX_ATTEMPTS ||
      status === "success" ||
      status === "processing"
    ) {
      return;
    }

    return executePayment(
      values,
      currentTransactionId,
      currentAttempt + 1
    );
  }

  return {
    pay,
    retry,
    status,
    currentAttempt,
    maxAttempts: MAX_ATTEMPTS,
    transactions,
    canRetry:
      currentAttempt < MAX_ATTEMPTS &&
      (status === "failed" || status === "timeout")
  };
}