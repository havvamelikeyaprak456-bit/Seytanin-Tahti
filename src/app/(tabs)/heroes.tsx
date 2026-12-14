import { router } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppButton } from '@/components/AppButton';
import { StageNote } from '@/components/StageNote';
import { screenStyles as styles } from '@/styles/screenStyles';

export default function Heroes() {
  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>KARAKTERLER</Text>
        <Text style={styles.heading}>Ruhlar Kitabı</Text>
        <StageNote>Bugün ekranların yerleşimini ve aralarındaki geçişi kuruyoruz. Gerçek karakter verileri, arama ve rol filtreleri 2. gün eklenecek.</StageNote>
        <View style={styles.card}>
          <Text style={styles.heading}>Sözleşmeler hazırlanıyor</Text>
          <Text style={styles.text}>Bu alan API’den gelecek karakter kartları için ayrıldı. Karakter bilgileri elle yazılmayacak.</Text>
          <AppButton title="Detay ekranını önizle" onPress={() => router.push({ pathname: '/hero/[id]', params: { id: 'preview' } })} />
        </View>
        <AppButton title="Takımım ekranına git" secondary onPress={() => router.navigate('/team')} />
      </ScrollView>
    </SafeAreaView>
  );
}
