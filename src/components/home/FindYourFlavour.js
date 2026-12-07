import React, { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { sportsNutritionProducts } from "../../data/sportsNutritionProducts";

const flavours = [
  {
    name: "Chocolate",
    image: require("../../../assets/images/flavours/chocolate.jpg"),
  },
  {
    name: "Vanilla",
    image: require("../../../assets/images/flavours/vanilla.jpg"),
  },
  {
    name: "Mango",
    image: require("../../../assets/images/flavours/mango.jpg"),
  },
];

export default function FindYourFlavour() {
  const [selected, setSelected] = useState(null);

  const matches = selected
    ? sportsNutritionProducts.filter((product) =>
        (product.flavour || "").toLowerCase().includes(selected.toLowerCase()),
      )
    : [];

  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={styles.heading}>
        Find your flavour
      </Text>

      <View style={styles.row}>
        {flavours.map(({ name, image }) => (
          <Pressable
            key={name}
            accessibilityRole="button"
            accessibilityLabel={`Show ${name} products`}
            accessibilityState={{ expanded: selected === name }}
            onPress={() =>
              setSelected((current) => (current === name ? null : name))
            }
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
          >
            <View style={styles.photoFrame}>
              <Image
                source={image}
                style={styles.photo}
                resizeMode="cover"
                accessible={false}
              />
            </View>

            <Text
              style={[styles.label, selected === name && styles.activeLabel]}
            >
              {name}
            </Text>
          </Pressable>
        ))}
      </View>

      {selected && (
        <View style={styles.results} accessibilityLiveRegion="polite">
          <Text style={styles.resultsTitle}>{selected} products</Text>

          {matches.length === 0 ? (
            <Text style={styles.meta}>No products in this flavour yet.</Text>
          ) : (
            matches.map((product) => (
              <View key={product.id} style={styles.productRow}>
                <View style={styles.productInfo}>
                  <Text style={styles.productName}>{product.name}</Text>
                  <Text style={styles.meta}>
                    {product.flavour} · {product.size}
                  </Text>
                </View>

                <Text style={styles.price}>
                  ₹{product.price.toLocaleString("en-IN")}
                </Text>
              </View>
            ))
          )}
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
    marginBottom: 14,
  },
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
  },

  card: {
    flex: 1,
    minWidth: 0,
  },

  photoFrame: {
    width: "100%",
    aspectRatio: 3 / 4,
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: "#F5F2E9",
  },

  photo: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
  },
  label: {
    marginTop: 6,
    textAlign: "center",
    color: "#171717",
    fontSize: 15,
    fontWeight: "700",
  },
  activeLabel: {
    color: "#56880B",
  },
  results: {
    marginTop: 12,
    padding: 14,
    gap: 10,
    backgroundColor: "#F6F9EF",
    borderRadius: 14,
  },
  resultsTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#36530D",
  },
  productRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  productInfo: { flex: 1 },
  productName: { color: "#171717", fontWeight: "700", fontSize: 15 },
  meta: { color: "#596052", fontSize: 13, marginTop: 2 },
  price: { color: "#36530D", fontSize: 15, fontWeight: "700" },
});
