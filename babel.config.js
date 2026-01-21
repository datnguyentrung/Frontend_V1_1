module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      [
        "module-resolver",
        {
          root: ["./"],
          alias: {
            "@": "./",
            "@app": "./app",
            "@components": "./components",
            "@services": "./services",
            "@assets": "./assets",
            "@constants": "./constants",
            "@hooks": "./hooks",
            "@types": "./types",
          },
        },
      ],
      // 👇 QUAN TRỌNG: Reanimated plugin PHẢI LUÔN NẰM CUỐI CÙNG trong danh sách plugins
      "react-native-reanimated/plugin",
    ],
  };
};
