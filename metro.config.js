const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const { bundleModeMetroConfig } = require('react-native-worklets/bundleMode');

const config = {
  // your metro config here
};

module.exports = mergeConfig(getDefaultConfig(__dirname), bundleModeMetroConfig, config);
