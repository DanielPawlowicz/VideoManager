import { StyleSheet, Text, View, FlatList, Image, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import { Colors as theme } from "../../constants/Colors";
import ViewSafe from "../../components/ViewSafe";
import { globalStyles } from "../../constants/globalStyles";
import SearchBar from "../../components/SearchBar";
import Constants from "expo-constants";

const Search = () => {
  const [searchValue, setSearchValue] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const apiKey = Constants.expoConfig.extra.youtubeApiKey;

  // 👉 funkcja do formatowania ISO8601 (np. PT1H2M10S → 1:02:10)
  const formatDuration = (isoDuration) => {
    const match = isoDuration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    const hours = parseInt(match[1] || 0, 10);
    const minutes = parseInt(match[2] || 0, 10);
    const seconds = parseInt(match[3] || 0, 10);

    const parts = [];
    if (hours > 0) parts.push(hours);
    parts.push(minutes.toString().padStart(2, "0"));
    parts.push(seconds.toString().padStart(2, "0"));

    return parts.join(":");
  };

  const handleSearchPress = async () => {
    if (!searchValue) return;

    try {
      setLoading(true);

      // 1️⃣ Wyszukiwanie videoId
      const searchResponse = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(
          searchValue
        )}&type=video&maxResults=10&key=${apiKey}`
      );
      const searchData = await searchResponse.json();

      if (!searchData.items) {
        setResults([]);
        return;
      }

      const videoIds = searchData.items.map((item) => item.id.videoId).join(",");

      // 2️⃣ Pobieranie contentDetails (długość)
      const videosResponse = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?part=contentDetails,snippet&id=${videoIds}&key=${apiKey}`
      );
      const videosData = await videosResponse.json();

      const mergedResults = videosData.items.map((item) => ({
        id: item.id,
        title: item.snippet.title,
        channel: item.snippet.channelTitle,
        thumbnail: item.snippet.thumbnails.medium.url,
        duration: formatDuration(item.contentDetails.duration),
      }));

      setResults(mergedResults);
    } catch (error) {
      console.error("YouTube API error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ViewSafe style={[globalStyles.container]}>
      <Text style={{ color: theme.text, fontSize: 18, marginBottom: 10 }}>Search</Text>
      <SearchBar
        placeholder="Search here..."
        onPress={handleSearchPress}
        value={searchValue}
        onChangeText={setSearchValue}
      />

      {loading && <Text style={{ color: theme.text, marginTop: 20 }}>Loading...</Text>}

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item}>
            <View style={styles.thumbnailWrapper}>
              <Image source={{ uri: item.thumbnail }} style={styles.thumbnail} />
              <View style={styles.durationOverlay}>
                <Text style={styles.durationText}>{item.duration}</Text>
              </View>
            </View>
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={{ color: "#fff", fontWeight: "bold" }} numberOfLines={2}>
                {item.title}
              </Text>
              <Text style={{ color: "#aaa" }} numberOfLines={1}>
                {item.channel}
              </Text>
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={{ marginTop: 20 }}
      />
    </ViewSafe>
  );
};

export default Search;

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  thumbnailWrapper: {
    position: "relative",
  },
  thumbnail: {
    width: 120,
    height: 70,
    borderRadius: 8,
  },
  durationOverlay: {
    position: "absolute",
    bottom: 4,
    right: 4,
    backgroundColor: "rgba(0,0,0,0.8)",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  durationText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
});

