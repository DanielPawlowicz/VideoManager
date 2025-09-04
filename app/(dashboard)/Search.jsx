import { StyleSheet, Text, View, FlatList, TouchableOpacity, TextInput, Image } from "react-native";
import React, { useState } from "react";
import { Audio } from "expo-av";

const API_BASE = "https://nyc1.pi.ggtyler.dev";

const Search = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [sound, setSound] = useState(null);

  // 🔍 wyszukiwanie przez Piped
const handleSearch = async () => {
  if (!query.trim()) return;

  try {
    const res = await fetch(`${API_BASE}/results?search_query=${encodeURIComponent(query)}`);
    const text = await res.text();  // pobierz jako tekst
    console.log("Piped raw response:", text.slice(0, 200)); // pierwsze 200 znaków

    const data = JSON.parse(text);
    setResults(data.items || []);
  } catch (err) {
    console.error("Piped search error:", err);
  }
};

  // ▶️ odtwarzanie audio
  const playVideo = async (videoId) => {
    try {
      const res = await fetch(`${API_BASE}/streams/${videoId}`);
      const data = await res.json();

      const audioUrl = data.audioStreams?.[0]?.url;
      if (!audioUrl) {
        console.warn("Brak audio streamu");
        return;
      }

      if (sound) {
        await sound.unloadAsync();
      }

      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: audioUrl },
        { shouldPlay: true }
      );
      setSound(newSound);
    } catch (err) {
      console.error("Piped play error:", err);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Szukaj na YouTube (Piped)"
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
          <TouchableOpacity style={styles.item} onPress={() => playVideo(item.url.split("v=")[1])}>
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
  input: {
    backgroundColor: "#222",
    color: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  button: {
    backgroundColor: "#ab8bff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#333",
  },
  thumbnail: {
    width: 120,
    height: 70,
    borderRadius: 8,
  },
  title: { color: "#fff", fontWeight: "bold" },
  channel: { color: "#aaa", fontSize: 12 },
  duration: { color: "#888", fontSize: 12 },
});
