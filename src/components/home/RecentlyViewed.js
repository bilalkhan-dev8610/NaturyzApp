import React from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function RecentlyViewed({
  products = [],
  onProductPress,
  onClear,
  onBackToTop,
}) {
  const { width } = useWindowDimensions();
  const cardWidth = Math.min(Math.round(width * 0.41), 200);

  return (
    <View style={styles.section}>
      {products.length > 0 && (
        <>
          <View style={styles.header}>
            <Text accessibilityRole="header" style={styles.heading}>
              Recently Viewed
            </Text>

            <Pressable
              onPress={onClear}
              accessibilityRole="button"
              accessibilityLabel="Clear recently viewed products"
              style={styles.clearButton}
            >
              <Text style={styles.clearText}>Clear</Text>
            </Pressable>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.list}
          >
            {products.map((product) => (
              <Pressable
                key={product.id}
                accessibilityRole="button"
                accessibilityLabel={`View ${product.name}, ${product.flavour}`}
                onPress={() => onProductPress(product)}
                style={({ pressed }) => [
                  styles.card,
                  { width: cardWidth },
                  pressed && styles.pressed,
                ]}
              >
                <View style={styles.photoFrame}>
                  <Image
                    source={product.image}
                    resizeMode="contain"
                    style={styles.photo}
                    accessible={false}
                  />
                </View>

                <View style={styles.cardInfo}>
                  <Text style={styles.name}>{product.name}</Text>
                  <Text style={styles.flavour}>{product.flavour}</Text>
                  <Text style={styles.price}>
                    ₹{product.price.toLocaleString("en-IN")}
                  </Text>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </>
      )}

      <Pressable
        onPress={onBackToTop}
        accessibilityRole="button"
        accessibilityLabel="Scroll back to top"
        style={styles.backButton}
      >
        <Ionicons name="chevron-up" size={23} color="#65970B" />
        <Text style={styles.backText}>Back to top</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 20 },
  header: {
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  heading: { color: "#171717", fontSize: 21, fontWeight: "800" },
  clearButton: { minHeight: 44, justifyContent: "center", paddingHorizontal: 4 },
  clearText: { color: "#56880B", fontSize: 15, fontWeight: "700" },
  list: { paddingHorizontal: 14, paddingTop: 4, paddingBottom: 6, gap: 10 },
  card: {
    backgroundColor: "#FFFFFF",
    borderColor: "#ECEDE8",
    borderWidth: 1,
    borderRadius: 15,
    elevation: 2,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
  pressed: { opacity: 0.8 },
  photoFrame: {
    width: "100%",
    aspectRatio: 0.78,
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: "#F5F0E8",
  },
  photo: { width: "100%", height: "100%" },
  cardInfo: { padding: 11, gap: 3 },
  name: { color: "#171717", fontSize: 16, fontWeight: "800" },
  flavour: { color: "#666666", fontSize: 13 },
  price: { marginTop: 3, color: "#171717", fontSize: 16, fontWeight: "800" },
  backButton: {
    alignSelf: "center",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginTop: 8,
  },
  backText: { color: "#171717", fontSize: 13, fontWeight: "600" },
});