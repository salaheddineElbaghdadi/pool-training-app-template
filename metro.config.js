const { getDefaultConfig } = require('expo/metro-config');

module.exports = (() => {
  const config = getDefaultConfig(__dirname);

  // Use polling instead of file watching to reduce file descriptor usage
  config.watchFolders = [];
  config.resetCache = true;

  return config;
})();
