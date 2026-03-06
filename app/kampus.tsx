import React, { useState, useMemo, useEffect } from 'react';
import { 
  Text, View, ScrollView, TouchableOpacity, StatusBar, 
  Modal, Dimensions, Platform, Linking, Alert, StyleSheet 
} from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { WebView } from 'react-native-webview';

// TEMA VE STİLLER
import { useTheme } from '../context/ThemeContext';
import { getKampusStyles } from '../styles/kampusStyles';
import { getDockStyles } from '../styles/dockStyles';
import { NavigationDock } from '../components/NavigationDock';

export default function Kampus() {
  const router = useRouter();
  const { theme, isDark } = useTheme();
  const styles = useMemo(() => getKampusStyles(theme, isDark), [theme, isDark]);
  const dStyles = useMemo(() => getDockStyles(theme, isDark), [theme, isDark]);

  const [activeTab, setActiveTab] = useState<'OMU' | 'SAMU'>('OMU'); 
  const [browserVisible, setBrowserVisible] = useState(false);
  const [activeUrl, setActiveUrl] = useState('');

  const linkAc = (url: string) => {
    setActiveUrl(url);
    setBrowserVisible(true);
  };

  // ==========================================
  // 📚 OMÜ ANSİKLOPEDİK VERİ SETİ
  // ==========================================
  const OMU_DATA = {
    topTools: [
      { id: 't1', title: 'Vize-Final Not Hesaplama', sub: 'OMÜ Not Sistemine Uygun', icon: 'calculator', color: '#3742fa', path: '/hesaplama' },
      { id: 't2', title: 'OMÜ Öğrenci Duvarı', sub: 'Anonim Paylaşım & Forum', icon: 'chatbubbles', color: '#ff4757', path: '/forum' },
    ],
    mainPortals: [
      { id: 'p1', title: 'UBYS (Öğrenci Bilgi Sistemi)', desc: 'Ders kaydı, not sorgulama ve transkript işlemleri.', icon: 'school', color: '#6c5ce7', url: 'https://ubys.omu.edu.tr/' },
      { id: 'p2', title: 'Günün Yemek Menüsü', desc: 'SKS Yemekhane günlük liste ve kalori bilgileri.', icon: 'restaurant', color: '#2ecc71', url: 'https://sks.omu.edu.tr/gunun-yemegi/' },
      { id: 'p3', title: 'Merkez Kütüphane Portalı', desc: 'Kitap ayırtma, oda rezervasyonu ve e-kaynaklar.', icon: 'library', color: '#3498db', url: 'https://kutuphane.omu.edu.tr/' },
      { id: 'p4', title: 'Akademik Takvim 2026', desc: 'Sınav dönemleri, kayıt yenileme ve resmi tatiller.', icon: 'calendar', color: '#f1c40f', url: 'https://oidb.omu.edu.tr/' },
      { id: 'p5', title: 'Samulaş Ring Seferleri', desc: 'E1, E2, E3 hatları ve kampüs içi durak takibi.', icon: 'bus', color: '#e67e22', url: 'https://www.samulas.com.tr/' },
      { id: 'p6', title: 'Erasmus & Dış İlişkiler', desc: 'Yurt dışı değişim programları ve başvuru şartları.', icon: 'globe-outline', color: '#00d2d3', url: 'https://erasmus.omu.edu.tr/' },
    ],
    fakulteDetay: [
      { ad: "Tıp Fakültesi", yer: "Üst Yerleşke", info: "Karadeniz'in en gelişmiş uygulama hastanesine sahiptir. Ringlerin son durağıdır." },
      { ad: "Mühendislik Fakültesi", yer: "Orta Yerleşke", info: "Bilgisayar, Yazılım, Makine ve Elektrik-Elektronik bölümleri bu yerleşkededir." },
      { ad: "İktisadi ve İdari Bilimler", yer: "Giriş Yerleşkesi", info: "İşletme, İktisat ve Siyasal Bilimler bölümleri girişe en yakın konumdadır." },
      { ad: "Eğitim Fakültesi", yer: "Kütüphane Bölgesi", info: "Öğretmenlik bölümleri ve geniş sosyal alanların merkezidir." },
      { ad: "Ziraat Fakültesi", yer: "Alt Yerleşke", info: "Uygulama tarlaları ve çiftliklerin bulunduğu en geniş alana sahip fakültedir." },
      { ad: "İletişim Fakültesi", yer: "Çarşamba Yerleşkesi", info: "OMÜ'nün şehir merkezine uzak, dijital stüdyo odaklı kampüsüdür." }
    ],
    ulasimRehberi: [
      { hat: "R11 Ring (Mavi)", rota: "Tramvay Durağı - Tıp Fakültesi - Diş Hekimliği" },
      { hat: "R12 Ring (Kırmızı)", rota: "Tramvay Durağı - Mühendislik - Eğitim - Ziraat" },
      { hat: "E1 Ekspres", rota: "Belediyeevleri - OMÜ Rektörlük Hattı" }
    ],
    mekanlar: [
      { ad: "Yaşam Merkezi", ozellik: "Market, Kırtasiye, Bankamatik" },
      { ad: "Ziraat Kantini", ozellik: "En Uygun Fiyatlı Çay & Simit" },
      { ad: "Eğitim Bahçesi", ozellik: "Popüler Sosyal Buluşma Noktası" },
      { ad: "OMÜ Gölet", ozellik: "Doğa Yürüyüşü ve Dinlenme" }
    ],
    kykYurtlar: [
      { ad: "Münevver Ayaşlı Yurdu", tip: "Kız", yer: "Yaşam Merkezi Karşısı" },
      { ad: "Karadeniz Yurdu", tip: "Kız", yer: "Kampüs Girişi" },
      { ad: "Samsun KYK", tip: "Erkek", yer: "Eğitim Fakültesi Alt Yerleşkesi" }
    ],
    telefonlar: [
      { birim: "Öğrenci İşleri", tel: "0362 312 19 19" },
      { birim: "Güvenlik Acil", tel: "0362 312 19 11" },
      { birim: "Sağlık Merkezi", tel: "0362 312 19 00" }
    ]
  };

  // ==========================================
  // 🚀 SAMÜ ANSİKLOPEDİK VERİ SETİ
  // ==========================================
  const SAMU_DATA = {
    topTools: [
      { id: 'st1', title: 'SAMÜ Not Hesaplama', sub: 'SAMÜ Bağıl Sistem Uyumlu', icon: 'calculator', color: '#3742fa', path: '/hesaplama' },
      { id: 'st2', title: 'SAMÜ Kampüs Duvarı', sub: 'Fakültelere Özel Forum', icon: 'chatbubbles', color: '#ff4757', path: '/forum' },
    ],
    mainPortals: [
      { id: 'sp1', title: 'SAMÜ OBS (Bilgi Sistemi)', desc: 'Akademik kayıt, notlar ve döküman talepleri.', icon: 'rocket', color: '#0984e3', url: 'https://obs.samsun.edu.tr/' },
      { id: 'sp2', title: 'Haftalık Yemek Listesi', desc: 'Ballıca ve Canik yerleşkeleri yemek menüleri.', icon: 'fast-food', color: '#e17055', url: 'https://sks.samsun.edu.tr/' },
      { id: 'sp3', title: 'LMS Uzaktan Eğitim', desc: 'Online ders videoları ve dijital sınav platformu.', icon: 'laptop', color: '#6c5ce7', url: 'https://lms.samsun.edu.tr/' },
      { id: 'sp4', title: 'Havacılık Portalı', desc: 'Pist bilgileri, uçuş eğitimleri ve simülatör saatleri.', icon: 'airplane', color: '#00cec9', url: 'https://havacilik.samsun.edu.tr/' },
      { id: 'sp5', title: 'Kütüphane Portalı', desc: 'Ballıca ve Canik kütüphaneleri kitap sorgulama.', icon: 'book', color: '#4834d4', url: 'https://kutuphane.samsun.edu.tr/' },
      { id: 'sp6', title: 'SAMÜ E-Posta', desc: 'Kurumsal öğrenci mail adresi (@samsun.edu.tr) girişi.', icon: 'mail', color: '#fab1a0', url: 'https://mail.google.com/a/samsun.edu.tr' },
    ],
    fakulteDetay: [
      { ad: "Havacılık ve Uzay", yer: "Ballıca Yerleşkesi", info: "Türkiye'nin en donanımlı hangar laboratuvarlarına sahiptir." },
      { ad: "Mühendislik Fakültesi", yer: "Ballıca Yerleşkesi", info: "Yazılım ve Teknik bilimlerde proje odaklı eğitim verir." },
      { ad: "İnsan ve Toplum Bilimleri", yer: "Canik Yerleşkesi", info: "Tarihi ve eşsiz deniz manzarasına sahip binalarda eğitim sürer." },
      { ad: "Mimarlık ve Tasarım", yer: "Ballıca Yerleşkesi", info: "Hangarların restorasyonuyla ödül almış modern atölyeler." },
      { ad: "Tıp Fakültesi", yer: "Canik Yerleşkesi", info: "Yeni kurulan ve teknolojik altyapısı gelişmiş fakültedir." }
    ],
    ulasimRehberi: [
      { hat: "Ballıca Servisleri", rota: "Atakum/Şehir Merkezi - Ballıca (Hafta içi)" },
      { hat: "Belediye Hatları", rota: "Canik Yerleşkesi - Şehir Merkezi Hatları" },
      { hat: "Özel Ringler", rota: "Yerleşkeler arası periyodik öğrenci taşımacılığı" }
    ],
    mekanlar: [
      { ad: "Hangar Kafe", ozellik: "Endüstriyel Tasarım & Sosyal Alan" },
      { ad: "Canik Teras", ozellik: "Samsun Manzaralı Dinlenme Noktası" },
      { ad: "Teknofest Atölyesi", ozellik: "7/24 Proje ve Prototip Üretim" }
    ],
    kykYurtlar: [
      { ad: "Canik KYK Yurdu", tip: "Kız", yer: "Canik Yerleşkesi İçi" },
      { ad: "Ballıca Erkek Yurdu", tip: "Erkek", yer: "Ballıca Yerleşkesi Yanı" }
    ],
    telefonlar: [
      { birim: "Santral", tel: "0362 313 00 55" },
      { birim: "Öğrenci İşleri", tel: "0362 313 00 57" },
      { birim: "Kütüphane Danışma", tel: "0362 313 00 56" }
    ]
  };

  const current = activeTab === 'OMU' ? OMU_DATA : SAMU_DATA;

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="light-content" translucent />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* --- 1. HEADER (DİKEY YAPI) --- */}
        <View style={styles.headerArea}>
          <TouchableOpacity onPress={() => router.back()} style={styles.roundBack}>
            <Ionicons name="chevron-back" size={28} color={theme.text} />
          </TouchableOpacity>
          <Text style={styles.heroTitle}>{activeTab === 'OMU' ? "OMÜ Kampüs Rehberi" : "SAMÜ Kampüs Rehberi"}</Text>
          <Text style={styles.heroSub}>Samsun Gençlik Portalı • Eğitim & Yaşam</Text>
        </View>

        {/* --- 2. PREMIUM TABS --- */}
        <View style={styles.tabSection}>
          <View style={styles.tabWrapper}>
            <TouchableOpacity onPress={() => setActiveTab('OMU')} style={[styles.proTab, activeTab === 'OMU' && styles.proTabActive]}>
              <Ionicons name="school" size={20} color={activeTab === 'OMU' ? '#fff' : '#666'} />
              <Text style={[styles.proTabText, activeTab === 'OMU' && styles.proTabTextActive]}>{" ONDOKUZ MAYIS"}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setActiveTab('SAMU')} style={[styles.proTab, activeTab === 'SAMU' && styles.proTabActive]}>
              <Ionicons name="rocket" size={20} color={activeTab === 'SAMU' ? '#fff' : '#666'} />
              <Text style={[styles.proTabText, activeTab === 'SAMU' && styles.proTabTextActive]}>{" SAMSUN ÜNİ."}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* --- 3. ANA ARAÇLAR (DİKEY GRID) --- */}
        <Text style={styles.verticalTitle}>Öğrenci Araçları</Text>
        <View style={styles.toolsGrid}>
          {current.topTools.map((tool) => (
            <TouchableOpacity key={tool.id} onPress={() => router.push(tool.path as any)} style={styles.toolCard}>
              <LinearGradient colors={[tool.color, tool.color + 'CC']} style={styles.toolGradient}>
                <Ionicons name={tool.icon as any} size={32} color="#fff" />
                <Text style={styles.toolTitle}>{tool.title}</Text>
                <Text style={styles.toolSub}>{tool.sub}</Text>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>

        {/* --- 4. HIZLI ERİŞİM VE PORTALLAR --- */}
        <Text style={styles.verticalTitle}>Hızlı Erişim Portalları</Text>
        <View style={styles.verticalList}>
          {current.mainPortals.map((link) => (
            <TouchableOpacity key={link.id} onPress={() => linkAc(link.url)} style={styles.vActionRow}>
              <View style={[styles.vIconBox, { backgroundColor: link.color + '15' }]}>
                <Ionicons name={link.icon as any} size={24} color={link.color} />
              </View>
              <View style={styles.vTextContent}>
                <Text style={styles.vMainText}>{link.title}</Text>
                <Text style={styles.vSubText} numberOfLines={2}>{link.desc}</Text>
              </View>
              <Ionicons name="chevron-forward-outline" size={18} color="#888" />
            </TouchableOpacity>
          ))}
        </View>

        {/* --- 5. FAKÜLTE REHBERİ --- */}
        <Text style={styles.verticalTitle}>Binalar & Fakülteler</Text>
        {current.fakulteDetay.map((f, i) => (
          <View key={i} style={styles.campusInfoCard}>
            <View style={styles.campusIndicator} />
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={styles.campusName}>{f.ad}</Text>
                <Text style={styles.campusLocBadge}>{f.yer}</Text>
              </View>
              <Text style={styles.campusDetail}>{f.info}</Text>
            </View>
          </View>
        ))}

        {/* --- 6. ULAŞIM REHBERİ --- */}
        <Text style={styles.verticalTitle}>Ulaşım & Ring Hatları</Text>
        <LinearGradient 
          colors={isDark ? ['#1a1a2e', '#0f0c29'] : ['#6c5ce7', '#a29bfe']} 
          style={styles.transportCard}
        >
          {current.ulasimRehberi.map((u, i) => (
            <View key={i} style={{ marginBottom: 15 }}>
               <Text style={{ color: '#fff', fontSize: 16, fontWeight: '900' }}>{u.hat}</Text>
               <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, marginTop: 4 }}>{u.rota}</Text>
            </View>
          ))}
          <TouchableOpacity 
            style={{ backgroundColor: '#fff', padding: 12, borderRadius: 15, alignItems: 'center', marginTop: 10 }}
            onPress={() => linkAc('https://www.samulas.com.tr/')}
          >
            <Text style={{ color: '#6c5ce7', fontWeight: '900' }}>Canlı Samulaş Takibi</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* --- 7. MEKANLAR & SOSYAL YAŞAM --- */}
        <Text style={styles.verticalTitle}>Kampüs Mekanları</Text>
        <View style={styles.mekanBox}>
           {current.mekanlar.map((m, i) => (
             <View key={i} style={styles.mekanRow}>
                <Ionicons name="cafe-outline" size={20} color={theme.primary} />
                <View style={{ marginLeft: 12 }}>
                  <Text style={styles.mekanName}>{m.ad}</Text>
                  <Text style={styles.mekanOzellik}>{m.ozellik}</Text>
                </View>
             </View>
           ))}
        </View>

        {/* --- 8. YURT TARİFİ --- */}
        <Text style={styles.verticalTitle}>KYK Yurt Rehberi</Text>
        {current.kykYurtlar.map((y, i) => (
          <View key={i} style={styles.yurtRowCard}>
            <Ionicons name="business-outline" size={26} color={theme.primary} />
            <View style={{ flex: 1, marginLeft: 15 }}>
              <Text style={styles.yurtTitle}>{y.ad} ({y.tip})</Text>
              <Text style={styles.yurtYer}>{y.yer}</Text>
            </View>
            <TouchableOpacity style={styles.mapBtn} onPress={() => Alert.alert("Yol Tarifi", "Yurt konumuna haritalar üzerinden yönlendiriliyorsunuz...")}>
              <Text style={styles.mapBtnText}>Tarif Al</Text>
            </TouchableOpacity>
          </View>
        ))}

        {/* --- 9. İLETİŞİM REHBERİ --- */}
        <Text style={styles.verticalTitle}>Önemli Telefonlar</Text>
        <View style={styles.phoneBox}>
          {current.telefonlar.map((t, i) => (
            <TouchableOpacity 
              key={i} 
              style={styles.phoneItem}
              onPress={() => Linking.openURL(`tel:${t.tel}`)}
            >
              <Text style={styles.phoneLabel}>{t.birim}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={styles.phoneNumber}>{t.tel}</Text>
                <Ionicons name="call" size={16} color={theme.primary} style={{ marginLeft: 10 }} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* --- 10. FOOTER --- */}
        <View style={styles.footerSection}>
          <Text style={styles.fText}>Samsun Gençlik Platformu • #MOMO</Text>
          <Text style={styles.fTextSmall}>2026 Eğitim-Öğretim Yılı Güncel Verileridir.</Text>
          <TouchableOpacity style={{ marginTop: 20 }} onPress={() => linkAc('mailto:sokrates.ts0@gmail.com')}>
            <Text style={{ color: theme.primary, fontWeight: 'bold' }}>Hatalı Bilgi Bildir</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>

      <NavigationDock theme={theme} styles={dStyles} />

      <Modal visible={browserVisible} animationType="slide">
        <View style={{ flex: 1, backgroundColor: isDark ? '#050510' : '#fff' }}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTextTitle}>MOMO Kampüs Portalı</Text>
            <TouchableOpacity onPress={() => setBrowserVisible(false)}>
              <Ionicons name="close-circle" size={35} color={theme.primary} />
            </TouchableOpacity>
          </View>
          <WebView source={{ uri: activeUrl }} startInLoadingState={true} />
        </View>
      </Modal>
    </View>
  );
}