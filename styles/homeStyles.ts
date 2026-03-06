import { StyleSheet, Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');

// Premium Renk Paleti
export const COLORS = {
  background: '#050505',
  surface: '#121214',
  surfaceLight: '#1C1C1E',
  primary: '#6c5ce7',
  primaryLight: 'rgba(108, 92, 231, 0.15)',
  secondary: '#00b894',
  accent: '#ff9f0a',
  danger: '#ff375f',
  textMain: '#FFFFFF',
  textSecondary: '#8E8E93',
  textMuted: '#48484A',
  border: '#2C2C2E',
  glass: 'rgba(255, 255, 255, 0.03)',
};

export const getHomeStyles = (theme: any, isDark: boolean) => StyleSheet.create({
  // --- ANA KONTEYNER ---
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  contentContainer: {
    paddingBottom: 160, // Dock bar için geniş boşluk
  },

  // --- GÜÇLÜ HEADER TASARIMI ---
  headerWrapper: {
    paddingTop: Platform.OS === 'ios' ? 50 : 30,
    backgroundColor: COLORS.background,
    zIndex: 100,
  },
  headerMain: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    height: 80,
  },
  headerLeft: {
    flex: 1,
  },
  dateText: {
    color: COLORS.textSecondary,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 2,
  },
  welcomeText: {
    color: COLORS.textMain,
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -0.8,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: COLORS.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  profileAnchor: {
    width: 52,
    height: 52,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    padding: 2,
    marginLeft: 15,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 13,
  },
  activeIndicator: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: COLORS.background,
  },
  activeIndicatorText: {
    fontSize: 9,
    fontWeight: '900',
    color: '#000',
  },

  // --- GELİŞMİŞ DUYURU SİSTEMİ (TICKER) ---
  tickerWrapper: {
    height: 40,
    backgroundColor: COLORS.primaryLight,
    marginVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5,
    borderColor: 'rgba(108, 92, 231, 0.3)',
  },
  tickerLabel: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    height: '100%',
    justifyContent: 'center',
    zIndex: 10,
  },
  tickerLabelText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '900',
  },
  tickerScroll: {
    flex: 1,
  },
  tickerItem: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '700',
    marginRight: 60,
  },

  // --- GRID MENÜ (PROFESYONEL BENTO) ---
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginTop: 25,
    marginBottom: 15,
  },
  sectionTitle: {
    color: COLORS.textMain,
    fontSize: 20,
    fontWeight: '800',
  },
  sectionLink: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  bentoGrid: {
    paddingHorizontal: 20,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  bentoCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 28,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  bentoLarge: { width: '100%', height: 160 },
  bentoSmall: { width: (width - 56) / 2, height: 180 },
  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  cardTitle: {
    color: COLORS.textMain,
    fontSize: 16,
    fontWeight: '800',
  },
  cardDesc: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 4,
    lineHeight: 16,
  },

  // --- ETKİNLİK KARTI (PREMIUM) ---
  featuredWrapper: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  eventMainCard: {
    height: 320,
    borderRadius: 40,
    overflow: 'hidden',
    backgroundColor: COLORS.surfaceLight,
  },
  eventImg: { width: '100%', height: '100%' },
  glassOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
    padding: 30,
    justifyContent: 'flex-end',
  },
  eventBadge: {
    position: 'absolute',
    top: 25,
    left: 25,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 12,
    backdropFilter: 'blur(10px)',
  },
  eventBadgeText: { color: '#fff', fontSize: 10, fontWeight: '900' },
  eventTitle: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '900',
    lineHeight: 38,
  },
  eventRow: {
    flexDirection: 'row',
    marginTop: 15,
    alignItems: 'center',
  },
  eventInfoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  eventInfoText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 13,
    marginLeft: 8,
    fontWeight: '600',
  },

  // --- DOCK BAR (APPLE STYLE) ---
  dockPosition: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    height: 85,
    backgroundColor: 'rgba(20, 20, 22, 0.85)',
    borderRadius: 35,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    elevation: 25,
    shadowColor: '#000',
    shadowOpacity: 0.5,
    shadowRadius: 20,
  },
  dockItem: {
    width: 60,
    height: 60,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dockItemActive: {
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.4,
    shadowRadius: 10,
  },
  centerAction: {
    width: 70,
    height: 70,
    borderRadius: 25,
    backgroundColor: COLORS.primary,
    marginTop: -40,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 5,
    borderColor: COLORS.background,
  },

  // --- DURUM YÖNETİMİ (LOADING/EMPTY) ---
  shimmer: {
    width: '100%',
    height: 200,
    backgroundColor: COLORS.surface,
    borderRadius: 25,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 50,
  },
  emptyTitle: {
    color: COLORS.textMuted,
    fontSize: 16,
    fontWeight: '700',
    marginTop: 15,
  }
});