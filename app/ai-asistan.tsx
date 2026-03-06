import React from 'react';
import { View, Text, TouchableOpacity, StatusBar, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';

export default function AiAsistan() {
  const router = useRouter();
  const { theme, isDark } = useTheme();

  return (
    <View style={{flex: 1, backgroundColor: theme.background}}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      {/* HEADER (Geri Dön Butonu) */}
      <View style={{paddingTop: 50, paddingHorizontal: 20}}>
         <TouchableOpacity 
            onPress={() => router.back()} 
            style={{
                width: 45, height: 45, 
                justifyContent:'center', alignItems:'center',
                backgroundColor: theme.card,
                borderRadius: 15,
                borderWidth: 1, borderColor: theme.border
            }}
         >
             <Ionicons name="arrow-back" size={24} color={theme.text} />
         </TouchableOpacity>
      </View>

      {/* İÇERİK MERKEZİ */}
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', padding: 30}}>
         
         {/* İKON EFEKTİ */}
         <View style={{position: 'relative', marginBottom: 40}}>
             {/* Arkadaki Parlama Efekti */}
             <LinearGradient
                 colors={[theme.primary, 'transparent']}
                 style={{
                     position: 'absolute',
                     width: 150, height: 150,
                     borderRadius: 75,
                     top: -15, left: -15,
                     opacity: 0.3
                 }}
             />
             
             {/* Ana İkon */}
             <LinearGradient
                 colors={['#a29bfe', '#6c5ce7']}
                 style={{
                     width: 120, height: 120,
                     borderRadius: 60,
                     justifyContent: 'center', alignItems: 'center',
                     elevation: 20, 
                     shadowColor: '#6c5ce7', shadowOpacity: 0.5, shadowRadius: 20,
                     borderWidth: 2, borderColor: '#fff'
                 }}
             >
                 <Ionicons name="sparkles" size={50} color="#fff" />
             </LinearGradient>

             {/* Küçük Süs İkonu */}
             <View style={{
                 position: 'absolute', bottom: 0, right: 0, 
                 backgroundColor: theme.background, 
                 borderRadius: 20, padding: 5
             }}>
                 <Ionicons name="construct" size={24} color="#ff9f43" />
             </View>
         </View>

         {/* BAŞLIK VE METİN */}
         <Text style={{
             fontSize: 28, 
             fontWeight: 'bold', 
             color: theme.text, 
             marginBottom: 10, 
             textAlign: 'center'
         }}>
             Yapay Zeka <Text style={{color: theme.primary}}>Yolda!</Text> 🚀
         </Text>

         <Text style={{
             fontSize: 16, 
             color: theme.subText, 
             textAlign: 'center', 
             lineHeight: 24, 
             marginBottom: 40
         }}>
             Samsun'un en zeki asistanı <Text style={{fontWeight:'bold', color: theme.text}}>OMÜ Asistan</Text> şu an eğitim sürecinde. 
             {"\n\n"}
             Çok yakında üniversite, şehir, ulaşım ve yemek hakkında her şeyi ona sorabileceksin!
         </Text>

         {/* BUTON */}
         <TouchableOpacity
             onPress={() => router.back()}
             activeOpacity={0.8}
             style={{
                 width: '100%',
                 backgroundColor: theme.card,
                 paddingVertical: 18,
                 borderRadius: 20,
                 borderWidth: 1, 
                 borderColor: theme.primary,
                 alignItems: 'center',
                 shadowColor: theme.primary,
                 shadowOpacity: 0.2,
                 shadowRadius: 10,
                 elevation: 5
             }}
         >
             <Text style={{color: theme.primary, fontWeight: 'bold', fontSize: 16}}>
                 Sabırsızlanıyorum! 😎
             </Text>
         </TouchableOpacity>

      </View>

      {/* ALT BİLGİ */}
      <View style={{paddingBottom: 40, alignItems: 'center'}}>
          <Text style={{color: theme.subText, fontSize: 12}}>
              v1.0.0 • Powered by Gemini AI • © 2026 #MOMO Ekibi
          </Text>
      </View>

    </View>
  );
}