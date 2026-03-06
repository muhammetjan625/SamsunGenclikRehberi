import React, { useState } from 'react';
import { View, Text, ScrollView, Image, FlatList, Dimensions, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function IlanDetay() {
  const item = useLocalSearchParams() as any;
  const router = useRouter();
  const [activeImg, setActiveImg] = useState(0);

  // Resimler dizi değilse (tek resimse) diziye çevir
  const images = Array.isArray(item.images) ? item.images : [item.thumbnail || item.images];

  return (
    <View style={{ flex: 1, backgroundColor: '#0f0c29' }}>
      {/* ÜST RESİM SLIDER */}
      <View style={{ height: 400 }}>
        <FlatList
          data={images}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={(e) => {
            const index = Math.round(e.nativeEvent.contentOffset.x / width);
            setActiveImg(index);
          }}
          renderItem={({ item: img }) => (
            <Image source={{ uri: img }} style={{ width, height: 400, resizeMode: 'cover' }} />
          )}
        />
        {/* GERİ BUTONU */}
        <TouchableOpacity style={s.backBtn} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="#fff" />
        </TouchableOpacity>
        
        {/* SLIDER DOTS */}
        <View style={s.dotsContainer}>
          {images.map((_, i) => (
            <View key={i} style={[s.dot, { opacity: activeImg === i ? 1 : 0.4 }]} />
          ))}
        </View>
      </View>

      <ScrollView style={s.content}>
        <Text style={s.price}>{item.price}₺</Text>
        <Text style={s.title}>{item.title}</Text>
        
        <View style={s.divider} />
        
        <Text style={s.label}>Açıklama</Text>
        <Text style={s.desc}>{item.desc || "Açıklama belirtilmemiş."}</Text>

        <View style={s.sellerCard}>
          <Ionicons name="person-circle" size={40} color="#6c5ce7" />
          <View style={{ marginLeft: 12 }}>
            <Text style={{ color: '#fff', fontWeight: 'bold' }}>{item.sellerName}</Text>
            <Text style={{ color: '#888', fontSize: 12 }}>Satıcı</Text>
          </View>
        </View>

        <TouchableOpacity style={s.contactBtn} onPress={() => Alert.alert("MOMO", "Satıcıya mesaj gönder özelliği yakında!")}>
          <Text style={s.contactText}>SATICIYLA İLETİŞİME GEÇ</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  backBtn: { position: 'absolute', top: 50, left: 20, backgroundColor: 'rgba(0,0,0,0.5)', padding: 10, borderRadius: 20 },
  dotsContainer: { position: 'absolute', bottom: 20, flexDirection: 'row', width: '100%', justifyContent: 'center' },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#fff', marginHorizontal: 4 },
  content: { padding: 25 },
  price: { color: '#6c5ce7', fontSize: 28, fontWeight: '900' },
  title: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginTop: 5 },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.1)', marginVertical: 20 },
  label: { color: '#6c5ce7', fontWeight: 'bold', marginBottom: 10 },
  desc: { color: '#ccc', lineHeight: 22 },
  sellerCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.05)', padding: 15, borderRadius: 20, marginTop: 30 },
  contactBtn: { backgroundColor: '#6c5ce7', padding: 20, borderRadius: 20, alignItems: 'center', marginTop: 20, marginBottom: 50 },
  contactText: { color: '#fff', fontWeight: 'bold', letterSpacing: 1 }
});