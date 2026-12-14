import { router } from 'expo-router';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '@/components/AppButton';
import { project } from '@/config/project';
import { theme } from '@/theme/theme';

export default function Welcome() {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>DEVIL’S DESK · DOT311</Text>
        <Text style={styles.title}>{project.title}</Text>
        <Text style={styles.subtitle}>Bir gece. Altı ruh. Senin kararın.</Text>
        <Image source={require('../../assets/images/temporary-throne.png')} style={styles.artwork} resizeMode="contain" accessibilityLabel="Geçici görsel: mumlarla çevrili bir taht ve açık ruhlar kitabı" />
        <View style={styles.quoteBox}>
          <Text style={styles.quote}>“Vaktimiz az. Kimi çağırıyoruz?”</Text>
          <Text style={styles.description}>Tahtını geri almak için ruhlar kitabını aç. Her sözleşme yeni bir seçim.</Text>
        </View>
        <AppButton title="Takımını Kur" onPress={() => router.replace('/heroes')} />
        <Text style={styles.phase}>{project.phase}</Text>
        <Text style={styles.note}>Geçici görsel · Figma tasarımı ve son görsel 4. gün uygulanacak.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: 24, paddingBottom: 28, flexGrow: 1, justifyContent: 'center' },
  eyebrow: { color: theme.colors.gold, textAlign: 'center', fontSize: 12, letterSpacing: 3, marginBottom: 18 },
  title: { fontFamily: theme.fonts.title, color: theme.colors.parchment, fontSize: 36, textAlign: 'center', marginBottom: 10 },
  subtitle: { color: theme.colors.muted, textAlign: 'center', fontSize: 16 },
  artwork: { width: '100%', aspectRatio: 1, maxHeight: 300, marginVertical: 16 },
  quoteBox: { marginBottom: 24 },
  quote: { color: theme.colors.gold, fontFamily: theme.fonts.title, fontSize: 21, textAlign: 'center', marginBottom: 12 },
  description: { color: theme.colors.muted, textAlign: 'center', fontSize: 16, lineHeight: 23 },
  phase: { color: theme.colors.gold, fontSize: 12, textAlign: 'center', marginTop: 18 },
  note: { color: theme.colors.muted, textAlign: 'center', fontSize: 12, lineHeight: 18, marginTop: 10 },
});
