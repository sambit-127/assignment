import { Ionicons } from "@expo/vector-icons";
import { useVideoPlayer, VideoPlayer, VideoView } from "expo-video";
import React, { useState } from "react";
import { Dimensions, TouchableOpacity, View } from "react-native";

export default function VideoScreen() {
  const { width } = Dimensions.get("window");
  const [isMuted, setIsMuted] = useState(false);
  const player = useVideoPlayer(
    "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
    (player: VideoPlayer) => {
      player.loop = false;
      player.muted = false;
    }
  );

  const toggleMute = () => {
    player.muted = !player.muted;
    setIsMuted(!isMuted);
  };

  return (
    <View style={{ flex: 1, position: "relative" }}>
      <VideoView
        style={{ flex: 1, width: "100%" }}
        player={player}
        contentFit="contain"
      />
      
      {/* Mute/Unmute Toggle Button */}
      <View
        style={{
          position: "absolute",
          bottom: 6,
          left: width * 0.45,
        }}
      >
        <TouchableOpacity
          onPress={toggleMute}
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.2)",
            padding: 12,
            borderRadius: 30,
          }}
        >
          <Ionicons
            name={isMuted ? "volume-mute" : "volume-high"}
            size={20}
            color="white"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}