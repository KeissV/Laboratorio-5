import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

const BIKES = [
  { id: "1", label: "MTB 2021", model: "SPX 29" },
  { id: "2", label: "Ruta 2022", model: "Specialized Allez" },
];

export default function PerfilScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topBar}>
          <Pressable
            style={styles.backButton}
            onPress={() => router.canGoBack() && router.back()}
          >
            <Ionicons name="chevron-back" size={24} color="#4a4a4a" />
          </Pressable>
          <Text style={styles.title}>Mi perfil</Text>
          <View style={styles.backSpacer} />
        </View>

        <View style={styles.profileWrap}>
          <View style={styles.avatar}>
            <Ionicons name="person-outline" size={34} color="#ffffff" />
          </View>
          <Text style={styles.name}>Nombre Apellido</Text>
          <Text style={styles.email}>nombre.apellido@gmail.com</Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Mis bicicletas</Text>
          <Text style={styles.sectionLink}>Ver todas</Text>
        </View>

        <View style={styles.cardsContainer}>
          {BIKES.map((bike) => (
            <View key={bike.id} style={styles.bikeCard}>
              <View style={styles.bikeInfoWrap}>
                <View style={styles.bikeIconCircle}>
                  <MaterialCommunityIcons
                    name="bike"
                    size={16}
                    color="#9fd9ea"
                  />
                </View>
                <Text style={styles.bikeTag}>{bike.label}</Text>
              </View>
              <Text style={styles.bikeModel}>{bike.model}</Text>
            </View>
          ))}
        </View>

        <Pressable style={styles.addBikeButton}>
          <Text style={styles.addBikeButtonText}>Añadir bicicleta</Text>
        </Pressable>
 

        <View style={styles.settingsList}>
          <View style={styles.settingCard}>
            <Ionicons name="notifications-outline" size={18} color="#d2d4d8" />
            <Text style={styles.settingText}>Notificaciones</Text>
          </View>

          <View style={styles.settingCard}>
            <Ionicons name="settings-outline" size={18} color="#d2d4d8" />
            <Text style={styles.settingText}>Configuración de cuenta</Text>
          </View>

          <View style={styles.settingCard}>
            <MaterialCommunityIcons
              name="logout-variant"
              size={20}
              color="#cfd4d8"
            />
            <Text style={styles.logoutText}>Cerrar sesión</Text>
          </View>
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
    paddingBottom: 30,
  },
  topBar: {
    marginTop: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backButton: {
    height: 34,
    width: 34,
    borderWidth: 1,
    borderColor: "#858585",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f8f8",
  },
  title: {
    fontSize: 18,
    color: "#eeeeee",
    fontWeight: "500",
  },
  backSpacer: {
    width: 34,
  },
  profileWrap: {
    marginTop: 54,
    alignItems: "center",
  },
  avatar: {
    width: 95,
    height: 95,
    borderRadius: 48,
    backgroundColor: "#14c7c8",
    justifyContent: "center",
    alignItems: "center",
  },
  name: {
    marginTop: 18,
    fontSize: 31 / 2,
    fontWeight: "600",
    color: "#333740",
  },
  email: {
    marginTop: 4,
    fontSize: 13,
    color: "#9ca2aa",
  },
  sectionHeader: {
    marginTop: 52,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 33 / 2,
    fontWeight: "500",
    color: "#2f3338",
  },
  sectionLink: {
    fontSize: 14,
    color: "#27c3c9",
    fontWeight: "500",
  },
  cardsContainer: {
    marginTop: 22,
    gap: 10,
  },
  bikeCard: {
    backgroundColor: "#eaebef",
    borderRadius: 9,
    paddingHorizontal: 12,
    paddingVertical: 11,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  bikeInfoWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  bikeIconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#f2f7fb",
    justifyContent: "center",
    alignItems: "center",
  },
  bikeTag: {
    fontSize: 11,
    color: "#adb4bc",
    fontWeight: "500",
  },
  bikeModel: {
    fontSize: 28 / 2,
    color: "#404551",
    fontWeight: "500",
    flexShrink: 1,
    paddingLeft: 10,
  },
  addBikeButton: {
    marginTop: 40,
    alignSelf: "center",
    width: "72%",
    backgroundColor: "#22c8cc",
    borderRadius: 100,
    paddingVertical: 10,
    alignItems: "center",
  },
  addBikeButtonText: {
    color: "#d1fcff",
    fontSize: 27 / 2,
    fontWeight: "500",
  },
  settingsTitle: {
    marginTop: 10,
    alignSelf: "center",
    color: "#e6e6e6",
    fontSize: 31 / 2,
    fontWeight: "500",
  },
  settingsList: {
    marginTop: 22,
    gap: 10,
  },
  settingCard: {
    backgroundColor: "#eaebef",
    borderRadius: 9,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  settingText: {
    fontSize: 30 / 2,
    color: "#3f4450",
    fontWeight: "500",
  },
  logoutText: {
    fontSize: 30 / 2,
    color: "#f1686c",
    fontWeight: "500",
  },
});
