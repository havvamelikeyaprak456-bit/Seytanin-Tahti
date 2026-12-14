import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '@/components/AppButton';
import { StageNote } from '@/components/StageNote';
import { screenStyles as styles } from '@/styles/screenStyles';
import { theme } from '@/theme/theme';

export default function Team() {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>TAKIMIM</Text>
        <Text style={styles.heading}>Ruh Çemberi</Text>
        <View style={styles.card}><Text style={styles.text}>TAKIM PUANI</Text><Text style={local.score}>0</Text><Text style={styles.text}>Henüz sözleşme imzalamadın.</Text></View>
        <StageNote>Takım kapasitesi, puan kuralı ve ekleme/çıkarma 3. gün; kalıcı kayıt 4. gün eklenecek. Kişisel kural için öğrenci numarası bekleniyor.</StageNote>
        <AppButton title="Kitaba Dön" onPress={() => router.navigate('/heroes')} />
      </ScrollView>
    </SafeAreaView>
  );
}

const local = StyleSheet.create({ score: { color: theme.colors.gold, fontSize: 54, fontFamily: theme.fonts.title, marginBottom: 16 } });
