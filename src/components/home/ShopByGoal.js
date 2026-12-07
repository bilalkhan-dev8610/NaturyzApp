import React from "react";
import { View, Text, Image, Pressable, StyleSheet } from "react-native";

const goals = [
  {
    id: "muscle",
    title: "Build Muscle",
    image: require("../../../assets/images/naturyz-product-whey-protein.png"),
    backgroundColor: "#F1F6E5",
  },
  {
    id: "active",
    title: "Stay Active",
    image: require("../../../assets/images/naturyz-product-creatine-x7.png"),
    backgroundColor: "#EAF3F7",
  },
  {
    id: "wellness",
    title: "Daily Wellness",
    image: require("../../../assets/images/naturyz-category-multivitamins.png"),
    backgroundColor: "#FFF4E4",
  },
];

export default function ShopByGoal({ onGoalPress }) {
  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={styles.heading}>
        Shop by Goal
      </Text>

      <View style={styles.row}>
        {goals.map((goal) => (
          <Pressable
            key={goal.id}
            accessibilityRole="button"
            accessibilityLabel={`Shop by goal: ${goal.title}`}
            onPress={() => onGoalPress(goal.id)}
            style={({ pressed }) => [
              styles.card,
              pressed && styles.cardPressed,
            ]}
          >
            <View
              style={[
                styles.imageBox,
                { backgroundColor: goal.backgroundColor },
              ]}
            >
              <Image
                source={goal.image}
                resizeMode="contain"
                style={styles.image}
              />
            </View>

            <Text style={styles.label}>{goal.title}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 18,
    paddingHorizontal: 14,
  },
  heading: {
    color: "#171717",
    fontSize: 21,
    fontWeight: "800",
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    gap: 10,
  },
  card: {
    flex: 1,
    minWidth: 0,
  },
  cardPressed: {
    opacity: 0.75,
  },
  imageBox: {
    width: "100%",
    aspectRatio: 0.85,
    borderRadius: 16,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: "88%",
    height: "88%",
  },
  label: {
    marginTop: 7,
    color: "#171717",
    fontSize: 14,
    fontWeight: "700",
    textAlign: "center",
  },
});
