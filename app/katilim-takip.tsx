import React, { useState, useEffect } from 'react'; // useMemo silindi
import { 
  View, Text, ScrollView, TouchableOpacity, 
  ActivityIndicator, StyleSheet, RefreshControl 
} from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { collection, query, where, getDocs } from 'firebase/firestore'; // doc ve getDoc silindi
import { db, auth } from '../firebaseConfig'; // YOL DÜZELTİLDİ: config klasörü yoksa direkt bu yol kullanılır
import { useTheme } from '../context/ThemeContext';

export default function KatilimTakip() {
  const { theme, isDark } = useTheme();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [applications, setApplications] = useState<any[]>([]);

  const fetchApplications = async () => {
    if (!auth.currentUser) return;
    try {
      // Katılımlar koleksiyonunu sorgula
      const q = query(
        collection(db, "katilimlar"), 
        where("userId", "==", auth.currentUser.uid)
      );
      
      const querySnapshot = await getDocs(q);
      const appsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      setApplications(appsData);
    } catch (error) {
      console.error("Başvurular çekilemedi:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchApplications();
  };

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#0f0c29' : '#f8f9fa' }]}>
      <Stack.Screen options={{ 
        headerTitle: "Başvuru Takibi", 
        headerShown: true,
        headerStyle: { backgroundColor: isDark ? '#0f0c29' : '#fff' },
        headerTintColor: theme.text
      }} />

      <ScrollView 
        contentContainerStyle={{ padding: 20 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={theme.primary} />}
      >
        <Text style={[styles.title, { color: theme.text }]}>Etkinlik Başvuruların</Text>
        <Text style={styles.subtitle}>Samsun Gençlik Takip Paneli</Text>

        {loading ? (
          <ActivityIndicator size="large" color={theme.primary} style={{ marginTop: 50 }} />
        ) : applications.length === 0 ? (
          <View style={styles.emptyBox}>
            <Ionicons name="document-text-outline" size={60} color="#888" />
            <Text style={styles.emptyText}>Henüz bir başvurun bulunmuyor.</Text>
            <TouchableOpacity 
              style={[styles.goBtn, { backgroundColor: theme.primary }]}
              onPress={() => router.push('/etkinlikler')}
            >
              <Text style={styles.goBtnText}>Etkinliklere Göz At</Text>
            </TouchableOpacity>
          </View>
        ) : (
          applications.map((item) => (
            <View key={item.id} style={[styles.card, { backgroundColor: isDark ? '#1a1a3a' : '#fff' }]}>
              <View style={styles.cardRow}>
                <View style={[styles.statusBadge, { 
                  backgroundColor: item.status === 'onaylandi' ? '#2ecc7120' : 
                                   item.status === 'reddedildi' ? '#e74c3c20' : '#f1c40f20' 
                }]}>
                  <Text style={{ 
                    color: item.status === 'onaylandi' ? '#2ecc71' : 
                           item.status === 'reddedildi' ? '#e74c3c' : '#f39c12',
                    fontWeight: 'bold', fontSize: 12 
                  }}>
                    {item.status?.toUpperCase() || 'BEKLEMEDE'}
                  </Text>
                </View>
                <Text style={styles.dateText}>{item.appliedAt?.toDate().toLocaleDateString('tr-TR')}</Text>
              </View>

              <Text style={[styles.eventTitle, { color: theme.text }]}>{item.eventTitle || 'Etkinlik Adı'}</Text>
              
              <View style={styles.infoRow}>
                <Ionicons name="location-outline" size={16} color="#888" />
                <Text style={styles.infoText}>{item.eventLocation || 'Samsun'}</Text>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: { fontSize: 26, fontWeight: '900', marginTop: 10 },
  subtitle: { color: '#888', marginBottom: 25 },
  emptyBox: { alignItems: 'center', marginTop: 100 },
  emptyText: { color: '#888', marginTop: 15, fontSize: 16 },
  goBtn: { paddingHorizontal: 30, paddingVertical: 12, borderRadius: 15, marginTop: 20 },
  goBtnText: { color: '#fff', fontWeight: 'bold' },
  card: { padding: 20, borderRadius: 25, marginBottom: 15, elevation: 3 },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  statusBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  dateText: { color: '#888', fontSize: 12 },
  eventTitle: { fontSize: 18, fontWeight: '800', marginBottom: 8 },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
  infoText: { color: '#888', marginLeft: 5, fontSize: 13 }
});