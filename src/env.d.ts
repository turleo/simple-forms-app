/// <reference types="@rsbuild/core/types" />

interface ImportMetaEnv {
  readonly PUBLIC_FIGMA_CLIENT_ID: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

// Server-side environment variables
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      readonly LOG_FILE: string
      readonly FORMS_LOCATION: string
      readonly NODE_ENV: 'development' | 'production' | 'test'
    }
  }
}

export {}