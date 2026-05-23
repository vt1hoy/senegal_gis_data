// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Bind IPv4 loopback so browsers on Windows reach the dev server
  // (default "localhost" can listen on [::1] only while the browser uses 127.0.0.1).
  server: { host: '127.0.0.1', port: 4321 },
});
