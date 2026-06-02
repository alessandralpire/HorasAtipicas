import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { padding: 20, backgroundColor: '#f0f4ff' },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2d2d7a',
    marginBottom: 4,
  },
  total: { fontSize: 14, color: '#666', marginBottom: 20 },
  secao: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2d2d7a',
    marginTop: 16,
    marginBottom: 12,
  },
  barraRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  barraLabel: { width: 40, fontSize: 12, color: '#444' },
  barraFundo: {
    flex: 1,
    height: 18,
    backgroundColor: '#dde3ff',
    borderRadius: 9,
    marginHorizontal: 8,
    overflow: 'hidden',
  },
  barraPreenchida: {
    height: '100%',
    backgroundColor: '#2d2d7a',
    borderRadius: 9,
  },
  barraValor: { width: 24, fontSize: 12, color: '#444', textAlign: 'right' },
  semDados: { color: '#888', textAlign: 'center', marginTop: 20 },
});