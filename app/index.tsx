import React, { useEffect, useState, useCallback } from "react";
import { 
  View, Text, ScrollView, Image, TouchableOpacity, 
  StatusBar, Dimensions, Platform, 
  RefreshControl, ImageBackground, StyleSheet 
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";
import { collection, limit, onSnapshot, orderBy, query, doc } from "firebase/firestore";
import { auth, db } from "../firebaseConfig";
import { useTheme } from "../context/ThemeContext";
import { fetchSamsunWeather } from "../utils/weather";
import { NavigationDock } from "../components/NavigationDock";

const { width } = Dimensions.get('window');

export default function Index() {
  const router = useRouter();
  const themeContext = useTheme();
  
  const [user, setUser] = useState<any>(null); // Auth verisi
  const [userDoc, setUserDoc] = useState<any>(null); // Firestore verisi (Resim, Üni vb.)
  const [duyurular, setDuyurular] = useState<any[]>([]);
  const [etkinlik, setEtkinlik] = useState<any>(null);
  const [weather, setWeather] = useState<any>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const updateWeather = useCallback(async () => {
    const data = await fetchSamsunWeather();
    if (data) setWeather(data);
  }, []);

  useEffect(() => {
    // 1. Auth Takibi
    const unsubAuth = onAuthStateChanged(auth, (u) => {
      if (u) {
        setUser(u);
        // 2. Firestore'dan Kullanıcı Verisini Dinle (Gerçek zamanlı profil resmi için)
        const unsubUserDoc = onSnapshot(doc(db, "users", u.uid), (docSnap) => {
          if (docSnap.exists()) setUserDoc(docSnap.data());
        });
        return () => unsubUserDoc();
      } else {
        setUser(null);
        setUserDoc(null);
      }
    });
    
    // Duyurular
    const qD = query(collection(db, "duyurular"), orderBy("createdAt", "desc"), limit(1));
    const unsubD = onSnapshot(qD, (snap) => {
        setDuyurular(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    // Etkinlikler
    const qE = query(collection(db, "etkinlikler"), orderBy("createdAt", "desc"), limit(1));
    const unsubE = onSnapshot(qE, (snap) => {
      if (!snap.empty) setEtkinlik({ id: snap.docs[0].id, ...snap.docs[0].data() });
    });

    updateWeather();

    return () => { unsubAuth(); unsubD(); unsubE(); };
  }, [updateWeather]);

  if (!themeContext) return <View style={{ flex: 1, backgroundColor: '#0f0c29' }} />;
  const { theme, isDark } = themeContext;

  const onRefresh = async () => {
    setIsRefreshing(true);
    await updateWeather();
    setIsRefreshing(false);
  };

  const v3Colors = {
    bg: isDark ? '#0f0c29' : '#f8f9fa',
    card: isDark ? 'rgba(255, 255, 255, 0.05)' : '#fff',
    border: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0,0,0,0.05)',
    text: isDark ? '#fff' : '#2d3436'
  };

  return (
    <View style={[styles.container, { backgroundColor: v3Colors.bg }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
      
      <ScrollView
        refreshControl={<RefreshControl refreshing={isRefreshing} onRefresh={onRefresh} tintColor={theme.primary} />}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        
        {/* HEADER SECTION */}
        <View style={styles.header}>
          <View style={styles.headerInfo}>
            <Text style={[styles.dateLabel, { color: theme.primary }]}>
                {new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }).toUpperCase()}
            </Text>
            <Text style={[styles.welcomeText, { color: v3Colors.text }]} numberOfLines={1}>
                {"Selam, "}{userDoc?.displayName?.split(" ")[0] || "Gezgin"}
            </Text>
            
            <View style={styles.weatherRow}>
              {weather ? (
                <>
                  <Ionicons name={weather.icon as any} size={18} color={theme.primary} />
                  <Text style={[styles.weatherText, { color: isDark ? 'rgba(255,255,255,0.6)' : '#636e72' }]}>
                    Samsun <Text style={{color: v3Colors.text, fontWeight: '800'}}>{weather.temp}</Text>
                  </Text>
                </>
              ) : (
                <Text style={{color: '#8E8E93', fontSize: 12, marginLeft: 5}}>{"Hava durumu yükleniyor..."}</Text>
              )}
            </View>
          </View>
          
          <TouchableOpacity 
            onPress={() => router.push('/hesabim')} 
            style={[styles.avatarBox, { borderColor: theme.primary, backgroundColor: v3Colors.card }]}
          >
            <Image 
              source={{ 
                // ÖNCE Firestore'daki resmi, YOKSA Auth resmini, O DA YOKSA Avatar API'sini kullan
                uri: userDoc?.photoURL || user?.photoURL || "https://ui-avatars.com/api/?background=1c1c1e&color=fff&name=" + (userDoc?.displayName || "Genç") 
              }} 
              style={styles.avatar} 
            />
          </TouchableOpacity>
        </View>

        {/* ... (Duyurular ve Bento Grid kısmı aynı kalabilir veya aşağıdakini yapıştırabilirsin) ... */}
        {duyurular.length > 0 && (
          <TouchableOpacity 
            style={[styles.staticDuyuru, { backgroundColor: v3Colors.card, borderColor: v3Colors.border }]} 
            onPress={() => router.push('/duyurular' as any)}
          >
            <LinearGradient colors={[theme.primary, '#a29bfe']} style={styles.duyuruBadge}>
              <Ionicons name="megaphone" size={16} color="#fff" />
            </LinearGradient>
            <View style={styles.duyuruContent}>
               <Text style={[styles.duyuruTitle, { color: v3Colors.text }]} numberOfLines={1}>
                 {duyurular[0].title}
               </Text>
               <Text style={styles.duyuruTapText}>{"Tüm duyurular için dokun"}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={theme.primary} />
          </TouchableOpacity>
        )}

        <View style={styles.bentoSection}>
          <View style={styles.bentoRow}>
            <BentoItem label="Zekai AI" icon="sparkles" color={theme.primary} onPress={() => router.push('/ai-asistan' as any)} colors={v3Colors} />
            <BentoItem label="Kampüs" icon="map" color="#30d158" onPress={() => router.push('/kampus' as any)} colors={v3Colors} />
          </View>
          <View style={styles.bentoRow}>
            <BentoItem label="Pazar" icon="cart" color="#ff9f0a" onPress={() => router.push('/pazar' as any)} colors={v3Colors} />
            <BentoItem label="Forum" icon="people" color="#ff375f" onPress={() => router.push('/forum' as any)} colors={v3Colors} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: v3Colors.text }]}>{"Sıradaki Etkinlik"}</Text>
          {etkinlik ? (
            <TouchableOpacity 
              activeOpacity={0.9} 
              style={[styles.eventCard, { borderColor: v3Colors.border, borderWidth: 1 }]} 
              onPress={() => router.push({ pathname: "/etkinlik-detay" as any, params: { ...etkinlik } })}
            >
              <ImageBackground source={{ uri: etkinlik.image }} style={styles.eventImg}>
                <LinearGradient colors={['transparent', 'rgba(15, 12, 41, 0.95)']} style={styles.eventOverlay}>
                  <Text style={styles.eventTitleText}>{etkinlik.title}</Text>
                  <View style={styles.eventMeta}>
                    <Ionicons name="location" size={14} color={theme.primary} />
                    <Text style={styles.eventMetaText}>{etkinlik.location || "OMÜ Atakum"}</Text>
                  </View>
                </LinearGradient>
              </ImageBackground>
            </TouchableOpacity>
          ) : (
            <View style={[styles.emptyCard, { backgroundColor: v3Colors.card }]}><Text style={{color: '#8E8E93'}}>{"Planlanmış etkinlik yok."}</Text></View>
          )}
        </View>

      </ScrollView>

      {/* NavigationDock'a güncel kullanıcı verilerini de gönderiyoruz */}
      <NavigationDock theme={theme} userDoc={userDoc} />
    </View>
  );
}

