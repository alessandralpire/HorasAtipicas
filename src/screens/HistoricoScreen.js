import React, { useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { carregarRegistros } from '../storage/storage';
import styles from '../styles/HistoricoStyles';

export default function HistoricoScreen() {
  const [registros, setRegistros] = useState([]);

  useFocusEffect(
    React.useCallback(() => {
      carregarRegistros().then(setRegistros);
    }, [])
  );

  function formatarData(iso) {
    const d = new Date(iso);
    return (
      d.toLocaleDateString('pt-BR') +
      ' • ' +
      d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    );
  }

  if (registros.length === 0) {
    return (
      <View style={styles.vazio}>
        <Text style={styles.vazioTexto}>Nenhum registro ainda.</Text>
        <Text style={styles.vazioSub}>Vá até Registrar para começar.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={[...registros].reverse()}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.lista}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.cardEmoji}>{item.emoji}</Text>
          <View style={styles.cardInfo}>
            <Text style={styles.cardHumor}>
              {item.humor} — {item.periodo}
            </Text>
            <Text style={styles.cardGatilho}>Gatilho: {item.gatilho}</Text>
            <Text style={styles.cardData}>{formatarData(item.data)}</Text>
          </View>
        </View>
      )}
    />
  );
}