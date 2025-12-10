import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const noop = () => {};

let externalHandlers = {
  showSuccess: noop,
  showError: noop,
  showValidationErrors: noop
};

export const snackbarBus = {
  showSuccess: (message) => externalHandlers.showSuccess?.(message),
  showError: (message) => externalHandlers.showError?.(message),
  showValidationErrors: (errors) => externalHandlers.showValidationErrors?.(errors)
};

export const SnackbarContext = createContext(null);

export const SnackbarProvider = ({ children }) => {
  const [snackbar, setSnackbar] = useState(null);

  const showSnackbar = useCallback((type, message, validationErrors = null) => {
    setSnackbar({
      type,
      message,
      validationErrors,
      visible: true,
      timestamp: Date.now()
    });
  }, []);

  const showSuccess = useCallback(
    (message) => showSnackbar("success", message),
    [showSnackbar]
  );

  const showError = useCallback(
    (message) => showSnackbar("error", message),
    [showSnackbar]
  );

  const showValidationErrors = useCallback(
    (errors) => {
      const list =
        (errors && Object.values(errors || {}).flat()) ||
        (Array.isArray(errors) ? errors : []);
      const fallback = "Validation failed. Please review your input.";
      showSnackbar("error", list[0] || fallback, list);
    },
    [showSnackbar]
  );

  const hide = useCallback(() => {
    setSnackbar((prev) => (prev ? { ...prev, visible: false } : null));
  }, []);

  useEffect(() => {
    externalHandlers = { showSuccess, showError, showValidationErrors };
    return () => {
      externalHandlers = { showSuccess: noop, showError: noop, showValidationErrors: noop };
    };
  }, [showSuccess, showError, showValidationErrors]);

  useEffect(() => {
    if (!snackbar?.visible) return;
    const timer = setTimeout(() => {
      setSnackbar((prev) => (prev ? { ...prev, visible: false } : null));
    }, 4000);
    return () => clearTimeout(timer);
  }, [snackbar?.timestamp]);

  const value = useMemo(
    () => ({
      snackbar,
      showSuccess,
      showError,
      showValidationErrors,
      hide
    }),
    [snackbar, showSuccess, showError, showValidationErrors, hide]
  );

  return <SnackbarContext.Provider value={value}>{children}</SnackbarContext.Provider>;
};

export const useSnackbar = () => {
  const context = useContext(SnackbarContext);
  if (!context) {
    throw new Error("useSnackbar must be used within a SnackbarProvider");
  }
  return context;
};

