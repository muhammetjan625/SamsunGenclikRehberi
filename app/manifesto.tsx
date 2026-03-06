import React, { useRef, useEffect } from 'react';
import { 
  View, Text, ScrollView, StyleSheet, TouchableOpacity, 
  Animated, Dimensions, StatusBar, Platform, Image 
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';

const { width, height } = Dimensions.get('window');

/**
 * 🏛️ SAMSUN SPIRIT DİJİTAL MANİFESTO & POLİTİKALAR
 * @author muhammetjan_m (#MOMO Kurucusu)
 * @description Platformun vizyonu, güvenlik politikaları ve topluluk kuralları.
 */

export default function Manifesto() {
  const router = useRouter();
  const { theme, isDark } = useTheme();
  
  // Animasyon Değerleri
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, bounciness: 8, useNativeDriver: true })
    ]).start();
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: '#0f0c29' }]}>
      <StatusBar barStyle="light-content" />
      
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* --- 👑 PATRONUN GİRİŞİ (HERO SECTION) --- */}
        <LinearGradient colors={['#6c5ce7', '#0f0c29']} style={styles.hero}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={28} color="#fff" />
          </TouchableOpacity>
          
          <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }], alignItems: 'center' }}>
            <View style={styles.logoBadge}>
               <FontAwesome5 name="feather-alt" size={40} color="#fff" />
            </View>
            <Text style={styles.heroTitle}>Samsun Spirit</Text>
            <View style={styles.patronSignature}>
               <Text style={styles.patronName}>BY MUHAMMETJAN (#MOMO)</Text>
            </View>
            <Text style={styles.heroSubText}>
              Samsun Gençliğinin Dijital Manifestosu.{"\n"}Sıradan bir uygulama değil, bir topluluk hareketi.
            </Text>
          </Animated.View>
        </LinearGradient>

        <View style={styles.contentBody}>
          
          {/* --- 🚀 VİZYONUMUZ --- */}
          <ManifestoCard 
            icon="rocket-launch" 
            title="Vizyon: Geleceğin Kampüsü" 
            desc="Samsun Spirit, OMÜ ve SAMÜ öğrencilerinin kampüs hayatını dijital bir sanat eserine dönüştürmek, iletişimi hızlandırmak ve yardımlaşmayı maksimize etmek için kuruldu."
            color="#6c5ce7"
          />

          {/* --- 🛡️ GÜVENLİK VE ONAY POLİTİKASI --- */}
          <View style={styles.sectionTitleRow}>
            <Text style={styles.sectionTitle}>Sistem Politikalarımız</Text>
            <View style={styles.titleLine} />
          </View>

          <PolicyItem 
            icon="shield-check" 
            title="Kimlik Doğrulama" 
            text="Platforma sadece geçerli üniversite e-postası veya öğrenci belgesi ile kayıt olunabilir. Sahte kimlik tespiti anında kalıcı uzaklaştırma sebebidir."
          />

          <PolicyItem 
            icon="cart-check" 
            title="Pazar Yeri Denetimi" 
            text="Paylaşılan her ilan #MOMO denetim ekibi tarafından incelenir. İkinci el ürünlerin öğrenci bütçesine uygunluğu ve doğruluğu kontrol altındadır."
          />

          <PolicyItem 
            icon="message-lock" 
            title="Veri Gizliliği" 
            text="Verileriniz asla 3. şahıslarla paylaşılmaz. Samsun Spirit, patronun güvenli sunucularında uçtan uca şifreli olarak saklanır."
          />

          {/* --- 🛑 TOPLULUK KURALLARI (KIRMIZI ÇİZGİLER) --- */}
          <LinearGradient colors={['rgba(255,71,87,0.1)', 'rgba(0,0,0,0)']} style={styles.rulesContainer}>
             <View style={{flexDirection: 'row', alignItems: 'center', marginBottom: 15}}>
                <Ionicons name="alert-circle" size={24} color="#ff4757" />
                <Text style={styles.rulesHeader}>Kırmızı Çizgilerimiz</Text>
             </View>
             
             <Rule text="Platform içinde hiçbir siyasi, ideolojik veya ayrıştırıcı tartışmaya izin verilmez." />
             <Rule text="Ticari ilanlarda dürüstlük esastır; kusurlu mal gizlenemez." />
             <Rule text="Forum ve yorumlarda saygı sınırlarını aşan kullanıcıların rütbeleri geri alınır." />
          </LinearGradient>

          {/* --- 💎 PATRONUN SÖZÜ --- */}
          <View style={styles.quoteBox}>
             <MaterialCommunityIcons name="format-quote-open" size={40} color="#6c5ce7" />
             <Text style={styles.quoteText}>
                "Samsun Spirit'i kurarken tek bir hayalim vardı: Her öğrencinin cebinde bir dost, kampüsünde bir rehber olması. Bu platform sizinle büyüyecek, sizinle güzelleşecek."
             </Text>
             <Text style={styles.quoteAuthor}>— Muhammetjan, Founder of #MOMO</Text>
          </View>

          {/* --- ⚙️ SİSTEM BİLGİSİ --- */}
          <View style={styles.footerInfo}>
             <Text style={styles.footerTxt}>Samsun Spirit v5.2 Platinum</Text>
             <Text style={styles.footerTxt}>© 2026 #MOMO Digital Lab. Tüm hakları patrona aittir.</Text>
          </View>

        </View>
      </ScrollView>
    </View>
  );
}

