const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');
const config = getDefaultConfig(__dirname);
config.watchFolders = [path.resolve(__dirname, '../../packages/shared'), path.resolve(__dirname, '../../apps/web')];
config.resolver.nodeModulesPaths = [path.resolve(__dirname, 'node_modules'), path.resolve(__dirname, '../../node_modules')];
const catalogPath = path.resolve(__dirname, '../../apps/web/src/data/catalog.json');
const youtubePath = path.resolve(__dirname, '../../apps/web/src/utils/youtube.ts');
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName.includes('apps/web/src/data/catalog.json')) {
    return { filePath: catalogPath, type: 'sourceFile' };
  }
  if (moduleName.includes('apps/web/src/utils/youtube')) {
    return { filePath: youtubePath, type: 'sourceFile' };
  }
  return context.resolveRequest(context, moduleName, platform);
};
module.exports = config;
