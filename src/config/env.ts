export type AppEnv = {
  NEXT_PUBLIC_API_BASE_URL?: string;
  NODE_ENV?: string;
};

function readEnv(): AppEnv {
  return {
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
    NODE_ENV: process.env.NODE_ENV,
  };
}

export const env = readEnv();

export const isProd = env.NODE_ENV === "production";
