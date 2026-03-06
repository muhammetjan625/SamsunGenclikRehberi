import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, ActivityIndicator, StatusBar, TextStyle, Alert, StyleSheet, Platform, Linking } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { auth, db } from '../firebaseConfig';
import { doc, onSnapshot } from 'firebase/firestore';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { useTheme } from '../context/ThemeContext';
import { getHesabimStyles } from '../styles/hesabimStyles';

export default function Hesabim() {
  const router = useRouter();
  const { theme, isDark } = useTheme();
  const styles = getHesabimStyles(theme, isDark);
  
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState<any>(null);
  const [isGuest, setIsGuest] = useState(true);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (user) {
        const unsubDoc = onSnapshot(doc(db, "users", user.uid), (docSnap) => {
          if (docSnap.exists()) {
            setUserData(docSnap.data());
            setIsGuest(false);
          }
          setLoading(false);
        });
        return () => unsubDoc();
      } else {
        setUserData(null);
        setIsGuest(true);
        setLoading(false);
      }
    });
    return () => unsubscribeAuth();
  }, []);

  const guestCheck = (action: () => void) => {
    if (isGuest) {
      Alert.alert("Giriş Gerekli 🔒", "Bu özelliği kullanmak için Samsun Gençlik ailesine katılmalısın!", [
        { text: "Vazgeç", style: "cancel" },
        { text: "Giriş Yap", onPress: () => router.push('/giris' as any) }
      ]);
    } else { action(); }
  };

  // Sosyal Medya Linklerini Açma
  const openLink = (url: string, type: 'ig' | 'git') => {
    if (!url) return;
    const fullUrl = type === 'ig' 
      ? `https://instagram.com/${url.replace('@', '')}` 
      : (url.includes('github.com') ? url : `https://github.com/${url}`);
    Linking.openURL(fullUrl).catch(() => Alert.alert("Hata", "Link açılamadı."));
  };

  if (loading) return <View style={styles.center}><ActivityIndicator color={theme.primary} size="large" /></View>;

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#08051a' : '#f8f9fa' }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="light-content" />
      
      <TouchableOpacity onPress={() => router.back()} style={[s.floatingBackBtn, { top: Platform.OS === 'ios' ? 50 : 30 }]}>
        <Ionicons name="chevron-back" size={28} color="#fff" />
      </TouchableOpacity>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 60 }}>
        
        <LinearGradient colors={isDark ? ['#1e1372', '#08051a'] : [theme.primary, '#6c5ce7']} style={styles.headerGradient}>
          <View style={[s.uniBadge, {marginTop: 20}]}>
            <Text style={s.uniBadgeText}>
              {isGuest ? "🎓 MİSAFİR ÖĞRENCİ" : (userData?.university || "ÜNİVERSİTELİ")}
            </Text>
          </View>

          <View style={styles.avatarContainer}>
            <Image 
              source={{ uri: userData?.photoURL || `https://ui-avatars.com/api/?name=${userData?.displayName || 'G'}&background=random` }} 
              style={styles.avatar} 
            />
            <View style={styles.levelBadge}>
              <View style={styles.levelBadgeInner}>
                <Text style={styles.levelText}>{"SEVİYE "}{isGuest ? "0" : (userData?.level || 1)}</Text>
              </View>
            </View>
          </View>

          <Text style={styles.userName}>{isGuest ? "Genç Kullanıcı" : (userData?.displayName || 'Kullanıcı')}</Text>
          <Text style={styles.userStatus}>{isGuest ? "Samsun'u keşfetmeye hazır mısın?" : (userData?.department || 'Öğrenci')}</Text>
        </LinearGradient>

        <View style={styles.statsContainer}>
          <StatBox val={isGuest ? "-" : (userData?.activeAdsCount || 0)} lab="İlan" theme={theme} />
          <View style={styles.statDivider} />
          <StatBox val={isGuest ? "-" : (userData?.eventCount || 0)} lab="Etkinlik" theme={theme} />
          <View style={styles.statDivider} />
          <StatBox val={isGuest ? "-" : (userData?.badgeCount || 0)} lab="Rozet" theme={theme} />
        </View>

        {/* 📱 YENİ: SOSYAL MEDYA VE BİYO BÖLÜMÜ (Bento Stil) */}
        {!isGuest && (
          <View style={s.socialSection}>
             <View style={s.bentoRow}>
                <TouchableOpacity style={[s.bentoBox, {backgroundColor: theme.card}]} onPress={() => openLink(userData?.instagram, 'ig')}>
                   <Ionicons name="logo-instagram" size={20} color="#E1306C" />
                   <Text style={[s.bentoText, {color: theme.text}]}>{userData?.instagram ? "Instagram" : "Ekle"}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[s.bentoBox, {backgroundColor: theme.card}]} onPress={() => openLink(userData?.github, 'git')}>
                   <Ionicons name="logo-github" size={20} color={isDark ? "#fff" : "#333"} />
                   <Text style={[s.bentoText, {color: theme.text}]}>{userData?.github ? "GitHub" : "Ekle"}</Text>
                </TouchableOpacity>
             </View>
             
             {userData?.bio && (
               <View style={[s.bioBox, {backgroundColor: theme.card}]}>
                  <Text style={[s.bioLabel, {color: theme.primary}]}>HAKKINDA</Text>
                  <Text style={[s.bioText, {color: theme.text}]}>{userData.bio}</Text>
               </View>
             )}
          </View>
        )}

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, {color: theme.text}]}>{"Uygulama Seçenekleri"}</Text>
          <View style={styles.menuGroup}>
            <MenuLink icon="person-outline" title="Profilini Düzenle" color="#3498db" theme={theme} isDark={isDark} onPress={() => guestCheck(() => router.push('/profil' as any))} />
            <MenuLink icon="settings-outline" title="Sistem Ayarları" color="#2ecc71" theme={theme} isDark={isDark} onPress={() => router.push('/ayarlar' as any)} />
            <MenuLink icon="chatbox-ellipses-outline" title="Bize Ulaşın" color="#9b59b6" theme={theme} isDark={isDark} onPress={() => router.push('/geri-bildirim' as any)} />
          </View>
        </View>

        {isGuest ? (
          <TouchableOpacity style={[styles.logoutButton, {backgroundColor: theme.primary, borderColor: theme.primary}]} onPress={() => router.push('/giris' as any)}>
            <Ionicons name="log-in-outline" size={22} color="#fff" />
            <Text style={[styles.logoutText, {color: '#fff'}]}>{"GİRİŞ YAP VEYA KAYIT OL"}</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.logoutButton} onPress={() => signOut(auth).then(() => router.replace('/giris' as any))}>
            <Ionicons name="log-out-outline" size={22} color="#ff4757" />
            <Text style={styles.logoutText}>{"GÜVENLİ ÇIKIŞ"}</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </View>
  );
}

