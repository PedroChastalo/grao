module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // Decorators do WatermelonDB (@field, @relation, etc.)
      ['@babel/plugin-proposal-decorators', { version: 'legacy' }],
      // Plugin de worklets do Reanimated 4 — precisa ser sempre o ultimo
      'react-native-worklets/plugin',
    ],
  };
};
