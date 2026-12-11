import dotenv from 'dotenv';
import { createContactMiddleware } from '../server/contactApi.js';

function loadEnv() {
  dotenv.config({ override: true });
}

function attachContactApi(server) {
  loadEnv();
  const wrapper = async (req, res, next) => {
    loadEnv();
    return createContactMiddleware()(req, res, next);
  };
  server.middlewares.use(wrapper);
}

/**
 * Vite plugin: server-side contact API (POST /api/contact) for dev & preview.
 */
export function vitePluginContactSsr() {
  return {
    name: 'vite-plugin-contact-ssr',
    configureServer(server) {
      attachContactApi(server);
    },
    configurePreviewServer(server) {
      attachContactApi(server);
    },
  };
}