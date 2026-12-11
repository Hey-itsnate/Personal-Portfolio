import { defineConfig } from 'astro/config';

const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const domain = owner && `${owner.toLowerCase()}.github.io`;

export default defineConfig({
  site: domain ? `https://${domain}` : undefined,
  base: repo && repo.toLowerCase() !== domain ? `/${repo}` : '/',
  trailingSlash: 'always',
});

