import type { PaymentPayload, GatewayResponse } from "../types/payment";

function delay(milliseconds: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException("Request aborted", "AbortError"));
      return;
    }

    const timer = setTimeout(() => {
      signal.removeEventListener("abort", onAbort);
      resolve();
    }, milliseconds);

    function onAbort() {
      clearTimeout(timer);

      reject(new DOMException("Request aborted", "AbortError"));
    }

    signal.addEventListener("abort", onAbort, { once: true });
  });
}

export async function mockGateway(
  payload: PaymentPayload,
  signal: AbortSignal,
): Promise<GatewayResponse> {
  // This is a mock service. Never log or persist card credentials.
  const random = Math.random();

  if (random < 0.6) {
    await delay(2000, signal);

    return {
      status: "success",
      transactionId: payload.transactionId,
      message: "Payment completed successfully",
    };
  }

  if (random < 0.85) {
    await delay(2000, signal);

    return {
      status: "failed",
      transactionId: payload.transactionId,
      message: "Insufficient funds",
    };
  }

  // The website will abort this request after 6 seconds.
  await delay(8000, signal);

  return {
    status: "failed",
    transactionId: payload.transactionId,
    message: "Gateway response delayed",
  };
}
