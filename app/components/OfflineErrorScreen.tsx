import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function OfflineErrorScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/header-fondo 1.png")}
        style={styles.headerImage}
        resizeMode="cover"
      />

      <View style={styles.contentWrap}>
        <Image
          source={require("../../assets/images/icon_error.png")}
          style={styles.errorIcon}
          resizeMode="contain"
        />

        <Text style={styles.errorCode}>Error 404</Text>
        <Text style={styles.errorTitle}>¡Ups! Sin conexión a Internet.</Text>
        <Text style={styles.errorMessage}>
          Verifica tu conexión y vuelve a intentarlo.
        </Text>
      </View>

      <Pressable style={styles.retryButton}>
        <Text style={styles.retryButtonText}>Reintentar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f3f5",
  },
  headerImage: {
    width: "100%",
    height: 250,
    borderBottomLeftRadius: 34,
    borderBottomRightRadius: 34,
  },
  contentWrap: {
    marginTop: 72,
    alignItems: "center",
    paddingHorizontal: 28,
  },
  errorIcon: {
    width: 95,
    height: 95,
  },
  errorCode: {
    marginTop: 18,
    fontSize: 41 / 2,
    fontWeight: "700",
    color: "#262a30",
  },
  errorTitle: {
    marginTop: 22,
    fontSize: 31 / 2,
    fontWeight: "600",
    color: "#2f3338",
    textAlign: "center",
  },
  errorMessage: {
    marginTop: 10,
    fontSize: 29 / 2,
    color: "#8f96a0",
    textAlign: "center",
  },
  retryButton: {
    marginTop: "auto",
    marginBottom: 32,
    marginHorizontal: 40,
    borderRadius: 10,
    backgroundColor: "#17c2c5",
    alignItems: "center",
    justifyContent: "center",
    height: 44,
  },
  retryButtonText: {
    color: "#d7fbfc",
    fontSize: 31 / 2,
    fontWeight: "700",
  },
});
