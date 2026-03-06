import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Keyboard, TouchableWithoutFeedback, StatusBar, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { getHesaplamaStyles } from '../styles/hesaplamaStyles';

export default function Hesaplama() {
  const router = useRouter();
  const { theme, isDark } = useTheme();
  const styles = getHesaplamaStyles(theme, isDark);

  const [vize, setVize] = useState('');
  const [final, setFinal] = useState('');
  const [gano, setGano] = useState(''); 
  const [ortalama, setOrtalama] = useState<number | null>(null);
  const [harfNotu, setHarfNotu] = useState('');
  const [durum, setDurum] = useState<'gecti' | 'kaldi' | 'sartli' | null>(null);

  const hesapla = () => {
    Keyboard.dismiss();
    const v = parseFloat(vize);
    const f = parseFloat(final);
    const g = parseFloat(gano) || 0;

    if (isNaN(v) || isNaN(f)) { 
        Alert.alert("Hata", "Notları eksiksiz gir kanka."); 
        return; 
    }

    const ort = (v * 0.4) + (f * 0.6);
    setOrtalama(ort);

    let harf = '';
    let sonuc: 'gecti' | 'kaldi' | 'sartli' = 'kaldi';

    // 🔥 OMÜ & SAMÜ Standart Harf ve Geçme Mantığı
    if (f < 50) { 
        harf = 'FF'; sonuc = 'kaldi'; 
    } else if (ort >= 90) { 
        harf = 'AA'; sonuc = 'gecti'; 
    } else if (ort >= 85) { 
        harf = 'BA'; sonuc = 'gecti'; 
    } else if (ort >= 80) { 
        harf = 'BB'; sonuc = 'gecti'; 
    } else if (ort >= 75) { 
        harf = 'CB'; sonuc = 'gecti'; 
    } else if (ort >= 70) { 
        harf = 'CC'; sonuc = 'gecti'; 
    } else if (ort >= 60) { 
        harf = 'DC'; 
        sonuc = g >= 2.0 ? 'gecti' : 'sartli'; 
    } else if (ort >= 50) { 
        harf = 'DD'; 
        sonuc = g >= 2.0 ? 'gecti' : 'sartli';
    } else { 
        harf = 'FF'; sonuc = 'kaldi'; 
    }

    setHarfNotu(harf);
    setDurum(sonuc);
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>
        <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
        <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()}>
                <Ionicons name="arrow-back" size={28} color={theme.text} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Notmatik V3</Text>
        </View>

        <View style={styles.content}>
          <View style={styles.inputContainer}>
            <View style={styles.inputBox}>
                <Text style={styles.label}>Vize (%40)</Text>
                <TextInput style={styles.input} placeholder="0" placeholderTextColor={theme.subText} keyboardType="numeric" value={vize} onChangeText={setVize}/>
            </View>
            <View style={styles.inputBox}>
                <Text style={styles.label}>Final (%60)</Text>
                <TextInput style={styles.input} placeholder="0" placeholderTextColor={theme.subText} keyboardType="numeric" value={final} onChangeText={setFinal}/>
            </View>
          </View>

          <View style={[styles.inputBox, { width: '100%', marginTop: 15 }]}>
                <Text style={styles.label}>Mevcut GANO (Örn: 2.34)</Text>
                <TextInput style={styles.input} placeholder="2.00" placeholderTextColor={theme.subText} keyboardType="numeric" value={gano} onChangeText={setGano}/>
          </View>

          <TouchableOpacity style={[styles.calculateButton, { backgroundColor: '#3742fa' }]} onPress={hesapla}>
            <Text style={styles.buttonText}>HESAPLA</Text>
          </TouchableOpacity>

          {ortalama !== null && (
            <View style={[styles.resultCard, { borderColor: durum === 'gecti' ? '#2ed573' : durum === 'sartli' ? '#f1c40f' : '#ff4757', borderWidth: 2 }]}>
              <Text style={styles.averageTitle}>Ortalamanız</Text>
              <Text style={styles.averageScore}>{ortalama.toFixed(2)}</Text>
              
              <Text style={[styles.statusText, { color: durum === 'gecti' ? '#2ed573' : durum === 'sartli' ? '#f1c40f' : '#ff4757' }]}>
                {durum === 'gecti' ? 'Tebrikler, Geçtiniz! 🎉' : 
                 durum === 'sartli' ? 'Şartlı Geçtiniz (GANO 2.0 Altı Kalır) ⚠️' : 
                 'Maalesef Kaldınız 😔'}
              </Text>

              <View style={{ backgroundColor: durum === 'gecti' ? '#2ed573' : durum === 'sartli' ? '#f1c40f' : '#ff4757', paddingHorizontal: 20, paddingVertical: 5, borderRadius: 10, marginTop: 10 }}>
                <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 24 }}>{harfNotu}</Text>
              </View>
            </View>
          )}

          <Text style={styles.infoText}>
            * DC ve DD notları GANO 2.00 ve üzeri olduğunda başarılı sayılır. Final notu 50 altındaysa FF sayılır.
          </Text>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}