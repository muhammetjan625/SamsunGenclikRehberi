import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' }, // Fotoğraflar siyah arka planda daha iyi durur
  
  // Üst Kısım (Header)
  header: {
    position: 'absolute', top: 50, left: 20, zIndex: 10,
    backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 20, padding: 8
  },
  closeButton: { padding: 5 },

  // İçerik Alanı
  scrollContent: { paddingBottom: 50 },
  
  // Büyük Resim
  imageContainer: { width: '100%', height: 400, backgroundColor: '#1a1a1a' },
  image: { width: '100%', height: '100%', resizeMode: 'cover' },

  // Bilgi Kartı (Aşağıdan yukarı kayan kısım)
  infoCard: {
    backgroundColor: '#1a1a1a', 
    borderTopLeftRadius: 30, borderTopRightRadius: 30,
    marginTop: -30, // Resmin üstüne hafif binmesi için
    padding: 25,
    minHeight: 500
  },

  // Başlık ve Tarih
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 10 },
  dateRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  dateBadge: { 
    backgroundColor: '#ff4757', paddingHorizontal: 12, paddingVertical: 6, 
    borderRadius: 8, marginRight: 15
  },
  dateText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },

  // Aksiyon Butonları (Link, Harita)
  actionRow: { flexDirection: 'row', marginBottom: 25, justifyContent: 'space-between' },
  actionButton: { 
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingVertical: 12, borderRadius: 12, marginHorizontal: 5
  },
  actionText: { color: '#fff', fontWeight: 'bold', marginLeft: 8, fontSize: 14 },

  // Açıklama Metni
  descTitle: { color: '#747d8c', fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  descText: { color: '#dfe4ea', fontSize: 16, lineHeight: 26 },

  // Alt Bilgi
  footer: { marginTop: 30, borderTopWidth: 1, borderTopColor: '#333', paddingTop: 20 },
  footerText: { color: '#555', textAlign: 'center', fontSize: 12 }
});