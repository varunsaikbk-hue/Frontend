/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_URL_SQL_MIGRATION?: string;
  readonly URL_SQL_MIGRATION?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
