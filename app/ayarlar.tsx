import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch, StyleSheet, Linking, Alert, TextStyle, Platform, StatusBar } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export default function Ayarlar() {
  const router = useRouter();
  const { theme, isDark, toggleTheme } = useTheme();
  
  const [notifications, setNotifications] = useState(true);
  const [locationEnabled, setLocationEnabled] = useState(true);

  const handleOpenLink = (url: string) => {
    Linking.openURL(url).catch(() => Alert.alert("Hata", "Link açılamadı."));
  };

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      {/* 🛠️ Varsayılan başlığı gizledik */}
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      {/* 🔙 ÖZEL HEADER (GERİ BUTONU VE BAŞLIK) */}
      <View style={[s.customHeader, { paddingTop: Platform.OS === 'ios' ? 60 : 40 }]}>
        <TouchableOpacity 
          onPress={() => router.back()} 
          style={[s.backBtn, { backgroundColor: theme.card }]}
        >
          <Ionicons name="chevron-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[s.headerTitle, { color: theme.text }]}>{"Sistem Ayarları"}</Text>
        <View style={{ width: 40 }} /> {/* Başlığı ortalamak için boşluk */}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* 🎨 GÖRÜNÜM AYARLARI */}
        <View style={s.section}>
          <Text style={[s.sectionTitle, { color: theme.primary }]}>{"Görünüm"}</Text>
          <View style={[s.card, { backgroundColor: theme.card }]}>
            <View style={s.row}>
              <View style={s.iconTitle}>
                <Ionicons name="moon-outline" size={22} color={theme.text} />
                <Text style={[s.rowText, { color: theme.text }]}>{"Karanlık Mod"}</Text>
              </View>
              <Switch 
                value={isDark} 
                onValueChange={toggleTheme} 
                trackColor={{ false: '#767577', true: theme.primary + '80' }}
                thumbColor={isDark ? theme.primary : '#f4f3f4'}
              />
            </View>
          </View>
        </View>

        {/* 🔔 BİLDİRİM & KONUM */}
        <View style={s.section}>
          <Text style={[s.sectionTitle, { color: theme.primary }]}>{"Uygulama Tercihleri"}</Text>
          <View style={[s.card, { backgroundColor: theme.card }]}>
            <View style={s.row}>
              <View style={s.iconTitle}>
                <Ionicons name="notifications-outline" size={22} color={theme.text} />
                <Text style={[s.rowText, { color: theme.text }]}>{"Anlık Bildirimler"}</Text>
              </View>
              <Switch value={notifications} onValueChange={setNotifications} />
            </View>
            <View style={s.divider} />
            <View style={s.row}>
              <View style={s.iconTitle}>
                <Ionicons name="location-outline" size={22} color={theme.text} />
                <Text style={[s.rowText, { color: theme.text }]}>{"Konum Servisleri"}</Text>
              </View>
              <Switch value={locationEnabled} onValueChange={setLocationEnabled} />
            </View>
          </View>
        </View>

        {/* ⚖️ YASAL & BİLGİ */}
        <View style={s.section}>
          <Text style={[s.sectionTitle, { color: theme.primary }]}>{"Hakkında & Yasal"}</Text>
          <View style={[s.card, { backgroundColor: theme.card }]}>
            <TouchableOpacity style={s.row} onPress={() => handleOpenLink('https://muhammetjan625.github.io/kisisel-web-sitem/blog/gizlilik-politikas%C4%B1-(privacy-policy)')}>
              <View style={s.iconTitle}>
                <Ionicons name="shield-checkmark-outline" size={22} color={theme.text} />
                <Text style={[s.rowText, { color: theme.text }]}>{"Gizlilik Politikası"}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#ccc" />
            </TouchableOpacity>
            
            <View style={s.divider} />
            
            <TouchableOpacity style={s.row} onPress={() => handleOpenLink('https://muhammetjan625.github.io/kisisel-web-sitem/blog/kullan%C4%B1m-ko%C5%9Fullar%C4%B1-(terms-of-use)')}>
              <View style={s.iconTitle}>
                <Ionicons name="document-text-outline" size={22} color={theme.text} />
                <Text style={[s.rowText, { color: theme.text }]}>{"Kullanım Koşulları"}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#ccc" />
            </TouchableOpacity>

            <View style={s.divider} />

            <TouchableOpacity 
              style={s.row} 
              onPress={() => Alert.alert(
                "Samsun Gençlik Rehberi ⚓", 
                "Samsun'daki üniversite öğrencilerinin hayatını kolaylaştırmak, kampüsler arası etkileşimi artırmak ve şehri keşfetmenizi sağlamak için tutkuyla geliştirildi.\n\n" +
                "🚀 Sürüm: 1.0.0\n" +
                "💻 Geliştirici: Muhammetjan #MOMO Ekibi\n" +
                "📍 Konum: Samsun / Türkiye\n\n" +
                "Bize katıldığın için teşekkürler genç! Birlikte daha güçlüyüz."
              )}
            >
              <View style={s.iconTitle}>
                <Ionicons name="information-circle-outline" size={22} color={theme.text} />
                <Text style={[s.rowText, { color: theme.text }]}>{"Uygulama Hakkında"}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#ccc" />
            </TouchableOpacity>
          </View>
        </View>

        {/* 🏷️ FOOTER / COPYRIGHT */}
        <View style={{ marginTop: 30, paddingBottom: 20, alignItems: 'center' }}>
          <Text style={{ color: '#888', fontSize: 12 }}>{"Samsun'da ❤️ ile tasarlandı."}</Text>
          <Text style={{ color: '#888', fontSize: 10, marginTop: 5 }}>{"Muhammetjan #MOMO Ekibi © 2026"}</Text>
        </View>

      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  customHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '900',
  },
  section: { marginTop: 15, paddingHorizontal: 20 },
  sectionTitle: { fontSize: 12, fontWeight: '800', marginBottom: 10, marginLeft: 10, textTransform: 'uppercase', letterSpacing: 1 },
  card: { borderRadius: 25, paddingHorizontal: 15, elevation: 1 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 18 },
  iconTitle: { flexDirection: 'row', alignItems: 'center' },
  rowText: { marginLeft: 12, fontSize: 15, fontWeight: '600' },
  divider: { height: 1, backgroundColor: 'rgba(0,0,0,0.05)' }
});