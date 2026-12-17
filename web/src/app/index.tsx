import { Link } from 'expo-router';
import { ScrollView, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const technologies = ['React Native', 'Expo', 'TypeScript'];

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.brand}>
          <View style={styles.monogram}>
            <Text style={styles.monogramText}>AA</Text>
          </View>
          <View>
            <Text style={styles.brandTitle}>PORTFÓLIO</Text>
            <Text style={styles.brandSubtitle}>DESENVOLVIMENTO MOBILE</Text>
          </View>
        </View>

        <View style={styles.intro}>
          <Text style={styles.eyebrow}>OLÁ, EU SOU A</Text>
          <Text style={styles.name}>Ana Alice</Text>
          <Text style={styles.role}>Estudante de Infoweb</Text>
          <Text style={styles.description}>
            Estou aprendendo a criar experiências para celular e web. Este é meu primeiro projeto
            com React Native e Expo.
          </Text>
        </View>

        <View style={styles.projectCard}>
          <Text style={styles.cardEyebrow}>MEU PRIMEIRO PROJETO</Text>
          <Text style={styles.cardTitle}>Aprender criando.</Text>
          <Text style={styles.cardDescription}>
            Uma aplicação feita como parte da disciplina de Programação Orientada a Serviços.
          </Text>
          <View style={styles.technologyList}>
            {technologies.map((technology) => (
              <View key={technology} style={styles.technologyBadge}>
                <Text style={styles.technologyText}>{technology}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.links}>
          <Link href="https://github.com/0lice" asChild>
            <Pressable accessibilityRole="link" style={styles.linkButton}>
              <Text style={styles.linkText}>GitHub</Text>
            </Pressable>
          </Link>
          <Link href="https://www.linkedin.com/in/ana-alice-ab7499342/" asChild>
            <Pressable accessibilityRole="link" style={styles.linkButton}>
              <Text style={styles.linkText}>LinkedIn</Text>
            </Pressable>
          </Link>
        </View>

        <Text style={styles.footer}>DIATINF · IFRN</Text>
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
    paddingHorizontal: 24,
    paddingVertical: 28,
    gap: 30,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  monogram: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#14532D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  monogramText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1,
  },
  brandTitle: {
    color: '#14532D',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  brandSubtitle: {
    color: '#68756A',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1,
    marginTop: 3,
  },
  intro: {
    gap: 8,
  },
  eyebrow: {
    color: '#39724A',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.8,
  },
  name: {
    color: '#17251B',
    fontSize: 42,
    fontWeight: '800',
    letterSpacing: -1.5,
  },
  role: {
    color: '#39724A',
    fontSize: 18,
    fontWeight: '700',
  },
  description: {
    color: '#56635A',
    fontSize: 16,
    lineHeight: 25,
    marginTop: 8,
  },
  projectCard: {
    backgroundColor: '#14532D',
    borderRadius: 24,
    padding: 24,
    gap: 12,
  },
  cardEyebrow: {
    color: '#C4E1A2',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '800',
  },
  cardDescription: {
    color: '#E1EBDD',
    fontSize: 14,
    lineHeight: 21,
  },
  technologyList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  technologyBadge: {
    borderRadius: 20,
    backgroundColor: '#28663F',
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  technologyText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  links: {
    flexDirection: 'row',
    gap: 12,
  },
  linkButton: {
    borderColor: '#B9C9B9',
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 18,
    paddingVertical: 11,
  },
  linkText: {
    color: '#14532D',
    fontSize: 14,
    fontWeight: '700',
  },
  footer: {
    color: '#68756A',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
});
