import { StyleSheet } from 'react-native';

export const getForumStyles = (theme, isDark) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 50, paddingBottom: 20, paddingHorizontal: 20, backgroundColor: theme.header, borderBottomWidth: 1, borderBottomColor: theme.border },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: theme.text },
  postCard: { backgroundColor: theme.card, borderRadius: 15, padding: 15, marginBottom: 15, borderWidth: 1, borderColor: theme.border, shadowColor: theme.shadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 3, elevation: 3 },
  postHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  avatar: { width: 35, height: 35, borderRadius: 17.5, backgroundColor: theme.inputBg, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  username: { fontWeight: 'bold', color: theme.text, fontSize: 14 },
  time: { color: theme.subText, fontSize: 10, marginTop: 2 },
  postText: { color: theme.text, fontSize: 15, lineHeight: 22, marginBottom: 15 },
  postFooter: { flexDirection: 'row', alignItems: 'center', borderTopWidth: 1, borderTopColor: theme.border, paddingTop: 10 },
  likeButton: { flexDirection: 'row', alignItems: 'center', marginRight: 20 },
  likeCount: { marginLeft: 5, fontWeight: 'bold', fontSize: 14 },
  fab: { position: 'absolute', bottom: 30, right: 20, width: 60, height: 60, borderRadius: 30, backgroundColor: theme.primary, justifyContent: 'center', alignItems: 'center', elevation: 5, shadowColor: theme.primary, shadowOpacity: 0.4 },
  modalContainer: { flex: 1, backgroundColor: 'rgba(0,0,0,0.8)', justifyContent: 'center', padding: 20 },
  modalContent: { backgroundColor: theme.card, borderRadius: 20, padding: 20 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: theme.text },
  textInput: { backgroundColor: theme.inputBg, color: theme.text, borderRadius: 10, padding: 15, height: 120, textAlignVertical: 'top', marginBottom: 20 },
  sendButton: { backgroundColor: theme.primary, borderRadius: 10, padding: 15, alignItems: 'center' },
  sendButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});