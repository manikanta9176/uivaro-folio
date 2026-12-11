import {defineConfig} from 'vite';import react from '@vitejs/plugin-react';
export default defineConfig({plugins:[react()],base:process.env.UIVARO_ASSET_BASE||'/',build:{outDir:process.env.UIVARO_OUTPUT_DIR||'dist'},server:{fs:{allow:['../..']}}});
