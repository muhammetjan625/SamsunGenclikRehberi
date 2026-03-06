import { StyleSheet, Platform } from 'react-native';

export const getEtkinlikStyles = (theme: any, isDark: boolean) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: isDark ? '#0f0c29' : '#f8f9fa',
    },
    // Sayfanın üste değmesini engelleyen alan
    headerContainer: {
        paddingTop: Platform.OS === 'ios' ? 60 : 50, // iOS ve Android için güvenli boşluk
        paddingHorizontal: 25,
        paddingBottom: 20,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '900',
        color: theme.text,
        letterSpacing: -1,
    },
    scrollContent: {
        paddingBottom: 100,
        paddingHorizontal: 20,
    },
    // Etkinlik Kartları (Glassmorphism)
    eventCard: {
        backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.8)',
        borderRadius: 24,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)',
        overflow: 'hidden',
        elevation: 5,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },
    imageStyle: {
        width: '100%',
        height: 180,
    },
    cardDetails: {
        padding: 15,
    },
    eventDateBadge: {
        position: 'absolute',
        top: 15,
        right: 15,
        backgroundColor: 'rgba(0,0,0,0.6)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    dateText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: 'bold',
    },
    eventTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: theme.text,
        marginBottom: 5,
    },
    eventLocation: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    locationText: {
        fontSize: 13,
        color: theme.subText,
        marginLeft: 5,
    }
});
