const esbuild = require('esbuild');
const { sassPlugin } = require('esbuild-sass-plugin');

const options = {
  entryPoints: ['app/javascript/application.js'],
  bundle: true,
  outdir: 'app/assets/builds',
  sourcemap: true,
  format: 'esm',
  publicPath: '/assets',
  plugins: [sassPlugin()],
};

if (process.argv.includes('--watch')) {
  esbuild.context(options).then((ctx) => {
    ctx.watch();
  }).catch(() => process.exit(1));
} else {
  esbuild.build(options).catch(() => process.exit(1));
}
