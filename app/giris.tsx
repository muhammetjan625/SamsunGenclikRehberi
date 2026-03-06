import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StatusBar, KeyboardAvoidingView, Platform, ScrollView, TextStyle, StyleSheet } from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { signInWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth'; // Sıfırlama fonksiyonu eklendi
import { auth } from '../firebaseConfig';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';

export default function Giris() {
  const router = useRouter();
  const { theme, isDark } = useTheme();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) return Alert.alert("Hata", "Lütfen tüm alanları doldurun.");
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.replace('/' as any); 
    } catch (e) {
      Alert.alert("Giriş Başarısız", "Email veya şifre hatalı.");
    } finally {
      setLoading(false);
    }
  };

  // 🔑 ŞİFRE SIFIRLAMA FONKSİYONU
  const handleForgotPassword = async () => {
    if (!email) {
      return Alert.alert("E-posta Gerekli", "Şifre sıfırlama bağlantısı göndermemiz için lütfen önce e-posta adresinizi yazın.");
    }
    
    try {
      await sendPasswordResetEmail(auth, email);
      Alert.alert(
        "Bağlantı Gönderildi! 📧", 
        `${email} adresine şifre sıfırlama linki gönderildi. Lütfen gelen/spam (inbox/spam) kutunuzu kontrol et.`
      );
    } catch (error: any) {
      let msg = "Sıfırlama e-postası gönderilemedi.";
      if (error.code === 'auth/user-not-found') msg = "Bu e-posta adresiyle kayıtlı bir kullanıcı bulunamadı.";
      Alert.alert("Hata", msg);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: isDark ? '#08051a' : '#f8f9fa' }}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="light-content" />
      
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
          
          <LinearGradient
            colors={isDark ? ['#1e1372', '#08051a'] : [theme.primary, '#6c5ce7']}
            style={s.headerGradient}
          >
            <TouchableOpacity onPress={() => router.back()} style={s.backButton}>
              <Ionicons name="chevron-back" size={28} color="#fff" />
            </TouchableOpacity>

            <View style={s.logoContainer}>
              <View style={s.logoCircle}>
                <Ionicons name="rocket" size={50} color="#fff" />
              </View>
              <Text style={s.welcomeText}>{"Tekrar Hoşgeldin!"}</Text>
              <Text style={s.subWelcomeText}>{"Samsun Gençlik Rehberi seni bekliyor."}</Text>
            </View>
          </LinearGradient>

          <View style={[s.formContainer, { backgroundColor: isDark ? '#12122b' : '#fff' }]}>
            
            <View style={s.inputWrapper}>
              <Text style={[s.label, { color: isDark ? '#aaa' : '#666' }]}>{"E-posta Adresi"}</Text>
              <View style={[s.inputBox, { backgroundColor: isDark ? '#1a1a3a' : '#f0f2f5' }]}>
                <Ionicons name="mail-outline" size={20} color={theme.primary} style={s.inputIcon} />
                <TextInput 
                  style={[s.input, { color: theme.text }]} 
                  placeholder="eposta@adresiniz.com" 
                  placeholderTextColor="#888"
                  value={email} 
                  onChangeText={setEmail} 
                  autoCapitalize="none"
                  keyboardType="email-address"
                />
              </View>
            </View>

            <View style={s.inputWrapper}>
              <Text style={[s.label, { color: isDark ? '#aaa' : '#666' }]}>{"Şifre"}</Text>
              <View style={[s.inputBox, { backgroundColor: isDark ? '#1a1a3a' : '#f0f2f5' }]}>
                <Ionicons name="lock-closed-outline" size={20} color={theme.primary} style={s.inputIcon} />
                <TextInput 
                  style={[s.input, { color: theme.text }]} 
                  placeholder="••••••••" 
                  placeholderTextColor="#888"
                  value={password} 
                  onChangeText={setPassword} 
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Ionicons name={showPassword ? "eye-off-outline" : "eye-outline"} size={20} color="#888" />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity onPress={handleLogin} disabled={loading} activeOpacity={0.8}>
              <LinearGradient colors={[theme.primary, '#6c5ce7']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={s.loginButton}>
                <Text style={s.loginButtonText}>{loading ? "Giriş Yapılıyor..." : "GİRİŞ YAP"}</Text>
                {!loading && <Ionicons name="arrow-forward" size={20} color="#fff" style={{ marginLeft: 10 }} />}
              </LinearGradient>
            </TouchableOpacity>

            {/* 🛠️ AKTİF EDİLEN ŞİFREMİ UNUTTUM BUTONU */}
            <TouchableOpacity onPress={handleForgotPassword} style={s.forgotPassword}>
              <Text style={{ color: theme.primary, fontWeight: '700' }}>{"Şifremi Unuttum?"}</Text>
            </TouchableOpacity>
          </View>

          <View style={s.footer}>
            <Text style={{ color: isDark ? '#aaa' : '#666' }}>{"Henüz bir hesabın yok mu?"}</Text>
            <TouchableOpacity onPress={() => router.push('/kayit' as any)}>
              <Text style={[s.footerLink, { color: theme.primary }]}>{" Hemen Kayıt Ol"}</Text>
            </TouchableOpacity>
          </View>

        </KeyboardAvoidingView>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  headerGradient: { paddingTop: 60, paddingBottom: 40, paddingHorizontal: 30, borderBottomLeftRadius: 40, borderBottomRightRadius: 40 },
  backButton: { width: 45, height: 45, borderRadius: 15, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  logoContainer: { alignItems: 'center', marginTop: 10 },
  logoCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.15)', justifyContent: 'center', alignItems: 'center', marginBottom: 15, borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)' },
  welcomeText: { fontSize: 24, fontWeight: '900', color: '#fff' },
  subWelcomeText: { color: 'rgba(255,255,255,0.7)', marginTop: 5, fontSize: 13, textAlign: 'center' },
  formContainer: { marginTop: -30, marginHorizontal: 25, borderRadius: 30, padding: 25, elevation: 10, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 15 },
  inputWrapper: { marginBottom: 15 },
  label: { fontSize: 13, fontWeight: '700', marginBottom: 8, marginLeft: 5 } as TextStyle,
  inputBox: { flexDirection: 'row', alignItems: 'center', borderRadius: 15, paddingHorizontal: 15, height: 55 },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, fontSize: 15, fontWeight: '500' },
  loginButton: { height: 55, borderRadius: 15, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  loginButtonText: { color: '#fff', fontWeight: '900', fontSize: 16, letterSpacing: 1 },
  forgotPassword: { alignItems: 'center', marginTop: 15, padding: 5 },
  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 30 },
  footerLink: { fontWeight: '900', fontSize: 15 },
});