import React, { useState, useEffect } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, ScrollView, 
  StyleSheet, Alert, ActivityIndicator, StatusBar, Image, Switch, FlatList, Dimensions 
} from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import { db, auth } from '../firebaseConfig';
import { collection, addDoc, updateDoc, doc, query, where, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { useTheme } from '../context/ThemeContext';

export default function EtkinlikYonetimi() {
  const router = useRouter();
  const { theme, isDark } = useTheme();
  
  const [loading, setLoading] = useState(false);
  const [myEvents, setMyEvents] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);

  // Form State'leri
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [image, setImage] = useState<string | null>(null);
  const [isPublished, setIsPublished] = useState<boolean>(true); // TypeScript hatasını önlemek için boolean tipini belirttik
  
  const [form, setForm] = useState({
    title: '',
    desc: '',
    loc: '',
    date: '',
    price: '',
    link: ''
  });

  useEffect(() => {
    if (!auth.currentUser) return;
    const q = query(collection(db, "etkinlikler"), where("ownerId", "==", auth.currentUser.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const events = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setMyEvents(events);
    });
    return () => unsubscribe();
  }, []);

  // 📸 9:16 Kırpma Sıkıntısını Çözen Seçim Fonksiyonu
  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert("İzin Gerekli", "Galeri izni olmadan devam edemeyiz kanka.");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: false, // 🚀 KRİTİK: true yaparsan resim kesilir, false yaparsan afişi tam boy alır.
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSave = async () => {
    if (!form.title.trim() || !form.loc.trim()) {
      Alert.alert("Eksik Bilgi", "Başlık ve Konum alanlarını boş bırakma.");
      return;
    }

    setLoading(true);
    try {
      const eventData = {
        ...form,
        image,
        published: isPublished,
        updatedAt: serverTimestamp(),
      };

      if (isEditMode && currentId) {
        await updateDoc(doc(db, "etkinlikler", currentId), eventData);
        Alert.alert("Başarılı", "Etkinlik güncellendi! ✨");
      } else {
        await addDoc(collection(db, "etkinlikler"), {
          ...eventData,
          ownerId: auth.currentUser?.uid,
          ownerName: auth.currentUser?.displayName,
          createdAt: serverTimestamp(),
          participants: []
        });
        Alert.alert("Başarılı", "Yeni etkinliğin paylaşıldı! 🚀");
      }
      resetForm();
    } catch (err) {
      console.error(err);
      Alert.alert("Hata", "Veritabanı bağlantısında veya yetkilerde bir sıkıntı oluştu.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setForm({ title: '', desc: '', loc: '', date: '', price: '', link: '' });
    setImage(null);
    setCurrentId(null);
    setIsEditMode(false);
    setShowForm(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: isDark ? "#0f0c29" : "#f8f9fa" }}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <View style={s.header}>
        <TouchableOpacity onPress={() => router.back()}><Ionicons name="arrow-back" size={28} color={theme.text} /></TouchableOpacity>
        <Text style={[s.headerTitle, { color: theme.text }]}>Etkinlik Yönetimi</Text>
        <TouchableOpacity onPress={() => { isEditMode ? resetForm() : setShowForm(!showForm) }}>
          <Ionicons name={showForm ? "close-circle" : "add-circle"} size={32} color={theme.primary} />
        </TouchableOpacity>
      </View>

      {showForm ? (
        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
          <View style={{ padding: 20 }}>
            {/* 📸 TAM BOY AFİŞ GÖSTERİMİ */}
            <TouchableOpacity 
              style={[s.imageUpload, { backgroundColor: isDark ? "#1e1e1e" : "#eee", height: image ? 450 : 180 }]} 
              onPress={pickImage}
            >
              {image ? (
                <Image source={{ uri: image }} style={s.previewImage} resizeMode="contain" />
              ) : (
                <View style={{ alignItems: 'center' }}>
                  <Ionicons name="camera-outline" size={40} color={theme.primary} />
                  <Text style={{ color: '#888', marginTop: 10, fontWeight: '700' }}>Kapak Fotoğrafı Seç (Tam Boy)</Text>
                </View>
              )}
            </TouchableOpacity>

            <InputLabel label="ETKİNLİK BAŞLIĞI *" />
            <TextInput style={[s.input, { color: theme.text, backgroundColor: isDark ? "#1e1e1e" : "#fff" }]} value={form.title} onChangeText={(t) => setForm({...form, title: t})} placeholder="Başlık..." placeholderTextColor="#666" />

            <View style={{ flexDirection: 'row', gap: 15, marginTop: 15 }}>
              <View style={{ flex: 1 }}>
                <InputLabel label="TARİH *" />
                <TextInput style={[s.input, { color: theme.text, backgroundColor: isDark ? "#1e1e1e" : "#fff" }]} value={form.date} onChangeText={(t) => setForm({...form, date: t})} placeholder="Çarşamba" placeholderTextColor="#666" />
              </View>
              <View style={{ flex: 0.6 }}>
                <InputLabel label="ÜCRET" />
                <TextInput style={[s.input, { color: theme.text, backgroundColor: isDark ? "#1e1e1e" : "#fff" }]} value={form.price} onChangeText={(t) => setForm({...form, price: t})} placeholder="0" keyboardType="numeric" placeholderTextColor="#666" />
              </View>
            </View>

            <InputLabel label="KONUM *" style={{ marginTop: 15 }} />
            <TextInput style={[s.input, { color: theme.text, backgroundColor: isDark ? "#1e1e1e" : "#fff" }]} value={form.loc} onChangeText={(t) => setForm({...form, loc: t})} placeholder="Konum..." placeholderTextColor="#666" />

            <InputLabel label="AÇIKLAMA" style={{ marginTop: 15 }} />
            <TextInput style={[s.input, s.textArea, { color: theme.text, backgroundColor: isDark ? "#1e1e1e" : "#fff" }]} value={form.desc} onChangeText={(t) => setForm({...form, desc: t})} placeholder="Detaylar..." multiline placeholderTextColor="#666" />

            <View style={s.switchRow}>
                <Text style={{ color: theme.text, fontWeight: '700' }}>Hemen Yayınla</Text>
                <Switch 
                  value={isPublished} 
                  onValueChange={(val: boolean) => setIsPublished(val)} // 🚀 Switch hatasını çözen kısım
                  trackColor={{ false: "#767577", true: theme.primary }} 
                />
            </View>

            <TouchableOpacity onPress={handleSave} disabled={loading} style={s.saveBtn}>
              <LinearGradient colors={[theme.primary, '#a29bfe']} style={s.gradient}>
                {loading ? <ActivityIndicator color="#fff" /> : <Text style={s.saveBtnText}>{isEditMode ? "DEĞİŞİKLİKLERİ KAYDET" : "ETKİNLİĞİ YAYINLA"}</Text>}
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </ScrollView>
      ) : (
        <FlatList 
          data={myEvents}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => { setIsEditMode(true); setCurrentId(item.id); setForm(item); setImage(item.image); setShowForm(true); }} style={[s.eventCard, { backgroundColor: isDark ? "#1e1e1e" : "#fff" }]}>
              <Image source={{ uri: item.image }} style={s.cardImage} resizeMode="cover" />
              <View style={{ flex: 1, marginLeft: 15 }}>
                <Text style={{ color: theme.text, fontWeight: 'bold' }}>{item.title}</Text>
                <Text style={{ color: '#888', fontSize: 12 }}>{item.date}</Text>
              </View>
              <Ionicons name="create-outline" size={24} color={theme.primary} />
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const InputLabel = ({ label, style }: any) => (
    <Text style={[{ fontSize: 10, fontWeight: '900', color: '#8E8E93', marginBottom: 8, letterSpacing: 1 }, style]}>{label}</Text>
);

const s = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 60 },
  headerTitle: { fontSize: 22, fontWeight: '900' },
  imageUpload: { width: '100%', borderRadius: 20, borderStyle: 'dashed', borderWidth: 1, borderColor: '#888', justifyContent: 'center', alignItems: 'center', marginBottom: 20, overflow: 'hidden' },
  previewImage: { width: '100%', height: '100%', backgroundColor: '#000' },
  input: { padding: 16, borderRadius: 15, fontSize: 15 },
  textArea: { height: 100, textAlignVertical: 'top' },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15, borderRadius: 15, marginTop: 20, backgroundColor: 'rgba(255,255,255,0.05)' },
  saveBtn: { borderRadius: 18, overflow: 'hidden', marginTop: 30, marginBottom: 50 },
  gradient: { padding: 18, alignItems: 'center' },
  saveBtnText: { color: '#fff', fontWeight: '900' },
  eventCard: { flexDirection: 'row', padding: 15, borderRadius: 15, marginHorizontal: 20, marginBottom: 15, alignItems: 'center' },
  cardImage: { width: 60, height: 60, borderRadius: 12 }
});