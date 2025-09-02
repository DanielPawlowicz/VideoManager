module.exports = function(api) {
  api.cache(true);
  return {
    presets: [
      'babel-preset-expo',
      ['@babel/preset-react', { runtime: 'automatic' }] // automatyczny JSX runtime
    ],
    plugins: [
      ['@babel/plugin-syntax-import-assertions', { deprecatedImportAssert: true }],
      '@babel/plugin-syntax-jsx'
    ]
  };
};