/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PRIVATE_ASSETS_ENABLED?: boolean;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
