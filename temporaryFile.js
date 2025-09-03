const API_BASE = "https://pipedapi.kavin.rocks";

const handleSearch = async () => {
  try {
    const res = await fetch(`${API_BASE}/search?q=${encodeURIComponent(query)}&type=video`);
    const data = await res.json();
    setResults(data);
  } catch (err) {
    console.error("Piped search error:", err);
  }
};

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