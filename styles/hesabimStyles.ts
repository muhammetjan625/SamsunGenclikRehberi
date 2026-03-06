import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const getHesabimStyles = (theme: any, isDark: boolean) => StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  scrollView: {
    flex: 1,
  },
  // --- Üst Profil Alanı ---
  headerGradient: {
    paddingTop: 80,
    paddingBottom: 60,
    borderBottomLeftRadius: 60,
    borderBottomRightRadius: 60,
    alignItems: 'center',
    elevation: 25,
    shadowColor: theme.primary,
    shadowOpacity: 0.5,
    shadowRadius: 25,
  },
  avatarContainer: {
    position: 'relative',
    padding: 8,
    borderRadius: 70,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.5)',
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#eee',
  },
  // SEVİYE ROZETİ FIX (Tam Orta)
  levelBadge: {
    position: 'absolute',
    bottom: -15,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  levelBadgeInner: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 15,
    borderWidth: 3,
    borderColor: '#fff',
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  levelText: {
    fontSize: 12,
    fontWeight: '900',
    color: '#000',
    textTransform: 'uppercase',
  },
  userName: {
    fontSize: 28,
    fontWeight: '900',
    color: '#fff',
    marginTop: 25,
    letterSpacing: 0.8,
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 5,
  },
  userStatus: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 8,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
  // --- İstatistik Paneli ---
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    backgroundColor: isDark ? '#1a1a2e' : '#fff',
    marginTop: -45,
    alignSelf: 'center',
    borderRadius: 35,
    padding: 25,
    elevation: 15,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 15,
    borderWidth: 1,
    borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statDivider: {
    width: 1,
    height: '70%',
    backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : '#eee',
    alignSelf: 'center',
  },
  statNumber: {
    fontSize: 22,
    fontWeight: '900',
  },
  statLabel: {
    fontSize: 10,
    color: '#888',
    fontWeight: '800',
    marginTop: 6,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  // --- Bölüm Başlıkları ---
  section: {
    marginTop: 40,
    paddingHorizontal: 25,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  // --- Menü Grubu ---
  menuGroup: {
    backgroundColor: isDark ? '#1a1a2e' : '#fff',
    borderRadius: 30,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: isDark ? 'rgba(255,255,255,0.05)' : '#f0f0f0',
    elevation: 3,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: isDark ? 'rgba(255,255,255,0.05)' : '#f9f9f9',
  },
  iconWrapper: {
    width: 45,
    height: 45,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuItemText: {
    flex: 1,
    marginLeft: 18,
    fontSize: 16,
    fontWeight: '700',
  },
  // --- Çıkış Butonu ---
  logoutButton: {
    marginVertical: 40,
    marginHorizontal: 25,
    padding: 22,
    borderRadius: 25,
    backgroundColor: isDark ? 'rgba(255, 71, 87, 0.1)' : '#fff5f5',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 71, 87, 0.2)',
  },
  logoutText: {
    color: '#ff4757',
    fontSize: 17,
    fontWeight: '900',
    marginLeft: 12,
  }
});