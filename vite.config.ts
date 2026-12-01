import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({plugins:[react()],base:process.env.GITHUB_ACTIONS ? "/sports-barn-experience/" : "/",build:{outDir:"dist",sourcemap:false}});