import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
    server: {
        host: "0.0.0.0",
        port: process.env.VITE_PORT ? Number(process.env.VITE_PORT) : 3006
    },
    plugins: [
        react(),
    ],
    css: {
        preprocessorOptions: {
            scss: {
                api: "modern-compiler",
            },
        },
    },
    resolve: {
        alias: {
            "@": resolve(__dirname, "./src"),
        },
    },
});