// BentoItem ve Styles aynı kalabilir...
const BentoItem = ({ label, icon, color, onPress, colors }: any) => (
  <TouchableOpacity style={[styles.bentoCard, { backgroundColor: colors.card, borderColor: colors.border }]} onPress={onPress}>
    <View style={[styles.iconBox, { backgroundColor: `${color}15` }]}>
      <Ionicons name={icon as any} size={22} color={color} />
    </View>
    <Text style={[styles.bentoLabel, { color: colors.text }]}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingBottom: 160 },
  header: {
    paddingTop: Platform.OS === 'ios' ? 70 : 60,
    paddingHorizontal: 25,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20
  },
  headerInfo: { flex: 1 },
  dateLabel: { fontSize: 11, fontWeight: '900', letterSpacing: 1.5 },
  welcomeText: { fontSize: 30, fontWeight: '900', marginTop: 4, letterSpacing: -0.5 },
  weatherRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  weatherText: { fontSize: 14, marginLeft: 8, fontWeight: '600' },
  avatarBox: { width: 56, height: 56, borderRadius: 22, borderWidth: 1.5, padding: 3 },
  avatar: { width: '100%', height: '100%', borderRadius: 18 },
  staticDuyuru: {
    marginHorizontal: 20, padding: 15, borderRadius: 25, 
    flexDirection: 'row', alignItems: 'center', borderWidth: 1, marginBottom: 10
  },
  duyuruBadge: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  duyuruContent: { flex: 1, marginLeft: 15 },
  duyuruTitle: { fontSize: 15, fontWeight: '800' },
  duyuruTapText: { fontSize: 11, color: '#8E8E93', marginTop: 2, fontWeight: '600' },
  bentoSection: { paddingHorizontal: 20, marginTop: 15 },
  bentoRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  bentoCard: { 
    width: (width - 55) / 2, padding: 18, borderRadius: 28, 
    flexDirection: 'row', alignItems: 'center', borderWidth: 1
  },
  iconBox: { width: 44, height: 44, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  bentoLabel: { fontSize: 16, fontWeight: '800' },
  section: { paddingHorizontal: 20, marginTop: 25 },
  sectionTitle: { fontSize: 20, fontWeight: '900', marginBottom: 15 },
  eventCard: { height: 280, borderRadius: 35, overflow: 'hidden' },
  eventImg: { width: '100%', height: '100%' },
  eventOverlay: { ...StyleSheet.absoluteFillObject, padding: 25, justifyContent: 'flex-end' },
  eventTitleText: { color: '#fff', fontSize: 26, fontWeight: '900' },
  eventMeta: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  eventMetaText: { color: 'rgba(255,255,255,0.7)', fontSize: 14, marginLeft: 6 },
  emptyCard: { height: 100, borderRadius: 30, justifyContent: 'center', alignItems: 'center' }
});