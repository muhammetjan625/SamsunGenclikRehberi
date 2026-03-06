import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView, StatusBar, KeyboardAvoidingView, Platform, TextStyle, Modal, StyleSheet, Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { createUserWithEmailAndPassword, updateProfile, sendEmailVerification } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export default function Kayit() {
  const router = useRouter();
  const { theme, isDark } = useTheme();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [university, setUniversity] = useState('Ondokuz Mayıs Üniversitesi');
  const [showUniModal, setShowUniModal] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // ⚖️ YASAL ONAY DURUMU
  const [isAgreed, setIsAgreed] = useState(false);

  const unis = [
    { label: "Ondokuz Mayıs Üniversitesi", short: "OMÜ'LÜ" },
    { label: "Samsun Üniversitesi", short: "SAMÜ'LÜ" },
    { label: "Diğer", short: "ÜNİVERSİTELİ" }
  ];

  const handleOpenLink = (url: string) => {
    Linking.openURL(url).catch(() => Alert.alert("Hata", "Link açılamadı."));
  };

  const handleRegister = async () => {
    if (!name || !email || !password || !phone) {
      return Alert.alert("Hata", "Lütfen tüm alanları doldurun.");
    }
    
    // 🛡️ ONAY KONTROLÜ
    if (!isAgreed) {
      return Alert.alert("Yasal Uyarı", "Devam etmek için Kullanım Koşulları ve Gizlilik Politikası'nı onaylamanız gerekmektedir.");
    }
    
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await updateProfile(user, { displayName: name });

      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        displayName: name,
        email: email,
        phoneNumber: phone,
        university: university,
        isVerified: false,
        isAgreedToTerms: true, // Onay bilgisini DB'ye de kaydediyoruz
        createdAt: new Date(),
        role: 'student',
        activeAdsCount: 0,
        eventCount: 0,
        badgeCount: 0,
        experience: 0,
        level: 1,
        bio: `${university} Öğrencisi ⚓`
      });

      await sendEmailVerification(user);

      Alert.alert(
        "Kayıt Başarılı! 📧", 
        "E-posta adresine bir doğrulama linki gönderdik. Onayladıktan sonra giriş yapabilirsin.",
        [{ text: "Tamam", onPress: () => router.replace('/giris' as any) }]
      );

    } catch (error: any) {
      let msg = "Kayıt sırasında bir hata oluştu.";
      if (error.code === 'auth/email-already-in-use') msg = "Bu e-posta zaten kullanımda.";
      Alert.alert("Hata", msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{flex: 1, backgroundColor: theme.background}}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
      
      <ScrollView contentContainerStyle={{flexGrow: 1, padding: 25}}>
        <View style={{paddingTop: 30, marginBottom: 20}}>
            <TouchableOpacity onPress={() => router.back()} style={{width:40, height:40, borderRadius:12, backgroundColor: theme.card, justifyContent:'center', alignItems:'center'}}>
                <Ionicons name="arrow-back" size={24} color={theme.text} />
            </TouchableOpacity>
        </View>

        <Text style={{fontSize: 28, fontWeight: '900', color: theme.text, marginBottom: 5}}>Yeni Hesap Oluştur 🎓</Text>
        <Text style={{color: theme.subText, marginBottom: 25}}>{"Kampüs ağına katıl, Samsun'u keşfet."}</Text>

        <View style={{backgroundColor: theme.card, padding: 20, borderRadius: 25, elevation: 4}}>
            
            <Text style={s.label as TextStyle}>Ad Soyad</Text>
            <TextInput style={[s.input, {backgroundColor: theme.inputBg, color: theme.text}]} placeholder="Adın Soyadın" placeholderTextColor="#888" value={name} onChangeText={setName} />

            <Text style={s.label as TextStyle}>E-posta</Text>
            <TextInput style={[s.input, {backgroundColor: theme.inputBg, color: theme.text}]} placeholder="eposta@adres.com" placeholderTextColor="#888" value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" />

            <Text style={s.label as TextStyle}>Üniversite Seçin</Text>
            <TouchableOpacity 
                onPress={() => setShowUniModal(true)}
                style={[s.input, {backgroundColor: theme.inputBg, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}]}
            >
                <Text style={{color: theme.text, fontSize: 15}}>{university}</Text>
                <Ionicons name="school-outline" size={18} color={theme.primary} />
            </TouchableOpacity>

            <Text style={s.label as TextStyle}>Telefon</Text>
            <TextInput style={[s.input, {backgroundColor: theme.inputBg, color: theme.text}]} placeholder="05XX XXX XX XX" placeholderTextColor="#888" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />

            <Text style={s.label as TextStyle}>Şifre</Text>
            <TextInput style={[s.input, {backgroundColor: theme.inputBg, color: theme.text}]} placeholder="••••••••" placeholderTextColor="#888" value={password} onChangeText={setPassword} secureTextEntry />

            {/* ⚖️ YASAL ONAY CHECKBOX */}
            <View style={s.agreementContainer}>
              <TouchableOpacity 
                onPress={() => setIsAgreed(!isAgreed)}
                style={[s.checkbox, {borderColor: isAgreed ? theme.primary : '#ccc', backgroundColor: isAgreed ? theme.primary : 'transparent'}]}
              >
                {isAgreed && <Ionicons name="checkmark" size={16} color="#fff" />}
              </TouchableOpacity>
              
              <View style={{flex: 1, marginLeft: 10}}>
                <Text style={{color: theme.text, fontSize: 12, lineHeight: 18}}>
                  <Text onPress={() => handleOpenLink('https://muhammetjan625.github.io/kisisel-web-sitem/blog/kullan%C4%B1m-ko%C5%9Fullar%C4%B1-(terms-of-use)')} style={{color: theme.primary, fontWeight: 'bold'}}>Kullanım Koşulları</Text>
                  {" ve "}
                  <Text onPress={() => handleOpenLink('https://muhammetjan625.github.io/kisisel-web-sitem/blog/gizlilik-politikas%C4%B1-(privacy-policy)')} style={{color: theme.primary, fontWeight: 'bold'}}>Gizlilik Politikası</Text>
                  {"'nı okudum, onaylıyorum."}
                </Text>
              </View>
            </View>

            <TouchableOpacity 
                onPress={handleRegister} 
                disabled={loading} 
                style={{backgroundColor: isAgreed ? theme.primary : '#ccc', padding: 18, borderRadius: 15, alignItems: 'center', marginTop: 10}}
            >
                <Text style={{color: '#fff', fontWeight: '900', fontSize: 16}}>{loading ? "Hazırlanıyor..." : "KAYIT OL"}</Text>
            </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Modal Kısmı Aynı Kalıyor */}
      <Modal visible={showUniModal} transparent animationType="slide" onRequestClose={() => setShowUniModal(false)}>
        <View style={{flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.6)'}}>
          <View style={{backgroundColor: isDark ? '#1a1a2e' : '#fff', borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 25, paddingBottom: 40}}>
            <Text style={{fontSize: 18, fontWeight: '900', color: theme.text, textAlign: 'center', marginBottom: 20}}>Üniversiteni Seç</Text>
            {unis.map((u, index) => (
              <TouchableOpacity key={index} onPress={() => { setUniversity(u.label); setShowUniModal(false); }} style={s.modalOption}>
                <Text style={{color: university === u.label ? theme.primary : theme.text, fontSize: 16, fontWeight: university === u.label ? '900' : '500'}}>{u.label}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity onPress={() => setShowUniModal(false)} style={s.cancelBtn}><Text style={{color: '#ff4757', fontWeight: '800'}}>VAZGEÇ</Text></TouchableOpacity>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  label: { marginBottom: 8, fontWeight: '700', fontSize: 13, color: '#888', marginLeft: 5 },
  input: { padding: 16, borderRadius: 15, marginBottom: 15, fontSize: 15 },
  agreementContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, paddingHorizontal: 5 },
  checkbox: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, justifyContent: 'center', alignItems: 'center' },
  modalOption: { paddingVertical: 18, borderBottomWidth: 1, borderBottomColor: '#f0f0f0', alignItems: 'center' },
  cancelBtn: { marginTop: 15, padding: 15, alignItems: 'center', backgroundColor: '#f5f5f5', borderRadius: 12 }
});