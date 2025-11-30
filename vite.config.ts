import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // Set the third parameter to '' to load all env regardless of the `VITE_` prefix.
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react()],
    define: {
      // CRITICAL FIX: Check process.env.API_KEY (for Netlify) in addition to env.API_KEY (for local .env)
      // Added fallback key provided by user to ensure it works immediately
      'process.env.API_KEY': JSON.stringify(env.API_KEY || process.env.API_KEY || 'AIzaSyDrHQsod5a4JEpc9-Ri_Sh8daqXj-EJA_A'),
      // Mocks process.env to prevent 'process is not defined' crashes in browser
      'process.env': {}
    }
  }
})