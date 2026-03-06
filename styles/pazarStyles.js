import { StyleSheet, Dimensions, Platform } from 'react-native';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 50) / 2; // Daha havadar bir boşluk için

export const getPazarStyles = (theme: any, isDark: boolean) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: isDark ? '#0b0e11' : '#f0f2f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Platform.OS === 'ios' ? 60 : 50,
    paddingBottom: 20,
    paddingHorizontal: 25,
    backgroundColor: isDark ? '#0b0e11' : '#fff',
    borderBottomWidth: 1,
    borderBottomColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
    zIndex: 10,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: theme.text,
    letterSpacing: -0.5,
  },
  
  // ÜRÜN LİSTESİ
  listContainer: {
    paddingHorizontal: 15,
    paddingTop: 15,
    paddingBottom: 120,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  
  // ÜRÜN KARTI (Premium Glassmorphism)
  productCard: {
    width: CARD_WIDTH,
    backgroundColor: isDark ? 'rgba(255, 255, 255, 0.04)' : '#fff',
    borderRadius: 25,
    marginBottom: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0,0,0,0.04)',
    // Gölge Efekti
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: isDark ? 0.3 : 0.05,
    shadowRadius: 15,
    elevation: 5,
  },
  productImage: {
    width: '100%',
    height: 160,
    backgroundColor: isDark ? '#1c1f26' : '#f0f2f5',
  },
  productInfo: {
    padding: 12,
  },
  productPrice: {
    fontSize: 18,
    fontWeight: '900',
    color: '#2ed573', // Daha canlı bir yeşil
  },
  productTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.text,
    marginTop: 4,
    height: 36,
    lineHeight: 18,
  },
  sellerButton: {
    marginTop: 10,
    paddingVertical: 8,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  sellerText: {
    fontSize: 11,
    fontWeight: '800',
    marginLeft: 6,
    textTransform: 'uppercase',
  },

  // FAB (Neon Yeşil Ekleme Butonu)
  fab: {
    position: 'absolute',
    bottom: 40,
    right: 25,
    width: 65,
    height: 65,
    borderRadius: 32.5,
    backgroundColor: '#2ed573',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#2ed573',
    shadowOpacity: 0.5,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 5 },
  },

  // MODAL (YENİ NESİL)
  modalOverlay: { 
    flex: 1, 
    backgroundColor: 'rgba(0,0,0,0.85)', 
    justifyContent: 'flex-end' // Aşağıdan yukarı açılan modern görünüm
  },
  modalContent: { 
    backgroundColor: isDark ? '#1c1f26' : '#fff', 
    borderTopLeftRadius: 40, 
    borderTopRightRadius: 40, 
    padding: 25,
    paddingBottom: 50,
    minHeight: '80%'
  },
  modalTitle: { 
    fontSize: 24, 
    fontWeight: '900', 
    color: theme.text, 
    marginBottom: 25, 
    textAlign: 'center' 
  },
  input: {
    backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : '#f8f9fa',
    color: theme.text,
    padding: 16,
    borderRadius: 18,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
    fontSize: 15,
  },
  imagePicker: {
    height: 180,
    backgroundColor: isDark ? 'rgba(255,255,255,0.02)' : '#f8f9fa',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 2,
    borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
    borderStyle: 'dashed',
  },
  saveButton: { 
    backgroundColor: '#3742fa', 
    padding: 18, 
    borderRadius: 20, 
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#3742fa',
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  saveButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  closeButton: { padding: 15, alignItems: 'center', marginTop: 10 },
  closeButtonText: { color: theme.subText, fontSize: 14, fontWeight: '600' },
});