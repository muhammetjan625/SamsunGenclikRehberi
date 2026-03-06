import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Platform,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
  Alert, // Hata veren kısım düzeltildi
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Stack, usePathname, useRouter } from "expo-router";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { auth, db } from "../firebaseConfig";

// TEMA, STİL VE NAVİGASYON İMPORTLARI
import { NavigationDock } from "../components/NavigationDock";
import { useTheme } from "../context/ThemeContext";
import { getDockStyles } from "../styles/dockStyles";
import { getEtkinlikStyles } from "../styles/etkinlikStyles";

export default function Etkinlikler() {
  const router = useRouter();
  const { theme, isDark } = useTheme();

  const styles = useMemo(() => getEtkinlikStyles(theme, isDark), [theme, isDark]);
  const dStyles = useMemo(() => getDockStyles(theme, isDark), [theme, isDark]);

  const [etkinlikler, setEtkinlikler] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Yetki kontrolü (Daha güvenli hale getirildi)
  const isPatron = auth.currentUser?.email === "sokrates.ts0@gmail.com";

  useEffect(() => {
    const q = query(collection(db, "etkinlikler"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      const aktif = data.filter((item: any) => item.published === true);
      setEtkinlikler(aktif);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleAddEvent = () => {
    if (!isPatron) {
      Alert.alert(
        "Yetki Sınırı",
        "Bu alan yalnızca platform yöneticilerinin erişimine açıktır.",
        [{ text: "Anlaşıldı", style: "default" }]
      );
      return;
    }
    router.push("/yonetim");
  };

  return (
    <View style={{ flex: 1, backgroundColor: isDark ? "#0f0c29" : "#f8f9fa" }}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* HEADER */}
      <View style={{
          paddingTop: Platform.OS === "ios" ? 70 : 60,
          paddingHorizontal: 25,
          paddingBottom: 20,
          backgroundColor: isDark ? "rgba(15, 12, 41, 0.9)" : "rgba(248, 249, 250, 0.9)",
        }}>
        <TouchableOpacity onPress={() => router.back()} style={{ marginBottom: 15 }}>
          <Ionicons name="chevron-back-circle" size={38} color={theme.primary} />
        </TouchableOpacity>
        <Text style={{ fontSize: 32, fontWeight: "900", color: theme.text, letterSpacing: -1 }}>Etkinlikler 📅</Text>
        <Text style={{ color: theme.subText, fontSize: 15, marginTop: 4 }}>Kampüsün nabzını tutun.</Text>
      </View>

      {loading ? (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" color={theme.primary} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={{ paddingBottom: 150 }} showsVerticalScrollIndicator={false}>
          {etkinlikler.length > 0 ? (
            etkinlikler.map((item) => (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.9}
                style={[styles.eventCard, { marginBottom: 20, marginHorizontal: 20, borderRadius: 25, overflow: 'hidden', backgroundColor: isDark ? '#1a1a2e' : '#fff' }]}
                onPress={() => router.push({ pathname: "/etkinlik-detay", params: { ...item } })}
              >
                <Image source={{ uri: item.image || "https://via.placeholder.com/400" }} style={{ width: "100%", height: 200 }} />
                <View style={{ padding: 18 }}>
                  <Text style={{ fontSize: 20, fontWeight: "bold", color: theme.text, marginBottom: 8 }}>{item.title}</Text>
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Ionicons name="location" size={16} color={theme.primary} />
                    <Text style={{ fontSize: 14, color: theme.subText, marginLeft: 6 }}>{item.loc || "Belirtilmedi"}</Text>
                  </View>
                  {!item.price || item.price === "0" ? (
                    <Text style={{ color: "#2ed573", fontWeight: "bold", marginTop: 10 }}>Ücretsiz</Text>
                  ) : (
                    <Text style={{ color: theme.primary, fontWeight: "bold", marginTop: 10 }}>{item.price} ₺</Text>
                  )}
                </View>
              </TouchableOpacity>
            ))
          ) : (
            <View style={{ marginTop: 100, alignItems: "center", opacity: 0.5 }}>
              <Ionicons name="calendar-clear-outline" size={80} color={theme.subText} />
              <Text style={{ color: theme.subText, fontSize: 16, marginTop: 15 }}>Aktif etkinlik bulunamadı.</Text>
            </View>
          )}
        </ScrollView>
      )}

      <NavigationDock theme={theme} styles={dStyles} />

      {/* FAB - YÖNETİCİ BUTONU */}
      {isPatron && (
        <TouchableOpacity
          style={{
            position: "absolute", bottom: 110, right: 25, width: 60, height: 60,
            borderRadius: 30, backgroundColor: theme.primary, justifyContent: "center", alignItems: "center", elevation: 10
          }}
          onPress={handleAddEvent}
        >
          <Ionicons name="add" size={35} color="#fff" />
        </TouchableOpacity>
      )}
    </View>
  );
}