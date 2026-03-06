import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StatusBar, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { collection, addDoc } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';
import { useTheme } from '../context/ThemeContext';

export default function GeriBildirim() {
  const router = useRouter();
  const { theme, isDark } = useTheme();
  const user = auth.currentUser;

  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const gonder = async () => {
    if (!message.trim()) return Alert.alert("Hata", "Lütfen bir mesaj yazın.");
    setLoading(true);

    try {
      await addDoc(collection(db, "feedback"), {
        userId: user ? user.uid : "anonim",
        email: user ? user.email : "Anonim Kullanıcı",
        message: message,
        createdAt: new Date(),
        status: "unread"
      });
      Alert.alert("Teşekkürler! 💌", "Mesajın yöneticiye iletildi.", [
          { text: "Tamam", onPress: () => router.back() }
      ]);
      setMessage('');
    } catch (e) {
      Alert.alert("Hata", "Gönderilemedi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{flex: 1, backgroundColor: theme.background}}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      {/* HEADER */}
      <View style={{paddingTop: 50, paddingBottom: 20, paddingHorizontal: 20, flexDirection:'row', alignItems:'center'}}>
          <TouchableOpacity onPress={() => router.back()} style={{padding: 8, backgroundColor: theme.card, borderRadius: 12, marginRight: 15}}>
              <Ionicons name="arrow-back" size={24} color={theme.text} />
          </TouchableOpacity>
          <Text style={{fontSize: 24, fontWeight: 'bold', color: theme.text}}>Bize Ulaşın</Text>
      </View>

      <ScrollView contentContainerStyle={{padding: 20}}>
          <View style={{alignItems:'center', marginBottom:30}}>
              <Ionicons name="mail-unread" size={80} color={theme.primary} />
              <Text style={{fontSize:18, fontWeight:'bold', color:theme.text, marginTop:10}}>Bir fikrin mi var?</Text>
              <Text style={{color:theme.subText, textAlign:'center', marginTop:5}}>
                  Uygulama hakkında öneri, şikayet veya iş birliği tekliflerini buradan iletebilirsin. Yönetici bizzat okuyor! 👀
              </Text>
          </View>

          <View style={{backgroundColor: theme.card, padding: 20, borderRadius: 20, elevation: 3}}>
              <Text style={{color: theme.text, marginBottom: 10, fontWeight:'600'}}>Mesajın</Text>
              <TextInput 
                  style={{backgroundColor: theme.inputBg, padding: 15, borderRadius: 12, color: theme.text, height: 150, textAlignVertical: 'top'}} 
                  placeholder="Buraya yazabilirsin..." 
                  placeholderTextColor={theme.subText}
                  value={message} 
                  onChangeText={setMessage} 
                  multiline
              />

              <TouchableOpacity onPress={gonder} disabled={loading} style={{backgroundColor: theme.primary, padding: 15, borderRadius: 12, alignItems: 'center', marginTop: 20}}>
                  <Text style={{color: '#fff', fontWeight: 'bold', fontSize: 16}}>
                      {loading ? "GÖNDERİLİYOR..." : "GÖNDER 🚀"}
                  </Text>
              </TouchableOpacity>
          </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}