import { Config } from "@stencil/core";
import { vueOutputTarget } from "@stencil/vue-output-target";
import path from "path";

export const config: Config = {
  namespace: "stencil-components",
  globalStyle: "src/theme/theme.css",
  outputTargets: [
    {
      type: "dist",
      esmLoaderPath: "../loader",
      copy: [
        {
          src: "index.html",
          dest: "dist/",
        },
      ],
    },
    {
      type: "dist-custom-elements",
      customElementsExportBehavior: "auto-define-custom-elements",
      externalRuntime: false,
    },
    {
      type: "www",
      serviceWorker: null,
      copy: [
        {
          src: "index.html",
          dest: "index.html",
        },
      ],
    },
    vueOutputTarget({
      componentCorePackage: "stencil-components",
      proxiesFile: path.resolve(__dirname, "vue-library/lib/components.ts"),
      includeDefineCustomElements: true,
    }),
  ],
  testing: {
    browserHeadless: "new",
    coverage: true,
  },
};
