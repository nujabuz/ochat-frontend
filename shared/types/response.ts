export type Response<T = null> = {
  success: boolean;
  data?: T | null;
  error?: Error | null;
};

export type Error = {
  message: string;
  code: number;
};
