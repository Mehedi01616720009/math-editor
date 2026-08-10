import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import dts from "vite-plugin-dts";

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
        dts({
            insertTypesEntry: true,
            include: ["src/**/*.ts", "src/**/*.tsx"],
            exclude: ["src/App.tsx", "src/main.tsx"],
            tsconfigPath: "./tsconfig.app.json",
        }),
    ],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
    build: {
        lib: {
            entry: path.resolve(__dirname, "src/index.ts"),
            name: "MathEditor",
            formats: ["es", "umd"],
            fileName: (format) => `math-editor.${format}.js`,
        },
        rollupOptions: {
            // Externalize React + all CJS-only shim packages that call
            // require("react") at runtime — consumers on React 18+ already
            // have everything natively (useSyncExternalStore is built-in).
            external: [
                "react",
                "react-dom",
                "react/jsx-runtime",
                "react/jsx-dev-runtime",
                // Catch every sub-path of use-sync-external-store
                /^use-sync-external-store(\/.*)?$/,
            ],
            output: {
                // Map every use-sync-external-store variant to React's global
                // so the UMD bundle doesn't emit MISSING_GLOBAL_NAME warnings.
                globals: (id: string) => {
                    if (id === "react") return "React";
                    if (id === "react-dom") return "ReactDOM";
                    if (id === "react/jsx-runtime") return "jsxRuntime";
                    if (id === "react/jsx-dev-runtime") return "jsxDevRuntime";
                    if (id.startsWith("use-sync-external-store")) return "React";
                    return id;
                },
            },
        },
    },
});
