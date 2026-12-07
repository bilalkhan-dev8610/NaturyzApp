import React from "react";
import { ImageBackground, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const banner = require("../../../assets/images/naturyz-gym-essentials.png");

export default function GymEssentials({ onShopPress }) {
  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={styles.heading}>
        Gym essentials
      </Text>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Shop gym accessories"
        onPress={onShopPress}
        style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      >
        <ImageBackground
          source={banner}
          resizeMode="cover"
          style={styles.banner}
        >
          <View style={styles.content}>
            <Text style={styles.title}>{"Pack your\ngym bag"}</Text>

            <View style={styles.button}>
              <Text style={styles.buttonText}>Shop accessories</Text>
              <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
            </View>
          </View>
        </ImageBackground>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 24,
    paddingHorizontal: 14,
  },
  heading: {
    marginBottom: 12,
    color: "#171717",
    fontSize: 21,
    fontWeight: "800",
  },
  card: {
    width: "100%",
    borderRadius: 18,
    overflow: "hidden",
    backgroundColor: "#263611",
  },
  pressed: {
    opacity: 0.92,
  },
  banner: {
    width: "100%",
    aspectRatio: 2,
    minHeight: 150,
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  content: {
    width: "57%",
    alignItems: "flex-start",
    gap: 12,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 25,
    lineHeight: 28,
    fontWeight: "800",
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: "#56800B",
  },
  buttonText: {
    flexShrink: 1,
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
});