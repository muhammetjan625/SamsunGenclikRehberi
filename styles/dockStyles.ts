import { StyleSheet, Dimensions, Platform } from 'react-native';

const { width } = Dimensions.get('window');

export const getDockStyles = (theme: any, isDark: boolean) => StyleSheet.create({
    dockBar: {
        position: 'absolute',
        bottom: Platform.OS === 'ios' ? 30 : 20,
        alignSelf: 'center',
        width: width * 0.92,
        height: 70,
        borderRadius: 35,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingHorizontal: 15,
        // 🔥 BURASI KRİTİK: Cam efektini daha belirgin yaptık
        backgroundColor: isDark ? 'rgba(28, 28, 45, 0.92)' : 'rgba(255, 255, 255, 0.92)',
        borderWidth: 1.5,
        borderColor: isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.08)',
        // 🔥 GÖLGE: Derinlik hissi için
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: isDark ? 0.6 : 0.15,
        shadowRadius: 16,
        elevation: 10,
    },
    dockItem: {
        width: 50,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 25,
    },
    activeDockItem: {
        // 🔥 AKTİF İKON ARKASI HAFİF PARLAMA
        backgroundColor: isDark ? 'rgba(108, 92, 231, 0.15)' : 'rgba(55, 66, 250, 0.1)',
        width: 55,
        height: 55,
        borderRadius: 20,
    },
    dockIconText: {
        fontSize: 10,
        fontWeight: 'bold',
        marginTop: 2,
        color: theme.primary,
    }
});