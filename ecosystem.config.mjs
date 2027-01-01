// Serves the production build on this machine only: http://localhost:7083
// Run `pnpm build` first, then `pm2 start ecosystem.config.mjs`.

// Keep this a named export. PM2 does not read `export default` from .mjs files.
export const apps = [
  {
    name: "hostcv",
    cwd: import.meta.dirname,
    script: "node_modules/next/dist/bin/next",
    args: "start --hostname 127.0.0.1 --port 7083",
    env: { NODE_ENV: "production" },
  },
];
