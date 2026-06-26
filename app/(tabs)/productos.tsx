import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";

const PRODUCTS = [
  {
    id: "1",
    name: "Casco Trail Pro",
    category: "Seguridad",
    price: "$89",
  },
  {
    id: "2",
    name: "Guantes Aero Grip",
    category: "Accesorios",
    price: "$24",
  },
  {
    id: "3",
    name: "Luz Delantera 800",
    category: "Iluminación",
    price: "$39",
  },
] as const;

export default function ProductosScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topBar}>
          <Text style={styles.title}>Productos</Text>
        </View>

        <View style={styles.promoCard}>
          <Text style={styles.promoLabel}>Oferta de la semana</Text>
          <Text style={styles.promoMain}>-20% en equipamiento</Text>
          <Text style={styles.promoMeta}>Hasta el domingo en productos seleccionados</Text>
        </View>

        <View style={styles.chipsRow}>
          <Pressable style={[styles.chip, styles.chipActive]}>
            <Text style={styles.chipActiveText}>Destacados</Text>
          </Pressable>
          <Pressable style={styles.chip}>
            <Text style={styles.chipText}>Bicicleta</Text>
          </Pressable>
          <Pressable style={styles.chip}>
            <Text style={styles.chipText}>Accesorios</Text>
          </Pressable>
        </View>

        <View style={styles.listWrap}>
          {PRODUCTS.map((product) => (
            <Pressable key={product.id} style={styles.productCard}>
           

              <View style={styles.productInfo}>
                <Text style={styles.productName}>{product.name}</Text>
                <Text style={styles.productCategory}>{product.category}</Text>
              </View>

              <View style={styles.priceWrap}>
                <Text style={styles.productPrice}>{product.price}</Text>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f3f3f5",
  },
  screen: {
    flex: 1,
    backgroundColor: "#f3f3f5",
  },
  content: {
    paddingHorizontal: 28,
    paddingBottom: 24,
  },
  topBar: {
    marginTop: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: 18,
    color: "#b9bec5",
    fontWeight: "500",
  },
  promoCard: {
    marginTop: 24,
    borderRadius: 14,
    backgroundColor: "#1fc8c8",
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  promoLabel: {
    fontSize: 12,
    color: "#d2fbfb",
    fontWeight: "500",
  },
  promoMain: {
    marginTop: 5,
    fontSize: 19,
    color: "#ffffff",
    fontWeight: "600",
  },
  promoMeta: {
    marginTop: 5,
    fontSize: 13,
    color: "#e9ffff",
  },
  chipsRow: {
    marginTop: 14,
    flexDirection: "row",
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 100,
    backgroundColor: "#eaebef",
  },
  chipActive: {
    backgroundColor: "#d7faf8",
  },
  chipText: {
    color: "#7f8792",
    fontSize: 12,
    fontWeight: "500",
  },
  chipActiveText: {
    color: "#17aeb3",
    fontSize: 12,
    fontWeight: "600",
  },
  listWrap: {
    marginTop: 14,
    gap: 10,
  },
  productCard: {
    backgroundColor: "#eaebef",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 11,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 14,
    color: "#3f4450",
    fontWeight: "600",
  },
  productCategory: {
    marginTop: 2,
    fontSize: 12,
    color: "#9ca2aa",
  },
  priceWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  productPrice: {
    fontSize: 15,
    color: "#2f3338",
    fontWeight: "600",
  },
});
