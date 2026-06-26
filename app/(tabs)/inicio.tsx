import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";

export default function InicioScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topBar}>
          <Text style={styles.title}>Inicio</Text>
          <Ionicons name="notifications-outline" size={22} color="#9ba2ab" />
        </View>

        <Text style={styles.greeting}>Hola</Text>
        <Text style={styles.subtitle}>Tu actividad de hoy</Text>

        <View style={styles.heroCard}>
          <View>
            <Text style={styles.heroLabel}>Próxima salida</Text>
            <Text style={styles.heroMain}>Ruta de montaña</Text>
            <Text style={styles.heroMeta}>Sábado 8:00 AM • 32 km</Text>
          </View>
          <Pressable style={styles.heroButton}>
            <Text style={styles.heroButtonText}>Ver ruta</Text>
          </Pressable>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Accesos rápidos</Text>
        </View>

        <View style={styles.quickGrid}>
          <Pressable style={styles.quickCard}>
            <View style={styles.quickIconCircle}>
              <MaterialCommunityIcons name="bike" size={17} color="#9fd9ea" />
            </View>
            <Text style={styles.quickTitle}>Mis bicicletas</Text>
            <Text style={styles.quickMeta}>2 registradas</Text>
          </Pressable>

          <Pressable style={styles.quickCard}>
            <View style={styles.quickIconCircle}>
              <Ionicons name="calendar-outline" size={16} color="#9fd9ea" />
            </View>
            <Text style={styles.quickTitle}>Citas</Text>
            <Text style={styles.quickMeta}>1 pendiente</Text>
          </Pressable>
        </View>

        <View style={styles.tipCard}>
          <Ionicons name="water-outline" size={17} color="#8ecfdd" />
          <Text style={styles.tipText}>
            Hidrátate antes de cada salida larga para mejorar tu rendimiento.
          </Text>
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
  greeting: {
    marginTop: 26,
    fontSize: 22,
    color: "#2f3338",
    fontWeight: "600",
  },
  subtitle: {
    marginTop: 4,
    fontSize: 14,
    color: "#9ca2aa",
  },
  heroCard: {
    marginTop: 18,
    borderRadius: 14,
    backgroundColor: "#1fc8c8",
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 14,
  },
  heroLabel: {
    fontSize: 12,
    color: "#d2fbfb",
    fontWeight: "500",
  },
  heroMain: {
    marginTop: 4,
    fontSize: 20,
    color: "#ffffff",
    fontWeight: "600",
  },
  heroMeta: {
    marginTop: 4,
    fontSize: 13,
    color: "#e9ffff",
  },
  heroButton: {
    alignSelf: "flex-start",
    borderRadius: 100,
    backgroundColor: "#e8feff",
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  heroButtonText: {
    fontSize: 13,
    color: "#139ea3",
    fontWeight: "600",
  },
  sectionHeader: {
    marginTop: 22,
  },
  sectionTitle: {
    fontSize: 16,
    color: "#2f3338",
    fontWeight: "500",
  },
  quickGrid: {
    marginTop: 12,
    flexDirection: "row",
    gap: 10,
  },
  quickCard: {
    flex: 1,
    backgroundColor: "#eaebef",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  quickIconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#f2f7fb",
    justifyContent: "center",
    alignItems: "center",
  },
  quickTitle: {
    marginTop: 8,
    fontSize: 14,
    color: "#3f4450",
    fontWeight: "600",
  },
  quickMeta: {
    marginTop: 2,
    fontSize: 12,
    color: "#8c939d",
  },
  tipCard: {
    marginTop: 14,
    backgroundColor: "#eaebef",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  tipText: {
    flex: 1,
    fontSize: 13,
    color: "#5d6570",
    lineHeight: 18,
  },
});
