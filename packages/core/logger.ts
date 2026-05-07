export interface Logger {
  info: (message: string, context?: Record<string, unknown>) => void;
  warn: (message: string, context?: Record<string, unknown>) => void;
  error: (message: string, context?: Record<string, unknown>) => void;
}

export const createLogger = (service: string): Logger => {
  const log =
    (level: "INFO" | "WARN" | "ERROR") =>
    (message: string, context: Record<string, unknown> = {}) => {
      console.log(
        JSON.stringify({
          level,
          service,
          message,
          ...context,
          timestamp: new Date().toISOString(),
        }),
      );
    };

  return {
    info: log("INFO"),
    warn: log("WARN"),
    error: log("ERROR"),
  };
};
