import React, { useState } from "react";
import { View, Text, Image, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { sportsNutritionProducts } from "../../data/sportsNutritionProducts";

const whey = sportsNutritionProducts.find((item) => item.id === "whey-protein");
const creatine = sportsNutritionProducts.find((item) => item.id === "creatine-x7");

const formatPrice = (amount) => `₹${amount.toLocaleString("en-IN")}`;

export default function FrequentlyBoughtTogether() {
  const [expanded, setExpanded] = useState(false);

  if (!whey || !creatine) return null;

  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={styles.heading}>
        Frequently Bought Together
      </Text>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={expanded ? "Hide whey and creatine combo" : "View whey and creatine combo"}
        accessibilityState={{ expanded }}
        onPress={() => setExpanded((previous) => !previous)}
        style={({ pressed }) => [styles.banner, pressed && styles.pressed]}
      >
        <View style={styles.copy}>
          <Text style={styles.comboTitle}>{"Whey +\nCreatine"}</Text>

          <View style={styles.button}>
            <Text style={styles.buttonText}>
              {expanded ? "Hide combo" : "View combo"}
            </Text>
            <Ionicons
              name={expanded ? "chevron-up" : "arrow-forward"}
              size={16}
              color="#FFFFFF"
            />
          </View>
        </View>

        <View style={styles.art} accessible={false}>
          <Image source={whey.image} resizeMode="contain" style={styles.whey} />
          <Image source={creatine.image} resizeMode="contain" style={styles.creatine} />
        </View>
      </Pressable>

      {expanded && (
        <View style={styles.details}>
          {[whey, creatine].map((product) => (
            <View key={product.id} style={styles.row}>
              <View style={styles.productInfo}>
                <Text style={styles.productName}>{product.name}</Text>
                <Text style={styles.meta}>
                  {product.size} · {product.flavour}
                </Text>
              </View>
              <Text style={styles.price}>{formatPrice(product.price)}</Text>
            </View>
          ))}

          <View style={[styles.row, styles.totalRow]}>
            <Text style={styles.productName}>Total for both</Text>
            <Text style={styles.total}>{formatPrice(whey.price + creatine.price)}</Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 24,
    paddingHorizontal: 14,
  },
  heading: {
    color: "#171717",
    fontSize: 21,
    fontWeight: "800",
    marginBottom: 12,
  },
  banner: {
    minHeight: 160,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EDF5D5",
    borderRadius: 18,
    overflow: "hidden",
    padding: 14,
  },
  pressed: {
    opacity: 0.9,
  },
  copy: {
    flex: 1,
    alignItems: "flex-start",
    paddingVertical: 6,
  },
  comboTitle: {
    color: "#20390B",
    fontSize: 26,
    fontWeight: "800",
  },
  button: {
    marginTop: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#56800B",
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
  art: {
    width: "52%",
    height: 132,
  },
  whey: {
    position: "absolute",
    left: 0,
    bottom: 0,
    width: "61%",
    height: "100%",
  },
  creatine: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: "49%",
    height: "78%",
  },
  details: {
    marginTop: 8,
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#DEE7CC",
    backgroundColor: "#FAFCF5",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    paddingVertical: 9,
  },
  productInfo: { flex: 1 },
  productName: { fontSize: 15, fontWeight: "700", color: "#202020" },
  meta: { marginTop: 2, fontSize: 12, color: "#62685B" },
  price: { fontSize: 14, fontWeight: "600", color: "#202020" },
  totalRow: { borderTopWidth: 1, borderTopColor: "#DEE7CC" },
  total: { fontSize: 16, fontWeight: "800", color: "#486D0B" },
});