// --- YARDIMCI BİLEŞENLER ---

const ManifestoCard = ({ icon, title, desc, color }: any) => (
  <View style={styles.manifestoCard}>
    <View style={[styles.cardIconBg, { backgroundColor: color }]}>
       <MaterialCommunityIcons name={icon} size={28} color="#fff" />
    </View>
    <View style={{ flex: 1 }}>
       <Text style={styles.cardTitle}>{title}</Text>
       <Text style={styles.cardDesc}>{desc}</Text>
    </View>
  </View>
);

const PolicyItem = ({ icon, title, text }: any) => (
  <View style={styles.policyItem}>
    <View style={styles.policyIcon}>
       <MaterialCommunityIcons name={icon} size={24} color="#6c5ce7" />
    </View>
    <View style={{ flex: 1, marginLeft: 15 }}>
       <Text style={styles.policyTitle}>{title}</Text>
       <Text style={styles.policyText}>{text}</Text>
    </View>
  </View>
);

const Rule = ({ text }: { text: string }) => (
  <View style={styles.ruleRow}>
    <View style={styles.ruleDot} />
    <Text style={styles.ruleText}>{text}</Text>
  </View>
);

// --- STİLLER ---

const styles = StyleSheet.create({
  container: { flex: 1 },
  hero: { height: 350, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 30 },
  backBtn: { position: 'absolute', top: 50, left: 20, zIndex: 10, padding: 10 },
  logoBadge: { width: 80, height: 80, borderRadius: 25, backgroundColor: 'rgba(255,255,255,0.15)', justifyContent: 'center', alignItems: 'center', marginBottom: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
  heroTitle: { color: '#fff', fontSize: 34, fontWeight: '900', letterSpacing: 1 },
  patronSignature: { backgroundColor: '#ffd700', paddingHorizontal: 12, paddingVertical: 3, borderRadius: 20, marginTop: 10 },
  patronName: { color: '#000', fontSize: 10, fontWeight: 'bold' },
  heroSubText: { color: 'rgba(255,255,255,0.7)', textAlign: 'center', marginTop: 20, fontSize: 14, lineHeight: 22 },
  contentBody: { padding: 25, marginTop: -30, backgroundColor: '#0f0c29', borderTopLeftRadius: 35, borderTopRightRadius: 35 },
  manifestoCard: { flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.05)', padding: 20, borderRadius: 25, marginBottom: 30, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  cardIconBg: { width: 50, height: 50, borderRadius: 15, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  cardTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  cardDesc: { color: '#888', fontSize: 13, lineHeight: 20 },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 25 },
  sectionTitle: { color: '#6c5ce7', fontSize: 14, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 2 },
  titleLine: { flex: 1, height: 1, backgroundColor: 'rgba(108,92,231,0.3)', marginLeft: 15 },
  policyItem: { flexDirection: 'row', marginBottom: 25 },
  policyIcon: { width: 45, height: 45, borderRadius: 12, backgroundColor: 'rgba(108,92,231,0.1)', justifyContent: 'center', alignItems: 'center' },
  policyTitle: { color: '#fff', fontSize: 15, fontWeight: 'bold', marginBottom: 5 },
  policyText: { color: '#888', fontSize: 12, lineHeight: 18 },
  rulesContainer: { padding: 25, borderRadius: 25, marginBottom: 40, borderWidth: 1, borderColor: 'rgba(255,71,87,0.1)' },
  rulesHeader: { color: '#ff4757', fontWeight: 'bold', fontSize: 16, marginLeft: 10 },
  ruleRow: { flexDirection: 'row', marginBottom: 12 },
  ruleDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#ff4757', marginTop: 6, marginRight: 12 },
  ruleText: { color: 'rgba(255,255,255,0.7)', fontSize: 13, flex: 1, lineHeight: 18 },
  quoteBox: { alignItems: 'center', paddingVertical: 40, paddingHorizontal: 20 },
  quoteText: { color: '#fff', fontSize: 16, textAlign: 'center', fontStyle: 'italic', lineHeight: 26 },
  quoteAuthor: { color: '#6c5ce7', fontWeight: 'bold', marginTop: 15, fontSize: 12 },
  footerInfo: { alignItems: 'center', marginTop: 20, opacity: 0.3 },
  footerTxt: { color: '#fff', fontSize: 10, marginBottom: 5 }
});