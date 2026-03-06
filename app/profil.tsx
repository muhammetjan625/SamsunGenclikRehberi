import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, TextInput, Alert, ActivityIndicator, StyleSheet, Platform, StatusBar } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker'; // Resim seçme kütüphanesi
import { auth, db } from '../firebaseConfig';
import { doc, onSnapshot, updateDoc } from 'firebase/firestore';
import { useTheme } from '../context/ThemeContext';
import { getHesabimStyles } from '../styles/hesabimStyles';

export default function Profil() {
  const router = useRouter();
  const { theme, isDark } = useTheme();
  const styles = getHesabimStyles(theme, isDark);
  
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  // Form State'leri (Zenginleştirilmiş)
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [department, setDepartment] = useState('');
  const [phone, setPhone] = useState('');
  const [github, setGithub] = useState('');
  const [instagram, setInstagram] = useState('');
  const [userData, setUserData] = useState<any>(null);

  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      const unsub = onSnapshot(doc(db, "users", user.uid), (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data();
          setUserData(data);
          setDisplayName(data.displayName || '');
          setBio(data.bio || '');
          setDepartment(data.department || '');
          setPhone(data.phone || '');
          setGithub(data.github || '');
          setInstagram(data.instagram || '');
        }
        setFetching(false);
      });
      return () => unsub();
    }
  }, []);

  // 📸 RESİM DEĞİŞTİRME FONKSİYONU
  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert("İzin Gerekli", "Galeriye erişmek için izin vermelisin.");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.5,
    });

    if (!result.canceled) {
      setLoading(true);
      try {
        const user = auth.currentUser;
        if (user) {
          // Normalde burada Firebase Storage'a yükleyip URL almalısın 
          // Şimdilik Base64 veya direkt seçilen URI'yi Firestore'a yazıyoruz
          await updateDoc(doc(db, "users", user.uid), {
            photoURL: result.assets[0].uri
          });
          Alert.alert("Harika! ✅", "Profil resmin güncellendi.");
        }
      } catch (e) {
        Alert.alert("Hata", "Resim güncellenemedi.");
      } finally {
        setLoading(false);
      }
    }
  };

  const handleUpdate = async () => {
    const user = auth.currentUser;
    if (!user) return;
    setLoading(true);
    try {
      await updateDoc(doc(db, "users", user.uid), {
        displayName,
        bio,
        department,
        phone,
        github,
        instagram,
        updatedAt: new Date()
      });
      Alert.alert("Süper! 🔥", "Tüm bilgiler başarıyla güncellendi.");
    } catch (error) {
      Alert.alert("Hata", "Veriler kaydedilemedi.");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <View style={styles.center}><ActivityIndicator color={theme.primary} size="large" /></View>;

  return (
    <View style={[styles.container, { backgroundColor: isDark ? '#08051a' : '#f8f9fa' }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      <View style={[s.customHeader, { paddingTop: Platform.OS === 'ios' ? 60 : 40 }]}>
        <TouchableOpacity onPress={() => router.back()} style={[s.backBtn, { backgroundColor: theme.card }]}>
          <Ionicons name="chevron-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[s.headerTitle, { color: theme.text }]}>{"Kimliğimi Düzenle"}</Text>
        <TouchableOpacity onPress={handleUpdate} disabled={loading}>
          {loading ? <ActivityIndicator size="small" color={theme.primary} /> : <Text style={[s.saveText, { color: theme.primary }]}>{"KAYDET"}</Text>}
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* 📸 AVATAR EDİTÖRÜ */}
        <View style={s.avatarSection}>
          <TouchableOpacity onPress={pickImage} style={s.imageWrapper}>
            <Image 
              source={{ uri: userData?.photoURL || `https://ui-avatars.com/api/?name=${displayName || 'G'}&background=random` }} 
              style={s.avatar} 
            />
            <View style={[s.cameraBtn, {backgroundColor: theme.primary}]}>
              <Ionicons name="camera" size={18} color="#fff" />
            </View>
          </TouchableOpacity>
          <Text style={[s.infoText, {color: theme.subText}]}>{"Fotoğrafı değiştirmek için dokun"}</Text>
        </View>

        <View style={styles.section}>
          {/* 🎓 AKADEMİK BİLGİLER */}
          <Text style={[s.subTitle, { color: theme.text }]}>{"AKADEMİK BİLGİLER"}</Text>
          <EditBox label="AD SOYAD" icon="person-outline" value={displayName} onChange={setDisplayName} theme={theme} />
          <EditBox label="BÖLÜM / SINIF" icon="school-outline" value={department} onChange={setDepartment} theme={theme} placeholder="Örn: Hukuk, 3. Sınıf" />
          
          {/* 📞 İLETİŞİM */}
          <Text style={[s.subTitle, { color: theme.text, marginTop: 20 }]}>{"İLETİŞİM VE SOSYAL"}</Text>
          <View style={s.bentoRow}>
             <SmallEditBox label="TEL" icon="call-outline" value={phone} onChange={setPhone} theme={theme} placeholder="05XX" keyboard="phone-pad" />
             <SmallEditBox label="GİTHUB" icon="logo-github" value={github} onChange={setGithub} theme={theme} placeholder="Kullanıcı adı" />
          </View>
          <EditBox label="INSTAGRAM" icon="logo-instagram" value={instagram} onChange={setInstagram} theme={theme} placeholder="@kullaniciadi" />

          {/* ✍️ BİYO */}
          <Text style={[s.subTitle, { color: theme.text, marginTop: 20 }]}>{"HAKKINDA"}</Text>
          <EditBox label="KENDİNDEN BAHSET" icon="happy-outline" value={bio} onChange={setBio} theme={theme} multiline />
        </View>

      </ScrollView>
    </View>
  );
}

// 🧩 ZENGİNLEŞTİRİLMİŞ INPUT BİLEŞENLERİ
const EditBox = ({ label, icon, value, onChange, theme, placeholder, multiline }: any) => (
  <View style={[s.inputGroup, { backgroundColor: theme.card }]}>
    <View style={s.labelRow}>
      <Ionicons name={icon} size={14} color={theme.primary} />
      <Text style={s.inputLabel}>{label}</Text>
    </View>
    <TextInput
      style={[s.input, { color: theme.text, height: multiline ? 80 : 40 }]}
      value={value}
      onChangeText={onChange}
      placeholder={placeholder || "Bilgi girin..."}
      placeholderTextColor="#888"
      multiline={multiline}
    />
  </View>
);

const SmallEditBox = ({ label, icon, value, onChange, theme, placeholder, keyboard }: any) => (
  <View style={[s.inputGroup, { backgroundColor: theme.card, flex: 1, marginRight: 5 }]}>
    <View style={s.labelRow}>
      <Ionicons name={icon} size={12} color={theme.primary} />
      <Text style={[s.inputLabel, {fontSize: 8}]}>{label}</Text>
    </View>
    <TextInput
      style={[s.input, { color: theme.text, fontSize: 13 }]}
      value={value}
      onChangeText={onChange}
      placeholder={placeholder}
      placeholderTextColor="#888"
      keyboardType={keyboard || "default"}
    />
  </View>
);

const s = StyleSheet.create({
  customHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingBottom: 20 },
  backBtn: { width: 42, height: 42, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: 17, fontWeight: '900', letterSpacing: -0.5 },
  saveText: { fontSize: 14, fontWeight: '900', letterSpacing: 1 },
  avatarSection: { alignItems: 'center', marginVertical: 20 },
  imageWrapper: { position: 'relative', elevation: 15, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 15 },
  avatar: { width: 120, height: 120, borderRadius: 35, borderWidth: 4, borderColor: '#fff' }, // Kare-yuvarlak arası modern avatar
  cameraBtn: { position: 'absolute', bottom: -5, right: -5, width: 38, height: 38, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 3, borderColor: '#fff' },
  infoText: { fontSize: 11, marginTop: 12, fontWeight: '700', opacity: 0.6 },
  subTitle: { fontSize: 11, fontWeight: '900', marginBottom: 12, marginLeft: 10, letterSpacing: 1, opacity: 0.8 },
  inputGroup: { padding: 14, borderRadius: 24, borderWidth: 1, borderColor: 'rgba(0,0,0,0.03)', marginBottom: 10 },
  labelRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  inputLabel: { fontSize: 9, fontWeight: '800', color: '#888', marginLeft: 6, letterSpacing: 0.5 },
  input: { fontSize: 15, fontWeight: '700', paddingVertical: 2 },
  bentoRow: { flexDirection: 'row', justifyContent: 'space-between' }
});