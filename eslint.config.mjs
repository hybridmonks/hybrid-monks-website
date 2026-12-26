import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const config = [
  ...nextVitals,
  ...nextTs,
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts", "src/cms/migrations/**", "src/cms/payload-types.ts", "src/app/(payload)/admin/importMap.js"] },
];
export default config;
