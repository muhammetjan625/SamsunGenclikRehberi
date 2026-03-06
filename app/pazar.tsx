import React, { useState, useEffect, useCallback } from 'react';
import { 
  View, Text, FlatList, TouchableOpacity, Image, Modal, 
  TextInput, Alert, ActivityIndicator, KeyboardAvoidingView, 
  Platform, ScrollView, StyleSheet, Dimensions 
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp } from 'firebase/firestore';
import { db, auth } from '../firebaseConfig';
import { useRouter } from 'expo-router';
import { useTheme } from '../context/ThemeContext';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function PazarPlatinum() {
  const { theme, isDark } = useTheme();
  const router = useRouter();
  
  // --- STATE YÖNETİMİ ---
  const [ilanlar, setIlanlar] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [uploading, setUploading] = useState(false);

  // Form State'leri
  const [baslik, setBaslik] = useState('');
  const [fiyat, setFiyat] = useState('');
  const [aciklama, setAciklama] = useState('');
  const [images, setImages] = useState<string[]>([]);

  // 👑 Patron Kontrolü
  const isPatron = auth.currentUser?.email === 'sokrates.ts0@gmail.com';

  useEffect(() => {
    // Sadece onaylı ilanları ve kullanıcının kendi bekleyen ilanlarını getir
    const q = query(collection(db, "market"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snap) => {
      const data = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setIlanlar(data.filter((i: any) => 
        i.status === 'approved' || 
        i.sellerId === auth.currentUser?.uid || 
        isPatron
      ));
      setLoading(false);
    }, (err) => {
      console.log("Pazar Veri Hatası:", err);
      setLoading(false);
    });
    return () => unsub();
  }, [isPatron]);

  // --- FONKSİYONLAR ---
  const handleOpenModal = () => {
    if (!auth.currentUser) {
      Alert.alert(
        "MOMO Güvenlik",
        "Pazarda ilan paylaşmak için giriş yapmanız gerekmektedir.",
        [
          { text: "Giriş Yap", onPress: () => router.push('/hesabim') },
          { text: "Kapat", style: "cancel" }
        ]
      );
      return;
    }
    setModalVisible(true);
  };

  const resimSec = async () => {
    if (images.length >= 5) {
      Alert.alert("Limit", "En fazla 5 resim ekleyebilirsiniz.");
      return;
    }

    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert("İzin Gerekli", "Galeriye erişim izni vermeniz gerekmektedir.");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      selectionLimit: 5 - images.length,
      quality: 0.3,
      base64: true,
    });

    if (!result.canceled) {
      const selected = result.assets.map(asset => `data:image/jpeg;base64,${asset.base64}`);
      setImages(prev => [...prev, ...selected]);
    }
  };

  const ilanEkle = async () => {
    if (!baslik || !fiyat || images.length === 0) {
      Alert.alert("Eksik Bilgi", "Lütfen başlık, fiyat ve en az bir görsel ekleyin.");
      return;
    }

    setUploading(true);
    try {
      await addDoc(collection(db, "market"), {
        title: baslik,
        price: fiyat,
        desc: aciklama,
        images: images,
        thumbnail: images[0],
        sellerId: auth.currentUser?.uid,
        sellerName: auth.currentUser?.displayName || "Samsun Üyesi",
        status: isPatron ? 'approved' : 'pending', 
        createdAt: serverTimestamp(),
      });
      
      Alert.alert(
        "İşlem Başarılı", 
        isPatron 
          ? "İlanınız anında yayına alındı patron! 👑" 
          : "İlanınız sisteme iletildi. Güvenlik kontrollerinin ardından yayına alınacaktır. Lütfen beklemede kalın. ✅"
      );
      
      setModalVisible(false);
      setBaslik(''); setFiyat(''); setAciklama(''); setImages([]);
    } catch (e) {
      Alert.alert("Hata", "Bağlantı sorunu oluştu, lütfen tekrar deneyin.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#0f0c29" }}>
      {/* HEADER */}
      <LinearGradient colors={['#1e1e2f', '#0f0c29']} style={pStyles.header}>
        <Text style={pStyles.headerTitle}>SAMSUN PAZAR</Text>
        <TouchableOpacity style={pStyles.addBtn} onPress={handleOpenModal}>
          <Ionicons name="add-circle" size={38} color="#6c5ce7" />
        </TouchableOpacity>
      </LinearGradient>

      {loading ? (
        <ActivityIndicator size="large" color="#6c5ce7" style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={ilanlar}
          numColumns={2}
          keyExtractor={item => item.id}
          contentContainerStyle={{ padding: 10, paddingBottom: 100 }}
          renderItem={({ item }) => (
            <TouchableOpacity style={pStyles.card}>
              <Image source={{ uri: item.thumbnail || item.images[0] }} style={pStyles.cardImg} />
              {item.images?.length > 1 && (
                <View style={pStyles.imageCountBadge}>
                  <Text style={{color: '#fff', fontSize: 10}}>+{item.images.length - 1}</Text>
                </View>
              )}
              <View style={pStyles.cardInfo}>
                <Text style={pStyles.cardPrice}>{item.price}₺</Text>
                <Text style={pStyles.cardTitle} numberOfLines={1}>{item.title}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}

      {/* MODAL */}
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={pStyles.modalOverlay}>
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={pStyles.modalContent}>
            <View style={pStyles.modalHeader}>
              <Text style={pStyles.modalTitle}>Ürün Bilgileri</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close-circle" size={32} color="#888" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={pStyles.label}>Görseller ({images.length}/5)</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 20 }}>
                <TouchableOpacity style={pStyles.imgPickBtn} onPress={resimSec}>
                  <Ionicons name="camera" size={32} color="#6c5ce7" />
                </TouchableOpacity>
                {images.map((img, idx) => (
                  <View key={idx} style={{ marginRight: 12 }}>
                    <Image source={{ uri: img }} style={pStyles.previewImg} />
                    <TouchableOpacity style={pStyles.imgDelete} onPress={() => setImages(images.filter((_, i) => i !== idx))}>
                      <Ionicons name="close-circle" size={20} color="#ff4757" />
                    </TouchableOpacity>
                  </View>
                ))}
              </ScrollView>

              <TextInput placeholder="İlan Başlığı" placeholderTextColor="#666" style={pStyles.input} onChangeText={setBaslik} value={baslik} />
              <TextInput placeholder="Fiyat (₺)" placeholderTextColor="#666" style={pStyles.input} keyboardType="numeric" onChangeText={setFiyat} value={fiyat} />
              <TextInput placeholder="Açıklama (Opsiyonel)" placeholderTextColor="#666" style={[pStyles.input, { height: 100 }]} multiline onChangeText={setAciklama} value={aciklama} />

              <TouchableOpacity style={pStyles.submitBtn} onPress={ilanEkle} disabled={uploading}>
                {uploading ? <ActivityIndicator color="#fff" /> : <Text style={pStyles.submitBtnText}>ONAYA GÖNDER</Text>}
              </TouchableOpacity>
            </ScrollView>
          </KeyboardAvoidingView>
        </View>
      </Modal>
    </View>
  );
}

const pStyles = StyleSheet.create({
  header: { paddingTop: 60, paddingBottom: 20, paddingHorizontal: 25, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { color: '#fff', fontSize: 24, fontWeight: '900', letterSpacing: 1 },
  addBtn: { shadowColor: '#6c5ce7', shadowOpacity: 0.5, shadowRadius: 10, elevation: 5 },
  card: { flex: 1, margin: 8, borderRadius: 25, backgroundColor: '#1e1e2f', overflow: 'hidden', elevation: 5 },
  cardImg: { width: '100%', height: 160 },
  imageCountBadge: { position: 'absolute', top: 10, right: 10, backgroundColor: 'rgba(0,0,0,0.6)', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 8 },
  cardInfo: { padding: 15 },
  cardPrice: { color: '#6c5ce7', fontSize: 18, fontWeight: 'bold' },
  cardTitle: { color: '#fff', fontSize: 13, marginTop: 4, opacity: 0.8 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.85)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#1e1e2f', borderTopLeftRadius: 40, borderTopRightRadius: 40, padding: 30, maxHeight: '90%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 25 },
  modalTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  label: { color: '#888', marginBottom: 10, fontSize: 12, fontWeight: 'bold' },
  imgPickBtn: { width: 85, height: 85, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.05)', justifyContent: 'center', alignItems: 'center', borderStyle: 'dashed', borderWidth: 1, borderColor: '#6c5ce7', marginRight: 12 },
  previewImg: { width: 85, height: 85, borderRadius: 20 },
  imgDelete: { position: 'absolute', top: -5, right: -5 },
  input: { backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 15, padding: 18, color: '#fff', marginBottom: 15, fontSize: 15 },
  submitBtn: { backgroundColor: '#6c5ce7', padding: 20, borderRadius: 20, alignItems: 'center', marginTop: 10 },
  submitBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16, letterSpacing: 1 }
});