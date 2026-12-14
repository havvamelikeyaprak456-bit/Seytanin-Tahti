import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { AppButton } from '@/components/AppButton';
import { StageNote } from '@/components/StageNote';
import { screenStyles as styles } from '@/styles/screenStyles';

export default function HeroDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>{id === 'preview' ? 'Sözleşme taslağı' : 'Karakter verisi henüz yüklenmedi'}</Text>
        <StageNote>Bu bir gezinme önizlemesidir. 2. gün gerçek id ve API verisi bağlanacak; 3. gün stat barları ve takım işlemleri tamamlanacak.</StageNote>
        <View style={styles.card}><Text style={styles.text}>Portre, açıklama ve güç / savunma / büyü / hız değerleri burada gösterilecek.</Text></View>
        <AppButton title="Kitaba Dön" secondary onPress={() => router.canGoBack() ? router.back() : router.replace('/heroes')} />
        <View style={styles.divider} />
        <AppButton title="Takıma Ekle · 3. gün açılacak" disabled onPress={() => {}} />
      </ScrollView>
    </View>
  );
}
