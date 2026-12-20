/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL of the simple-kanban-server API, e.g. https://api.example.com/api. Baked in at build time. */
  readonly VITE_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
