import { StyleSheet } from 'react-native';

export const getHesaplamaStyles = (theme, isDark) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  header: { flexDirection: 'row', alignItems: 'center', paddingTop: 50, paddingBottom: 20, paddingHorizontal: 20, backgroundColor: theme.header, borderBottomWidth: 1, borderBottomColor: theme.border },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: theme.text, marginLeft: 10 },
  content: { padding: 20 },
  inputContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  inputBox: { width: '48%', backgroundColor: theme.card, padding: 15, borderRadius: 15, borderWidth: 1, borderColor: theme.border, elevation: 3, shadowColor: theme.shadow, shadowOpacity: 0.1 },
  label: { color: theme.subText, fontSize: 12, fontWeight: 'bold', marginBottom: 10, textTransform: 'uppercase' },
  input: { fontSize: 24, fontWeight: 'bold', color: theme.text, textAlign: 'center' },
  calculateButton: { backgroundColor: theme.primary, padding: 18, borderRadius: 15, alignItems: 'center', marginBottom: 30, shadowColor: theme.primary, shadowOpacity: 0.4, shadowRadius: 10, elevation: 5 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  resultCard: { backgroundColor: theme.card, borderRadius: 25, padding: 30, alignItems: 'center', borderWidth: 1, borderColor: theme.border, elevation: 5, shadowColor: theme.shadow, shadowOpacity: 0.2 },
  averageTitle: { color: theme.subText, fontSize: 14, textTransform: 'uppercase', marginBottom: 10 },
  averageScore: { fontSize: 60, fontWeight: 'bold', color: theme.text },
  statusText: { fontSize: 20, fontWeight: 'bold', marginTop: 10, marginBottom: 20 },
  letterGrade: { fontSize: 16, fontWeight: 'bold', paddingHorizontal: 15, paddingVertical: 5, borderRadius: 10, overflow: 'hidden', color: '#fff' },
  infoText: { textAlign: 'center', marginTop: 20, color: theme.subText, fontSize: 12 }
});