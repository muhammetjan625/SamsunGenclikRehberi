import React, { useState } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, ScrollView, 
  ActivityIndicator, Alert, Image, StyleSheet, KeyboardAvoidingView, Platform 
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../firebaseConfig';
import { useTheme } from '../context/ThemeContext';

export default function FirsatEkle() {
  const router = useRouter();
  const { theme, isDark } = useTheme();
  
  // State Yönetimi
  const [baslik, setBaslik] = useState('');
  const [indirim, setIndirim] = useState(''); // Örn: %30
  const [aciklama, setAciklama] = useState('');
  const [konum, setKonum] = useState('Atakum / Samsun');
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // 📸 Galeri'den Resim Seçme
  const resimSec = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert("Hata", "Galeri izni vermen lazım patron.");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.5,
      base64: true,
    });

    if (!result.canceled) {
      setImage(`data:image/jpeg;base64,${result.assets[0].base64}`);
    }
  };

  // 🚀 Fırsatı Yayına Al
  const firsatYayinla = async () => {
    if (!baslik || !indirim || !image) {
      Alert.alert("Eksik Bilgi", "Başlık, indirim oranı ve görsel şart!");
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, "firsatlar"), {
        title: baslik,
        discount: indirim,
        desc: aciklama,
        location: konum,
        image: image,
        createdAt: serverTimestamp(),
        adminMail: auth.currentUser?.email
      });

      Alert.alert("Başarılı", "Fırsat radarda yerini aldı patron! 🚀");
      router.back();
    } catch (e) {
      Alert.alert("Hata", "Veritabanına bağlanırken bir sorun çıktı.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={[styles.container, { backgroundColor: isDark ? '#0f0c29' : '#f8f9fa' }]}
    >
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 25 }}>
        
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="close" size={30} color={isDark ? '#fff' : '#000'} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: isDark ? '#fff' : '#000' }]}>Yeni Fırsat Ekle</Text>
          <View style={{ width: 30 }} />
        </View>

        {/* Görsel Seçme Alanı */}
        <TouchableOpacity style={[styles.imageArea, { backgroundColor: isDark ? '#1e1e3a' : '#eee' }]} onPress={resimSec}>
          {image ? (
            <Image source={{ uri: image }} style={styles.previewImage} />
          ) : (
            <View style={{ alignItems: 'center' }}>
              <Ionicons name="camera" size={40} color={theme.primary} />
              <Text style={{ color: theme.primary, marginTop: 10, fontWeight: 'bold' }}>Görsel Seç</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Form Alanları */}
        <TextInput 
          placeholder="İşletme Adı / Başlık" 
          placeholderTextColor="#888" 
          style={[styles.input, { color: isDark ? '#fff' : '#000' }]}
          onChangeText={setBaslik}
        />

        <TextInput 
          placeholder="İndirim Oranı (Örn: %20 veya Ücretsiz)" 
          placeholderTextColor="#888" 
          style={[styles.input, { color: isDark ? '#fff' : '#000' }]}
          onChangeText={setIndirim}
        />

        <TextInput 
          placeholder="Konum (Örn: İlkadım / Samsun)" 
          placeholderTextColor="#888" 
          style={[styles.input, { color: isDark ? '#fff' : '#000' }]}
          value={konum}
          onChangeText={setKonum}
        />

        <TextInput 
          placeholder="Kampanya Detayı" 
          placeholderTextColor="#888" 
          multiline
          numberOfLines={4}
          style={[styles.input, { height: 100, textAlignVertical: 'top', color: isDark ? '#fff' : '#000' }]}
          onChangeText={setAciklama}
        />

        <TouchableOpacity 
          style={[styles.submitBtn, { backgroundColor: theme.primary }]} 
          onPress={firsatYayinla}
          disabled={loading}
        >
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.submitBtnText}>YAYINA AL</Text>}
        </TouchableOpacity>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 40, marginBottom: 30 },
  headerTitle: { fontSize: 20, fontWeight: '900' },
  imageArea: { width: '100%', height: 200, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginBottom: 25, overflow: 'hidden' },
  previewImage: { width: '100%', height: '100%' },
  input: { backgroundColor: 'rgba(128,128,128,0.1)', borderRadius: 15, padding: 18, fontSize: 16, marginBottom: 15 },
  submitBtn: { padding: 20, borderRadius: 20, alignItems: 'center', marginTop: 10, elevation: 5 },
  submitBtnText: { color: '#fff', fontSize: 18, fontWeight: 'bold', letterSpacing: 1 }
});