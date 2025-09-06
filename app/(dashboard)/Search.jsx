import { StyleSheet, Text, View, FlatList, TouchableOpacity, TextInput, Image, Modal, Button } from "react-native";
import React, { useState, useEffect } from "react";
import { Video } from "expo-av";
import TrackPlayer from "react-native-track-player";

const API_BASE = "https://pipedapi.ducks.party";

const Search = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [videoUri, setVideoUri] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  // 🔹 Rejestracja serwisu TrackPlayer
useEffect(() => {
  const setupPlayer = async () => {
    await TrackPlayer.setupPlayer();
    await TrackPlayer.updateOptions({
      stopWithApp: false,
      capabilities: [
        TrackPlayer.CAPABILITY_PLAY,
        TrackPlayer.CAPABILITY_PAUSE,
        TrackPlayer.CAPABILITY_SKIP_TO_NEXT,
        TrackPlayer.CAPABILITY_SKIP_TO_PREVIOUS,
      ],
      compactCapabilities: [TrackPlayer.CAPABILITY_PLAY, TrackPlayer.CAPABILITY_PAUSE],
    });
  };
  setupPlayer();
}, []);

  // 🔍 Wyszukiwanie filmów
  const handleSearch = async () => {
    if (!query.trim()) return;
    try {
      const res = await fetch(
        `${API_BASE}/search?q=${encodeURIComponent(query)}&filter=videos`,
        { headers: { Accept: "application/json" } }
      );
      const data = await res.json();
      console.log("✅ JSON response:", data);
      setResults(data.items || []);
    } catch (err) {
      console.error("Search error:", err);
    }
  };

  // ▶️ Odtwarzanie audio w tle przez TrackPlayer
  const playAudio = async (audioUrl) => {
    try {
      await TrackPlayer.reset();
      await TrackPlayer.add({
        id: 'trackId',
        url: audioUrl,
        title: 'Video Audio',
        artist: 'YouTube',
      });
      await TrackPlayer.play();
    } catch (err) {
      console.error("TrackPlayer error:", err);
    }
  };

  // ▶️ Odtwarzanie wideo w modalu (bez dźwięku)
  const playVideoInApp = async (videoId) => {
    try {
      const res = await fetch(`${API_BASE}/streams/${videoId}`);
      const data = await res.json();

      const videoUrl = data.videoStreams?.[0]?.url;
      const audioUrl = data.audioStreams?.[0]?.url;

      if (!videoUrl) {
        console.warn("Brak video streamu");
        return;
      }

      // Odtwarzanie audio w tle
      if (audioUrl) {
        playAudio(audioUrl);
      }

      // Odtwarzanie wideo w modalu (bez audio)
      setVideoUri(videoUrl);
      setModalVisible(true);
    } catch (err) {
      console.error("Video play error:", err);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Szukaj na YouTube"
        placeholderTextColor="#888"
        style={styles.input}
      />
      <TouchableOpacity onPress={handleSearch} style={styles.button}>
        <Text style={styles.buttonText}>Szukaj</Text>
      </TouchableOpacity>

      <FlatList
        data={results}
        keyExtractor={(item) => item.url}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => playVideoInApp(item.url.split("v=")[1])}
          >
            <Image source={{ uri: item.thumbnail }} style={styles.thumbnail} />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
              <Text style={styles.channel}>{item.uploaderName}</Text>
              <Text style={styles.duration}>{item.duration}</Text>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* Modal z wideo */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={{ flex: 1, backgroundColor: "#000" }}>
          <Video
            source={{ uri: videoUri }}
            style={{ flex: 1 }}
            useNativeControls
            resizeMode="contain"
            shouldPlay
            isMuted={true} // wideo bez dźwięku
          />
          <Button title="Zamknij" onPress={() => setModalVisible(false)} />
        </View>
      </Modal>
    </View>
  );
};

export default Search;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111", padding: 16 },
  input: { backgroundColor: "#222", color: "#fff", padding: 12, borderRadius: 8, marginBottom: 8 },
  button: { backgroundColor: "#ab8bff", padding: 12, borderRadius: 8, marginBottom: 16 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  item: { flexDirection: "row", alignItems: "center", paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: "#333" },
  thumbnail: { width: 120, height: 70, borderRadius: 8 },
  title: { color: "#fff", fontWeight: "bold" },
  channel: { color: "#aaa", fontSize: 12 },
  duration: { color: "#888", fontSize: 12 },
});
