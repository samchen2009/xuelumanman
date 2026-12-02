/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_DOWNLOAD_PREVIEW?: string;
  readonly VITE_DOWNLOAD_MACOS_ARM64_URL?: string;
  readonly VITE_DOWNLOAD_MACOS_ARM64_VERSION?: string;
  readonly VITE_DOWNLOAD_MACOS_X64_URL?: string;
  readonly VITE_DOWNLOAD_MACOS_X64_VERSION?: string;
  readonly VITE_DOWNLOAD_WINDOWS_X64_URL?: string;
  readonly VITE_DOWNLOAD_WINDOWS_X64_VERSION?: string;
}
