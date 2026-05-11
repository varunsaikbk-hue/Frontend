// remix.config.ts
import type { AppConfig } from "@remix-run/dev";

export default {
  future: {
    v3_fetcherPersist: true,
    v3_relativeSplatPath: true,
    v3_throwAbortReason: true,
  },
  ignoredRouteFiles: ["**/*.css", "**/*.test.*", "**/*.spec.*"],
  tailwind: true,
  serverModuleFormat: "esm",
} satisfies AppConfig;