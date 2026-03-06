import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, Modal, TextInput, ActivityIndicator, Alert, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { collection, addDoc, onSnapshot, query, orderBy, updateDoc, doc, increment, arrayUnion, arrayRemove, getDoc } from 'firebase/firestore';
import { db, auth } from '../firebaseConfig';
import { useTheme } from '../context/ThemeContext';
import { getForumStyles } from '../styles/forumStyles';

export default function Forum() {
  const router = useRouter();
  const { theme, isDark } = useTheme();
  const styles = getForumStyles(theme, isDark);

  const [posts, setPosts] = useState<any[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [newPost, setNewPost] = useState('');
  const [loading, setLoading] = useState(false);
  const currentUser = auth.currentUser;

  // Verileri Çek
  useEffect(() => {
    const q = query(collection(db, "forum"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setPosts(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  // 🔥 GÖNDERİ PAYLAŞMA KONTROLÜ (YENİLENDİ)
  const gonderiPaylasButonu = async () => {
      if (!currentUser) {
          Alert.alert("Giriş Yap", "Forumda paylaşım yapmak için giriş yapmalısın.", [
              { text: "Vazgeç" },
              { text: "Giriş Yap", onPress: () => router.push('/giris') }
          ]);
          return;
      }

      // Admin ise direkt geç
      if (currentUser.email === "sokrates.ts0@gmail.com") {
          setModalVisible(true);
          return;
      }

      // Standart kullanıcı ise Mavi Tik kontrolü yap
      try {
          const userDocRef = doc(db, "users", currentUser.uid);
          const userDocSnap = await getDoc(userDocRef);
          
          if (userDocSnap.exists() && userDocSnap.data().isVerified) {
              setModalVisible(true); // Onaylıysa aç
          } else {
              Alert.alert(
                  "Yetkisiz İşlem 🔒", 
                  "Forumda sadece 'Onaylı Hesaplar' (Mavi Tik) paylaşım yapabilir. Standart kullanıcılar sadece Pazar'ı kullanabilir.",
                  [
                      { text: "Tamam" },
                      { text: "Başvuru Yap", onPress: () => router.push('/hesabim') }
                  ]
              );
          }
      } catch (error) {
          Alert.alert("Hata", "Profil kontrol edilemedi.");
      }
  };

  const gonderiPaylas = async () => {
    if (!newPost.trim()) return Alert.alert("Hata", "Boş gönderi atılamaz.");
    
    setLoading(true);
    try {
      // Mavi tik durumunu tekrar al (Garanti olsun)
      const userDoc = await getDoc(doc(db, "users", currentUser.uid));
      const isVerified = userDoc.exists() ? userDoc.data().isVerified : false;
      const isAdmin = currentUser.email === "sokrates.ts0@gmail.com";

      await addDoc(collection(db, "forum"), {
        text: newPost,
        createdAt: new Date(),
        likes: 0,
        likedBy: [],
        author: currentUser.displayName || "Anonim",
        userId: currentUser.uid,
        isVerified: isVerified || isAdmin // Adminse de tikli görünsün
      });
      setNewPost('');
      setModalVisible(false);
    } catch (e) { Alert.alert("Hata", "Gönderilemedi. Yetkiniz olmayabilir."); }
    finally { setLoading(false); }
  };

  const begeniIslemi = async (item: any) => {
    if (!currentUser) return;
    const ref = doc(db, "forum", item.id);
    const begenenler = item.likedBy || [];
    const zatenBegendi = begenenler.includes(currentUser.uid);

    try {
        if (zatenBegendi) {
            await updateDoc(ref, { likes: increment(-1), likedBy: arrayRemove(currentUser.uid) });
        } else {
            await updateDoc(ref, { likes: increment(1), likedBy: arrayUnion(currentUser.uid) });
        }
    } catch (error) { console.log(error); }
  };

  const renderPost = ({ item }: { item: any }) => {
    const isLiked = item.likedBy?.includes(currentUser?.uid);

    return (
        <View style={styles.postCard}>
        <View style={styles.postHeader}>
            <TouchableOpacity style={{flexDirection:'row', alignItems:'center'}} onPress={() => router.push({ pathname: '/profil-goruntule', params: { userId: item.userId } })}>
                <View style={styles.avatar}><Ionicons name="person" size={18} color={theme.subText} /></View>
                <View style={{marginLeft: 10}}>
                    <View style={{flexDirection:'row', alignItems:'center'}}>
                        <Text style={styles.username}>{item.author}</Text>
                        {item.isVerified && <Ionicons name="checkmark-circle" size={14} color="#3742fa" style={{marginLeft:4}} />}
                    </View>
                    <Text style={styles.time}>{item.createdAt?.seconds ? new Date(item.createdAt.seconds * 1000).toLocaleDateString() : '...'}</Text>
                </View>
            </TouchableOpacity>
        </View>
        <Text style={styles.postText}>{item.text}</Text>
        <View style={styles.postFooter}>
            <TouchableOpacity style={styles.likeButton} onPress={() => begeniIslemi(item)}>
                <Ionicons name={isLiked ? "heart" : "heart-outline"} size={22} color={isLiked ? "#ff4757" : theme.subText} />
                <Text style={[styles.likeCount, {color: isLiked ? "#ff4757" : theme.text}]}>{item.likes || 0}</Text>
            </TouchableOpacity>
        </View>
        </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}><Ionicons name="arrow-back" size={28} color={theme.text} /></TouchableOpacity>
        <Text style={styles.headerTitle}>Kampüs Duvarı</Text>
        <View style={{width: 28}} /> 
      </View>

      <FlatList data={posts} renderItem={renderPost} keyExtractor={item => item.id} contentContainerStyle={{padding: 20, paddingBottom: 100}} />

      {/* FLOAT BUTTON - Tıklayınca Kontrol Yapar */}
      <TouchableOpacity style={styles.fab} onPress={gonderiPaylasButonu}>
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>

      <Modal animationType="slide" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
                <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>Yeni Gönderi</Text>
                    <TouchableOpacity onPress={() => setModalVisible(false)}><Ionicons name="close" size={24} color={theme.text} /></TouchableOpacity>
                </View>
                <TextInput style={styles.textInput} placeholder="Kampüse bir not bırak..." placeholderTextColor={theme.subText} multiline value={newPost} onChangeText={setNewPost} />
                <TouchableOpacity style={styles.sendButton} onPress={gonderiPaylas} disabled={loading}>
                    {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.sendButtonText}>PAYLAŞ</Text>}
                </TouchableOpacity>
            </View>
        </View>
      </Modal>
    </View>
  );
}