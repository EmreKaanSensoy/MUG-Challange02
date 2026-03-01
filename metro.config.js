const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');
const os = require('os');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Override cache location to avoid potential issues with special characters in the project path
config.cacheStores = [
    new (require('metro-cache')).FileStore({
        root: path.join(os.tmpdir(), 'metro-cache-' + Buffer.from(__dirname).toString('hex').slice(0, 8)),
    }),
];

config.resolver = {
    ...config.resolver,
    extraNodeModules: {
        'lodash': path.resolve(__dirname, 'node_modules/lodash'),
    },
};

module.exports = config;

