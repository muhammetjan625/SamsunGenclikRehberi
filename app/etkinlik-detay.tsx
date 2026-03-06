import React, { useState } from 'react';
import { 
  View, 
  Text, 
  Image, 
  ScrollView, 
  TouchableOpacity, 
  StatusBar, 
  Linking, 
  Dimensions, 
  Modal, 
  Share, 
  Alert, 
  Platform, 
  StyleSheet 
} from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';
import { auth } from '../firebaseConfig'; // Kullanıcı kontrolü için eklendi

const { width, height } = Dimensions.get('window');

export default function EtkinlikDetay() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const { theme, isDark } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);

  const event = {
      id: params.id?.toString(), // Düzenleme için ID gerekli
      title: params.title?.toString() || "Etkinlik",
      image: params.image?.toString() || "https://via.placeholder.com/400x300",
      date: params.date?.toString() || "Tarih Belirtilmemiş",
      loc: params.loc?.toString() || "Konum Yok",
      desc: params.desc?.toString() || "Açıklama girilmemiş.",
      price: params.price?.toString(),
      link: params.link?.toString(),
      phone: params.phone?.toString() || "905000000000",
      ownerId: params.ownerId?.toString() // Etkinliği kimin oluşturduğu
  };

  // Düzenleme Yetkisi Kontrolü (Sahibi mi?)
  const isOwner = auth.currentUser?.uid === event.ownerId;

  const isFree = !event.price || event.price === "0";

  const onShare = async () => {
    try {
      await Share.share({
        message: `${event.title} etkinliği! \nTarih: ${event.date}\nDetaylar Samsun Gençlik Rehberi'nde!`,
      });
    } catch (error: any) {
      console.log(error.message);
    }
  };

  const openWhatsApp = () => {
    const url = `whatsapp://send?phone=${event.phone}&text=${encodeURIComponent(event.title + " hakkında bilgi alabilir miyim?")}`;
    Linking.canOpenURL(url).then(supported => {
      if (supported) Linking.openURL(url);
      else Alert.alert("Hata", "WhatsApp yüklü değil.");
    });
  };

  return (
    <View style={{ flex: 1, backgroundColor: isDark ? '#0f0c29' : '#f8f9fa' }}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="light-content" />
      
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        {/* --- ÜST GÖRSEL ALANI --- */}
        <View style={{ position: 'relative' }}>
            <TouchableOpacity activeOpacity={0.9} onPress={() => setModalVisible(true)}>
                <Image source={{ uri: event.image }} style={{ width: width, height: 400, resizeMode: 'cover' }} />
                <LinearGradient colors={['rgba(0,0,0,0.4)', 'transparent', isDark ? '#0f0c29' : '#f8f9fa']} style={StyleSheet.absoluteFill} />
            </TouchableOpacity>
            
            <TouchableOpacity onPress={() => router.back()} style={localStyles.topBtnLeft}>
                <Ionicons name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>

            <View style={{ position: 'absolute', top: 50, right: 20, flexDirection: 'row', gap: 10 }}>
                {/* 🔥 SAHİBİNE ÖZEL DÜZENLE BUTONU */}
                {isOwner && (
                    <TouchableOpacity 
                        onPress={() => router.push({ pathname: '/etkinlik-ekle', params: { ...params, mode: 'edit' } })} 
                        style={[localStyles.topBtnBase, { backgroundColor: theme.primary }]}
                    >
                        <Ionicons name="create" size={22} color="#fff" />
                    </TouchableOpacity>
                )}

                <TouchableOpacity onPress={onShare} style={localStyles.topBtnBase}>
                    <Ionicons name="share-social" size={22} color="#fff" />
                </TouchableOpacity>
            </View>
        </View>

        <View style={{ padding: 25, marginTop: -30, backgroundColor: isDark ? '#0f0c29' : '#f8f9fa', borderTopLeftRadius: 30, borderTopRightRadius: 30 }}>
            <Text style={{ color: theme.primary, fontWeight: 'bold', fontSize: 13, letterSpacing: 1 }}>{event.date.toUpperCase()}</Text>
            <Text style={{ fontSize: 28, fontWeight: '900', color: theme.text, marginVertical: 12 }}>{event.title}</Text>
            
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
                <View style={{ backgroundColor: '#ff475720', padding: 8, borderRadius: 10, marginRight: 10 }}>
                    <Ionicons name="location" size={18} color="#ff4757" />
                </View>
                <Text style={{ color: theme.subText, fontSize: 16, fontWeight: '600' }}>{event.loc}</Text>
            </View>

            <View style={[localStyles.priceCard, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#fff', borderColor: theme.border }]}>
                <View>
                    <Text style={{ color: theme.subText, fontSize: 12, fontWeight: '700' }}>BİLET / GİRİŞ</Text>
                    <Text style={{ fontSize: 24, fontWeight: 'bold', color: isFree ? '#2ed573' : theme.text, marginTop: 4 }}>
                        {isFree ? "Ücretsiz" : `${event.price} ₺`}
                    </Text>
                </View>
                <View style={{ backgroundColor: theme.primary + '20', padding: 12, borderRadius: 15 }}>
                    <Ionicons name="ticket" size={28} color={theme.primary} />
                </View>
            </View>

            <Text style={{ fontSize: 18, fontWeight: 'bold', color: theme.text, marginBottom: 12 }}>Etkinlik Detayı</Text>
            <Text style={{ fontSize: 15, color: theme.text, lineHeight: 26, opacity: 0.8 }}>{event.desc}</Text>
        </View>
      </ScrollView>

      <View style={[localStyles.bottomBar, { backgroundColor: isDark ? '#1a1a2e' : '#fff', borderColor: theme.border }]}>
          <TouchableOpacity onPress={openWhatsApp} style={localStyles.whatsappBtn}>
              <Ionicons name="logo-whatsapp" size={30} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={() => event.link && Linking.openURL(event.link)} 
            style={[localStyles.mainBtn, { backgroundColor: theme.primary }]}
          >
              <Text style={{ color: '#fff', fontSize: 16, fontWeight: 'bold' }}>
                  {isFree ? "Ücretsiz Katıl" : "Bilet Al / Kayıt Ol"}
              </Text>
          </TouchableOpacity>
      </View>

      {/* 🖼️ RESİM MODAL (TAM EKRAN VE ÖLÇEKLİ) */}
      <Modal visible={modalVisible} transparent={true} animationType="fade" statusBarTranslucent>
          <View style={localStyles.fullImageOverlay}>
              <TouchableOpacity 
                style={localStyles.closeModalBtn} 
                onPress={() => setModalVisible(false)}
              >
                  <Ionicons name="close-circle" size={45} color="#fff" />
              </TouchableOpacity>
              
              <Image 
                source={{ uri: event.image }} 
                style={localStyles.fullImage} 
                resizeMode="contain" 
              />
          </View>
      </Modal>
    </View>
  );
}

const localStyles = StyleSheet.create({
    topBtnBase: { backgroundColor: 'rgba(0,0,0,0.5)', padding: 12, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
    topBtnLeft: { position: 'absolute', top: 50, left: 20, backgroundColor: 'rgba(0,0,0,0.5)', padding: 12, borderRadius: 20 },
    priceCard: { padding: 20, borderRadius: 25, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30, borderWidth: 1 },
    bottomBar: { 
        position: 'absolute', 
        bottom: 0, 
        left: 0, 
        right: 0, 
        padding: 20, 
        paddingBottom: Platform.OS === 'ios' ? 40 : 25, 
        borderTopWidth: 1, 
        flexDirection: 'row', 
        gap: 15,
        elevation: 20
    },
    whatsappBtn: { backgroundColor: '#25D366', width: 65, height: 65, borderRadius: 20, justifyContent: 'center', alignItems: 'center', elevation: 5 },
    mainBtn: { flex: 1, borderRadius: 20, justifyContent: 'center', alignItems: 'center', elevation: 5 },
    
    // MODAL STİLLERİ
    fullImageOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.95)', justifyContent: 'center', alignItems: 'center' },
    fullImage: { width: width, height: height, zIndex: 1 },
    closeModalBtn: { position: 'absolute', top: 60, right: 30, zIndex: 10 }
});