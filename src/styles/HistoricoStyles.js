import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  lista: { padding: 16, backgroundColor: '#f0f4ff' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
  },
  cardEmoji: { fontSize: 36, marginRight: 14 },
  cardInfo: { flex: 1 },
  cardHumor: { fontSize: 16, fontWeight: 'bold', color: '#2d2d7a' },
  cardGatilho: { fontSize: 14, color: '#555', marginTop: 2 },
  cardData: { fontSize: 12, color: '#999', marginTop: 4 },
  vazio: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f4ff',
  },
  vazioTexto: { fontSize: 18, color: '#2d2d7a', fontWeight: 'bold' },
  vazioSub: { fontSize: 14, color: '#888', marginTop: 8 },
});