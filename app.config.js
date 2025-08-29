import 'dotenv/config';

export default {
  expo: {
    name: "VideoManager",
    slug: "VideoManager",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "light",
    newArchEnabled: true,
    splash: {
      image: "./assets/splash-icon.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff"
    },
    ios: {
      supportsTablet: true
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#ffffff"
      },
      edgeToEdgeEnabled: true
    },
    web: {
      favicon: "./assets/favicon.png"
    },
    plugins: [
      ["expo-router", { "origin": "expo" }]
    ],
    extra: {
      youtubeApiKey: process.env.YOUTUBE_API_KEY,
    }
  }
};
