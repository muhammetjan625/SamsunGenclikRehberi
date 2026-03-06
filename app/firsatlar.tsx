import React, { useEffect, useState } from 'react';
import { 
  View, Text, ScrollView, TouchableOpacity, Image, 
  ActivityIndicator, StatusBar, StyleSheet, Dimensions 
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { collection, query, onSnapshot, orderBy } from 'firebase/firestore';
import { db, auth } from '../firebaseConfig';
import { useTheme } from '../context/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function Firsatlar() {
  const router = useRouter();
  const { theme, isDark } = useTheme();

  const [firsatlar, setFirsatlar] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 👑 PATRON KONTROLÜ
  const isPatron = auth.currentUser?.email === 'sokrates.ts0@gmail.com';

  useEffect(() => {
    // Verileri Firebase'den canlı (real-time) çekiyoruz
    const q = query(collection(db, "firsatlar"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snapshot) => {
      setFirsatlar(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    }, (err) => {
      console.log("Fırsat Radarı Hatası:", err);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#0f0c29' : '#f8f9fa' }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
      
      {/* 🏔️ CUSTOM HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={26} color={isDark ? '#fff' : '#000'} />
        </TouchableOpacity>
        
        <View style={styles.headerTitleContainer}>
            <Text style={[styles.headerTitle, { color: isDark ? '#fff' : '#000' }]}>Fırsat Radarı</Text>
            <View style={[styles.titleDot, { backgroundColor: theme.primary }]} />
        </View>

        {/* 👑 PATRONUN GİZLİ GİRİŞİ */}
        {isPatron ? (
          <TouchableOpacity 
            onPress={() => router.push('/firsat-ekle')} 
            style={[styles.adminBtn, { backgroundColor: theme.primary }]}
          >
            <Ionicons name="add" size={24} color="#fff" />
          </TouchableOpacity>
        ) : (
            <View style={{ width: 40 }} /> // Simetri için boşluk
        )}
      </View>

      {loading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={theme.primary} />
          <Text style={{ color: '#888', marginTop: 10 }}>Fırsatlar taranıyor...</Text>
        </View>
      ) : (
        <ScrollView 
            showsVerticalScrollIndicator={false} 
            contentContainerStyle={styles.listContent}
        >
          <Text style={styles.subTitle}>Samsun'daki en taze öğrenci indirimleri burada!</Text>
          
          {firsatlar.length === 0 && (
              <View style={styles.emptyState}>
                  <Ionicons name="search-outline" size={50} color="#888" />
                  <Text style={{ color: '#888', marginTop: 10 }}>Henüz aktif bir fırsat bulunamadı.</Text>
              </View>
          )}

          {firsatlar.map((item) => (
            <TouchableOpacity 
                key={item.id} 
                style={[styles.card, { backgroundColor: isDark ? '#1e1e3a' : '#fff' }]} 
                activeOpacity={0.9}
            >
              {/* Kampanya Görseli */}
              <Image 
                source={{ uri: item.image || 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da' }} 
                style={styles.cardImage} 
              />
              
              {/* İndirim Rozeti */}
              <LinearGradient colors={[theme.primary, '#6c5ce7']} style={styles.badge}>
                  <Text style={styles.badgeText}>{item.discount || '%20'}</Text>
              </LinearGradient>

              <View style={styles.cardBody}>
                <Text style={[styles.cardTitle, { color: isDark ? '#fff' : '#000' }]}>{item.title}</Text>
                <Text style={styles.cardDesc} numberOfLines={2}>{item.desc}</Text>
                
                <View style={styles.footerRow}>
                    <View style={styles.locationRow}>
                        <Ionicons name="location-sharp" size={14} color={theme.primary} />
                        <Text style={styles.locationText}>{item.location || 'Atakum, Samsun'}</Text>
                    </View>
                    <TouchableOpacity style={[styles.useBtn, { backgroundColor: theme.primary + '20' }]}>
                        <Text style={[styles.useBtnText, { color: theme.primary }]}>KUPONU GÖR</Text>
                    </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 20
  },
  backBtn: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  headerTitleContainer: { flexDirection: 'row', alignItems: 'center' },
  headerTitle: { fontSize: 22, fontWeight: '900' },
  titleDot: { width: 6, height: 6, borderRadius: 3, marginLeft: 5, marginTop: 5 },
  adminBtn: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center', elevation: 5 },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  listContent: { paddingHorizontal: 20, paddingBottom: 120 },
  subTitle: { fontSize: 14, color: '#888', marginBottom: 20, fontWeight: '600' },
  emptyState: { alignItems: 'center', marginTop: 100 },
  card: {
    borderRadius: 24,
    marginBottom: 20,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 }
  },
  cardImage: { width: '100%', height: 180 },
  badge: {
    position: 'absolute',
    top: 15,
    left: 15,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12
  },
  badgeText: { color: '#fff', fontWeight: '900', fontSize: 14 },
  cardBody: { padding: 18 },
  cardTitle: { fontSize: 18, fontWeight: '800', marginBottom: 6 },
  cardDesc: { color: '#888', fontSize: 13, lineHeight: 18, marginBottom: 15 },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  locationRow: { flexDirection: 'row', alignItems: 'center' },
  locationText: { color: '#888', fontSize: 12, marginLeft: 4, fontWeight: '600' },
  useBtn: { paddingHorizontal: 15, paddingVertical: 8, borderRadius: 10 },
  useBtnText: { fontSize: 12, fontWeight: '800' }
});