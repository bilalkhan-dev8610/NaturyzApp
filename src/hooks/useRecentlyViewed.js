import { useEffect, useRef, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { sportsNutritionProducts } from "../data/sportsNutritionProducts";

const STORAGE_KEY = "@naturyz_recently_viewed_v1";
const LIMIT = 10;

const catalog = new Map(
  sportsNutritionProducts.map((product) => [product.id, product])
);

// Home Best Sellers aur Sports Nutrition mein kuch IDs alag hain.
const homeProductIds = {
  whey: "whey-protein",
  mass: "mass-gainer",
  creatine: "creatine-x7",
};

export function getCatalogProduct(product) {
  const id = product?.id;
  return catalog.get(id) || catalog.get(homeProductIds[id]);
}

export default function useRecentlyViewed() {
  const [ids, setIds] = useState([]);
  const latestIds = useRef([]);
  const queue = useRef(Promise.resolve());

  useEffect(() => {
    let active = true;

    queue.current = queue.current.then(async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        const saved = raw ? JSON.parse(raw) : [];

        if (active && Array.isArray(saved)) {
          const valid = [...new Set(saved)]
            .filter((id) => catalog.has(id))
            .slice(0, LIMIT);

          latestIds.current = valid;
          setIds(valid);
        }
      } catch (error) {
        console.warn("Could not load recently viewed products:", error);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  function updateHistory(getNextIds) {
    // Load, view aur clear ko isi order mein process karo.
    queue.current = queue.current.then(async () => {
      const next = getNextIds(latestIds.current);
      latestIds.current = next;
      setIds(next);

      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch (error) {
        console.warn("Could not save recently viewed products:", error);
      }
    });
  }

  function recordView(product) {
    const item = getCatalogProduct(product);
    if (!item) return;

    updateHistory((previous) =>
      [item.id, ...previous.filter((id) => id !== item.id)].slice(0, LIMIT)
    );
  }

  function clearHistory() {
    updateHistory(() => []);
  }

  return {
    recentProducts: ids.map((id) => catalog.get(id)),
    recordView,
    clearHistory,
  };
}