const StatBox = ({ val, lab, theme }: any) => (
  <View style={{alignItems: 'center', flex: 1}}>
    <Text style={{fontSize: 22, fontWeight: '900', color: theme.primary}}>{val}</Text>
    <Text style={{fontSize: 11, color: '#888', fontWeight: '800', marginTop: 4}}>{lab}</Text>
  </View>
);

const MenuLink = ({ icon, title, color, theme, isDark, onPress }: any) => {
  const styles = getHesabimStyles(theme, isDark);
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={[styles.iconWrapper, {backgroundColor: color + '15'}]}><Ionicons name={icon} size={22} color={color} /></View>
      <Text style={[styles.menuItemText, {color: theme.text}]}>{title}</Text>
      <Ionicons name="chevron-forward" size={18} color="#ccc" />
    </TouchableOpacity>
  );
};

const s = StyleSheet.create({
  floatingBackBtn: { position: 'absolute', left: 20, zIndex: 10, padding: 10, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 15 },
  uniBadge: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 15, paddingVertical: 6, borderRadius: 20, marginBottom: 15, borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)', alignSelf: 'center' },
  uniBadgeText: { color: '#fff', fontSize: 11, fontWeight: '900', letterSpacing: 1 } as TextStyle,
  socialSection: { paddingHorizontal: 25, marginTop: 15 },
  bentoRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  bentoBox: { flex: 0.48, padding: 15, borderRadius: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(0,0,0,0.03)' },
  bentoText: { marginLeft: 8, fontWeight: '700', fontSize: 13 },
  bioBox: { padding: 20, borderRadius: 25, borderWidth: 1, borderColor: 'rgba(0,0,0,0.03)' },
  bioLabel: { fontSize: 9, fontWeight: '900', letterSpacing: 1, marginBottom: 5 },
  bioText: { fontSize: 14, lineHeight: 20, fontWeight: '500' }
});