const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Disable package exports to fallback to main fields (often CJS) 
// and avoid issues with ESM-only paths or import.meta in dependencies like Zustand
config.resolver.unstable_enablePackageExports = true;

module.exports = config;
