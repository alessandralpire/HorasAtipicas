import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    padding: 24,
    alignItems: 'center',
    backgroundColor: '#f0f4ff',
    flexGrow: 1,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2d2d7a',
    textAlign: 'center',
    marginBottom: 8,
    marginTop: 16,
  },
  subtitulo: {
    fontSize: 14,
    color: '#666',
    marginBottom: 24,
    textAlign: 'center',
  },
  emojiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 12,
  },
  emojiBtn: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    width: 100,
    elevation: 3,
  },
  emoji: { fontSize: 40 },
  emojiLabel: { fontSize: 13, color: '#444', marginTop: 6 },
  opcaoBtn: {
    backgroundColor: '#2d2d7a',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    width: '100%',
    alignItems: 'center',
  },
  opcaoTexto: { color: '#fff', fontSize: 16, fontWeight: '600' },
});