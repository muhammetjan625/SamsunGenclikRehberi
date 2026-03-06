import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity, StatusBar, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../firebaseConfig';
import { useTheme } from '../context/ThemeContext';

export default function Duyurular() {
  const router = useRouter();
  const { theme, isDark } = useTheme();
  const [duyurular, setDuyurular] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "duyurular"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setDuyurular(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleBack = () => {
    router.canGoBack() ? router.back() : router.replace('/');
  };

  if (loading) return (
    <View style={{flex:1, justifyContent:'center', alignItems:'center', backgroundColor: isDark ? '#0f0c29' : '#f8f9fa'}}>
      <ActivityIndicator size="large" color={theme.primary} />
    </View>
  );

  return (
    <View style={{flex: 1, backgroundColor: isDark ? '#0f0c29' : '#f8f9fa'}}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
      
      {/* V3 MODERN HEADER */}
      <View style={{
          paddingTop: Platform.OS === 'ios' ? 60 : 50,
          paddingHorizontal: 25,
          paddingBottom: 20,
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: isDark ? 'rgba(15, 12, 41, 0.8)' : 'rgba(255, 255, 255, 0.8)',
      }}>
        <TouchableOpacity 
          onPress={handleBack} 
          style={{
            width: 45, height: 45, borderRadius: 22.5, 
            backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
            justifyContent: 'center', alignItems: 'center'
          }}
        >
          <Ionicons name="chevron-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={{fontSize: 26, fontWeight: '900', color: theme.text, marginLeft: 20, letterSpacing: -0.5}}>Duyurular</Text>
      </View>

      <FlatList
        data={duyurular}
        keyExtractor={item => item.id}
        contentContainerStyle={{padding: 20, paddingBottom: 100}}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
            <View style={{alignItems:'center', marginTop: 100}}>
                <Ionicons name="megaphone-outline" size={60} color={theme.subText} style={{opacity: 0.3}} />
                <Text style={{color:theme.subText, marginTop:15, fontSize: 16}}>Henüz bir duyuru paylaşılmadı.</Text>
            </View>
        }
        renderItem={({ item }) => (
          <View style={{
              backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : '#fff',
              padding: 20,
              borderRadius: 28,
              marginBottom: 15,
              borderWidth: 1,
              borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0,0,0,0.05)',
              shadowColor: "#000",
              shadowOpacity: isDark ? 0 : 0.05,
              shadowRadius: 10,
              elevation: 2
          }}>
            <View style={{flexDirection:'row', justifyContent:'space-between', alignItems: 'center', marginBottom: 12}}>
                <View style={{backgroundColor: `${theme.primary}20`, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8}}>
                    <Text style={{color: theme.primary, fontSize: 10, fontWeight: 'bold'}}>KAMPÜS</Text>
                </View>
                <Text style={{color: theme.subText, fontSize: 12}}>{new Date(item.createdAt?.seconds * 1000).toLocaleDateString('tr-TR')}</Text>
            </View>

            <View style={{flexDirection:'row', justifyContent:'space-between', marginBottom:8}}>
                <Text style={{fontSize: 18, fontWeight: 'bold', color: theme.text, flex: 1, lineHeight: 24}}>{item.title}</Text>
                {item.isPinned && <Ionicons name="pin" size={18} color="#ff9f43" style={{marginLeft: 10}} />}
            </View>

            <Text style={{color: isDark ? 'rgba(255,255,255,0.7)' : '#57606f', fontSize: 14, lineHeight: 22}}>
                {item.text || item.description || item.content}
            </Text>
          </View>
        )}
      />
    </View>
  );
}