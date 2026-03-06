import { StyleSheet, Dimensions } from 'react-native';

export const getFirsatStyles = (theme: any, isDark: boolean) => StyleSheet.create({
    container: { flex: 1, backgroundColor: isDark ? '#0f0c29' : '#f8f9fa' },
    header: { paddingTop: 60, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
    backButton: { width: 45, height: 45, borderRadius: 15, backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#fff', justifyContent: 'center', alignItems: 'center', elevation: 2 },
    headerTitle: { fontSize: 24, fontWeight: '900', color: theme.text, marginLeft: 15 },
    subTitle: { fontSize: 14, color: theme.subText, marginBottom: 20, fontWeight: '600' },
    firsatCard: { backgroundColor: isDark ? '#1e272e' : '#fff', borderRadius: 25, marginBottom: 20, overflow: 'hidden', elevation: 5 },
    cardImage: { width: '100%', height: 200 },
    cardGradient: { position: 'absolute', top: 0, left: 0, right: 0, height: 200, padding: 20, justifyContent: 'space-between' },
    discountBadge: { alignSelf: 'flex-start', backgroundColor: '#ff4757', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
    discountText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
    cardTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
    cardDesc: { color: 'rgba(255,255,255,0.8)', fontSize: 13, marginTop: 5 },
    cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15 },
    infoRow: { flexDirection: 'row', alignItems: 'center' },
    footerText: { color: theme.subText, fontSize: 12, marginLeft: 5 },
    useButton: { backgroundColor: theme.primary, paddingHorizontal: 15, paddingVertical: 8, borderRadius: 12 },
    useButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 12 }
});