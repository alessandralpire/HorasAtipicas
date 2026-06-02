import AsyncStorage from '@react-native-async-storage/async-storage';

const CHAVE = 'horasatipicas_registros';

export async function salvarRegistro(registro) {
  try {
    const existentes = await carregarRegistros();
    const atualizado = [...existentes, registro];
    await AsyncStorage.setItem(CHAVE, JSON.stringify(atualizado));
  } catch (e) {
    console.error('Erro ao salvar:', e);
  }
}

export async function carregarRegistros() {
  try {
    const dados = await AsyncStorage.getItem(CHAVE);
    return dados ? JSON.parse(dados) : [];
  } catch (e) {
    console.error('Erro ao carregar:', e);
    return [];
  }
}
