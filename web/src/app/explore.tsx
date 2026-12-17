import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>SOBRE O PROJETO</Text>
        <Text style={styles.title}>Tecnologia se aprende na prática.</Text>
        <Text style={styles.description}>
          Este aplicativo foi desenvolvido para a atividade de frontend mobile da disciplina de
          Programação Orientada a Serviços, usando React Native com Expo.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>O que estou aprendendo</Text>
          <Text style={styles.cardItem}>01  Componentes e estilos com React Native</Text>
          <Text style={styles.cardItem}>02  Desenvolvimento para celular e navegador</Text>
          <Text style={styles.cardItem}>03  Organização de um projeto com Expo</Text>
        </View>

        <Text style={styles.footer}>Ana Alice · Infoweb · DIATINF/IFRN</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F7F1',
  },
  content: {
    flexGrow: 1,
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 18,
  },
  eyebrow: {
    color: '#39724A',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.8,
  },
  title: {
    color: '#17251B',
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -1,
  },
  description: {
    color: '#56635A',
    fontSize: 16,
    lineHeight: 25,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E1E9DF',
    borderRadius: 20,
    borderWidth: 1,
    padding: 20,
    gap: 16,
  },
  cardTitle: {
    color: '#14532D',
    fontSize: 18,
    fontWeight: '800',
  },
  cardItem: {
    color: '#435047',
    fontSize: 14,
    lineHeight: 21,
  },
  footer: {
    color: '#68756A',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
});
