import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const questions = [
  {
    id: "tracking",
    question: "How do I track my order?",
    answer: "Open the Orders tab to see your orders and their current status.",
  },
  {
    id: "payment",
    question: "Which payment methods can I use?",
    answer: "Cash on Delivery is available in the demo checkout. Online payments are not enabled yet.",
  },
  {
    id: "returns",
    question: "How do returns work?",
    answer: "For help with a return, open Profile, then Help & Support. Include your order ID and the product name when you contact support.",
  },
];

export default function ShoppingHelp() {
  const [openId, setOpenId] = useState(null);

  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={styles.heading}>
        Shopping help
      </Text>

      {questions.map(({ id, question, answer }) => {
        const isOpen = openId === id;

        return (
          <View key={id} style={styles.card}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={question}
              accessibilityState={{ expanded: isOpen }}
              onPress={() =>
                setOpenId((current) => (current === id ? null : id))
              }
              style={({ pressed }) => [
                styles.questionRow,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.question}>{question}</Text>

              <Ionicons
                name={isOpen ? "remove" : "add"}
                size={22}
                color="#65970B"
              />
            </Pressable>

            {isOpen && <Text style={styles.answer}>{answer}</Text>}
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
    marginBottom: 2,
    color: "#171717",
    fontSize: 21,
    fontWeight: "800",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#ECEDE8",
    elevation: 2,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
  },
  questionRow: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 12,
    borderRadius: 14,
  },
  pressed: {
    backgroundColor: "#F5F8EE",
  },
  question: {
    flex: 1,
    color: "#171717",
    fontSize: 15,
    lineHeight: 21,
    fontWeight: "700",
  },
  answer: {
    paddingHorizontal: 14,
    paddingBottom: 14,
    color: "#50564A",
    fontSize: 14,
    lineHeight: 21,
  },
});