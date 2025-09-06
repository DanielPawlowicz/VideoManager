import React, { useState } from "react";
import { StyleSheet, Text, View, FlatList, TouchableOpacity, TextInput, Image } from "react-native";

const API_BASE = "https://api.piped.private.coffee";

const Search = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  // 🔍 Wyszukiwanie filmów
  const handleSearch = async () => {
    if (!query.trim()) return;
    try {
      const res = await fetch(
        `${API_BASE}/search?q=${encodeURIComponent(query)}&filter=videos`,
        { headers: { Accept: "application/json" } }
      );
      const data = await res.json();
      setResults(data.items || []);
    } catch (err) {
      console.error("Search error:", err);
    }
  };

  // ▶️ Odtwarzanie audio
  const playAudio = async (videoId) => {
    try {
      // dynamiczny import TrackPlayer
      const TrackPlayer = (await import("react-native-track-player")).default;

      const res = await fetch(`${API_BASE}/streams/${videoId}`);
      const data = await res.json();

      let audioUrl = data.audioStreams?.[0]?.url;

      // fallback: jeśli audio nie ma, użyj videoStream jako audio
      if (!audioUrl && data.videoStreams?.[0]?.url) {
        console.warn("Brak audio streamu – używam videoStream jako audio");
        audioUrl = data.videoStreams[0].url;
      }

      if (!audioUrl) {
        console.warn("Brak dostępnego streamu");
        return;
      }

      await TrackPlayer.reset();
      await TrackPlayer.add({
        id: videoId,
        url: audioUrl,
        title: data.title || "YouTube audio",
        artist: data.uploaderName || "YouTube",
      });

      await TrackPlayer.play();
    } catch (err) {
      console.error("Audio play error:", err);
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
            onPress={() => playAudio(item.url.split("v=")[1])}
          >
            <Image source={{ uri: item.thumbnail }} style={styles.thumbnail} />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.title} numberOfLines={2}>
                {item.title}
              </Text>
              <Text style={styles.channel}>{item.uploaderName}</Text>
              <Text style={styles.duration}>{item.duration}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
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
