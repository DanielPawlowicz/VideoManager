import { Slot } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect } from "react";
import { setupTrackPlayer } from "../services/TrackPlayerService";

export default function RootLayout() {

  useEffect(() => {
    setupTrackPlayer();
  }, []);

  return (
    <>
      {/* <StatusBar style="auto" /> */}
      <Slot /> {/* tylko Slot bez fragmentu ze stylem */}
    </>
  );
}
