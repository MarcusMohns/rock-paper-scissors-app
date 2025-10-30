import { useState, useCallback } from "react";
import type { ErrorType } from "../types";

export const useError = (timeout = 2000) => {
  const [error, setError] = useState<ErrorType>({
    status: false,
    message: "",
  });

  const handleSetError = useCallback(
    (error: ErrorType) => {
      setError(error);
      if (error.status) {
        const timer = setTimeout(() => {
          setError({ status: false, message: "" });
        }, timeout);
        return () => clearTimeout(timer);
      }
    },
    [timeout]
  );

  return { error, handleSetError };
};
