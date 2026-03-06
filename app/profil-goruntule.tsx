import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Image, ActivityIndicator, TouchableOpacity, Alert, StyleSheet } from 'react-native'; // Alert eklendi
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { db } from '../firebaseConfig';
import { doc, getDoc } from 'firebase/firestore';
import { useTheme } from '../context/ThemeContext';
import { getHesabimStyles } from '../styles/hesabimStyles';
import { LinearGradient } from 'expo-linear-gradient';

export default function ProfilGoruntule() {
  const { userId } = useLocalSearchParams();
  const { theme, isDark } = useTheme();
  const router = useRouter();
  
  // Stil isimlendirmeleri hesabimStyles.ts ile uyumlu hale getirildi
  const styles = getHesabimStyles(theme, isDark); 
  
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const docSnap = await getDoc(doc(db, "users", userId as string));
        if (docSnap.exists()) setProfile(docSnap.data());
      } catch (error) {
        console.error("Profil çekme hatası:", error);
      } finally {
        setLoading(false);
      }
    };
    if (userId) fetchProfile();
  }, [userId]);

  if (loading) return <View style={{flex:1, justifyContent:'center', alignItems:'center', backgroundColor: theme.background}}><ActivityIndicator size="large" color={theme.primary} /></View>;

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* topSection yerine headerGradient kullanıldı */}
        <LinearGradient colors={isDark ? ['#1e1372', '#08051a'] : [theme.primary, '#6c5ce7']} style={styles.headerGradient}>
          <TouchableOpacity onPress={() => router.back()} style={{position:'absolute', top: 50, left: 20, zIndex: 10}}>
            <Ionicons name="chevron-back" size={28} color="#fff" />
          </TouchableOpacity>
          
          <View style={styles.avatarContainer}>
            <Image source={{ uri: profile?.photoURL || 'https://ui-avatars.com/api/?name=' + (profile?.displayName || 'G') }} style={styles.avatar} />
          </View>
          
          <View style={{flexDirection:'row', alignItems:'center', marginTop: 15}}>
            <Text style={styles.userName}>{profile?.displayName}</Text>
            {profile?.isVerified && <Ionicons name="checkmark-circle" size={20} color={theme.primary} style={{marginLeft:5}} />}
          </View>
          <Text style={styles.userStatus}>{profile?.university || "Samsun Gençliği"}</Text>
        </LinearGradient>

        {/* infoSection yerine section kullanıldı */}
        <View style={[styles.section, { marginTop: 20 }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Akademik Kimlik</Text>
          <InfoBox icon="school-outline" label="Üniversite" value={profile?.university || "Belirtilmemiş"} theme={theme} />
          <InfoBox icon="briefcase-outline" label="Görev" value={profile?.email === 'sokrates.ts0@gmail.com' ? "Samsun Spirit Yöneticisi" : "Öğrenci"} theme={theme} />
          <InfoBox icon="logo-github" label="GitHub" value={profile?.github || "Belirtilmemiş"} theme={theme} />
        </View>

        <View style={{padding: 25}}>
            {/* mainSaveBtn yerine genel TouchableOpacity kullanıldı */}
            <TouchableOpacity 
                style={[s.messageBtn, {backgroundColor: theme.primary}]} 
                onPress={() => Alert.alert("Bilgi", "Bu kullanıcıyla mesajlaşma çok yakında!")}
            >
                <Ionicons name="chatbubble-ellipses" size={20} color="#fff" style={{marginRight: 10}} />
                <Text style={{color:'#fff', fontWeight:'900', fontSize: 16}}>MESAJ GÖNDER</Text>
            </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const InfoBox = ({ icon, label, value, theme }: any) => (
    <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12, backgroundColor: theme.card, padding: 18, borderRadius: 20, borderWidth: 1, borderColor: 'rgba(0,0,0,0.05)' }}>
      <Ionicons name={icon} size={22} color={theme.primary} />
      <View style={{ marginLeft: 15 }}>
        <Text style={{ fontSize: 10, color: '#888', fontWeight:'800', textTransform: 'uppercase' }}>{label}</Text>
        <Text style={{ fontSize: 15, fontWeight: '700', color: theme.text }}>{value}</Text>
      </View>
    </View>
);

const s = StyleSheet.create({
    messageBtn: {
        flexDirection: 'row',
        height: 60,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 10
    }
});