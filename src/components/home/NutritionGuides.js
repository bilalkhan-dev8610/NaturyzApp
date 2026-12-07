import React, { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const guides = [
  {
    id: "choose-whey",
    title: "How to choose a whey protein",
    image: require("../../../assets/images/naturyz-product-whey-protein.png"),
    points: [
      "Compare protein per serving. Check the serving size in grams as well, because two brands can use different scoop sizes.",
      "Read the ingredients and allergen information. Check the flavour and sweeteners before choosing a pack.",
      "Compare the cost per serving. For example, a ₹1,800 pack with 30 servings costs ₹60 per serving.",
    ],
  },
  {
    id: "read-label",
    title: "How to read a supplement label",
    image: require("../../../assets/images/naturyz-category-multivitamins.png"),
    points: [
      "Start with the serving size. If one serving is two tablets, the amounts listed per serving apply to both tablets together.",
      "Check whether the values are listed per serving or per 100 g. Use the same basis when comparing two products.",
      "Read the ingredient list, allergen information, storage instructions and expiry date before buying.",
    ],
  },
];

export default function NutritionGuides() {
  const [openId, setOpenId] = useState(null);

  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={styles.heading}>
        Nutrition Guides
      </Text>

      {guides.map((guide) => {
        const isOpen = openId === guide.id;

        return (
          <View key={guide.id} style={styles.card}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={guide.title}
              accessibilityState={{ expanded: isOpen }}
              onPress={() =>
                setOpenId((current) => (current === guide.id ? null : guide.id))
              }
              style={({ pressed }) => [styles.row, pressed && styles.pressed]}
            >
              <Image
                source={guide.image}
                style={styles.thumbnail}
                resizeMode="cover"
                accessible={false}
              />

              <Text style={styles.title}>{guide.title}</Text>

              <Ionicons
                name={isOpen ? "chevron-down" : "chevron-forward"}
                size={22}
                color="#56880B"
              />
            </Pressable>

            {isOpen && (
              <View style={styles.article}>
                {guide.points.map((point, index) => (
                  <View key={point} style={styles.pointRow}>
                    <Text style={styles.number}>{index + 1}.</Text>
                    <Text style={styles.point}>{point}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 24,
    paddingHorizontal: 14,
    gap: 10,
  },
  heading: {
    color: "#171717",
    fontSize: 21,
    fontWeight: "800",
    marginBottom: 2,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#ECEDE8",
    elevation: 2,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    padding: 6,
    paddingRight: 12,
    gap: 12,
  },
  pressed: {
    opacity: 0.75,
  },
  thumbnail: {
    width: "36%",
    aspectRatio: 2.2,
    borderRadius: 10,
    backgroundColor: "#F4F5ED",
  },
  title: {
    flex: 1,
    color: "#171717",
    fontSize: 16,
    lineHeight: 21,
    fontWeight: "700",
  },
  article: {
    marginHorizontal: 12,
    borderTopWidth: 1,
    borderTopColor: "#E8ECDD",
    paddingVertical: 12,
    gap: 9,
  },
  pointRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
  },
  number: {
    color: "#56880B",
    fontSize: 14,
    lineHeight: 21,
    fontWeight: "700",
  },
  point: {
    flex: 1,
    color: "#40443B",
    fontSize: 14,
    lineHeight: 21,
  },
});