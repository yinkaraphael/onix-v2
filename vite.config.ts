import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

function resolveBasePath(): string {
  const explicit = process.env.VITE_BASE_PATH?.trim();
  if (explicit) {
    const withLeading = explicit.startsWith('/') || explicit.startsWith('./') ? explicit : `/${explicit}`;
    return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
  }

  const ghRepo = process.env.GITHUB_REPOSITORY?.trim();
  if (ghRepo && ghRepo.includes('/')) {
    const repoName = ghRepo.split('/')[1];
    if (repoName && !repoName.endsWith('.github.io')) {
      return `/${repoName}/`;
    }
    return '/';
  }

  return './';
}

function socialMetaPlugin(basePath: string) {
  return {
    name: 'social-meta-absolute-image',
    transformIndexHtml(html: string) {
      const origin = (process.env.VITE_SITE_ORIGIN || process.env.APP_URL || '').trim().replace(/\/+$/, '');
      const normalizedBase = basePath === './' ? '/' : basePath.startsWith('/') ? basePath : `/${basePath}`;
      const imagePath = `${normalizedBase}assets/aistudio/onix-building-cover.jpg`;
      const resolvedImageUrl = origin ? `${origin}${imagePath}` : imagePath;

      return html.replace(
        /(<meta[^>]+(?:property="og:image"|name="twitter:image")[^>]+content=")[^"]*(")/g,
        `$1${resolvedImageUrl}$2`
      );
    },
  };
}

export default defineConfig(() => {
  const basePath = resolveBasePath();
  return {
    base: basePath,
    plugins: [react(), tailwindcss(), socialMetaPlugin(basePath)],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      strictPort: true,
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
