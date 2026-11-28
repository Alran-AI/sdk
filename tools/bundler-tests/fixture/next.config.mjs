export default {
  // Exercise webpack's handling of the published SDK output on the server too.
  // Otherwise Next.js can externalize server dependencies and skip bundling them.
  transpilePackages: [
    'ai',
    '@alran/openai',
    '@alran/provider',
    '@alran/provider-utils',
    '@alran/gateway',
  ],
};
