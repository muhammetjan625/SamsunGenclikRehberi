import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter, usePathname } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export const NavigationDock = ({ theme, styles: externalStyles }: any) => {
  const router = useRouter();
  const pathname = usePathname();

  // 🛡️ KORUMA: Eğer dışarıdan styles gelmezse veya eksikse uygulamanın çökmesini engeller
  const styles = externalStyles || localStyles;

  const DockBtn = ({ icon, label, targetPath }: any) => {
    const isActive = pathname === targetPath;
    return (
      <TouchableOpacity 
        style={[styles.dockItem, isActive && styles.activeDockItem]} 
        onPress={() => router.push(targetPath as any)}
      >
        <Ionicons 
          name={isActive ? icon.replace('-outline', '') : icon} 
          size={24} 
          color={isActive ? theme.primary : (theme.tabIcon || '#8E8E93')} 
        />
        {isActive && (
          <Text style={{color: theme.primary, fontSize: 10, fontWeight: 'bold', marginTop: 2}}>
            {label}
          </Text>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.dockBar}>
      <DockBtn icon="school-outline" label="OMÜ" targetPath="/kampus" />
      <DockBtn icon="calendar-outline" label="Takvim" targetPath="/etkinlikler" />
      <DockBtn icon="home-outline" label="Ana Sayfa" targetPath="/" />
      <DockBtn icon="pricetag-outline" label="Fırsat" targetPath="/firsatlar" />
      <DockBtn icon="person-outline" label="Profil" targetPath="/hesabim" />
    </View>
  );
};

// 🛠️ Yedek Stiller (Hata almamak için)
const localStyles = StyleSheet.create({
  dockBar: {
    position: 'absolute', bottom: 35, left: 25, right: 25, height: 80,
    backgroundColor: 'rgba(15, 12, 41, 0.98)', borderRadius: 32,
    flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', elevation: 10
  },
  dockItem: { alignItems: 'center', justifyContent: 'center', padding: 10 },
  activeDockItem: { backgroundColor: 'rgba(108, 92, 231, 0.15)', borderRadius: 18 }
});