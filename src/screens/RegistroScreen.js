import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, Alert
} from 'react-native';
import { EMOJIS, PERIODOS, GATILHOS } from '../constants/dados';
import { salvarRegistro } from '../storage/storage';
import styles from '../styles/RegistroStyles';

export default function RegistroScreen() {
  const [etapa, setEtapa] = useState(1);
  const [humor, setHumor] = useState(null);
  const [periodo, setPeriodo] = useState(null);

  function handleEmoji(item) {
    setHumor(item);
    setEtapa(2);
  }

  function handlePeriodo(p) {
    setPeriodo(p);
    setEtapa(3);
  }

  async function handleGatilho(gatilho) {
    const registro = {
      id: Date.now().toString(),
      data: new Date().toISOString(),
      humor: humor.label,
      emoji: humor.emoji,
      periodo,
      gatilho,
    };
    await salvarRegistro(registro);
    Alert.alert('✅ Registrado!', 'O humor foi salvo com sucesso.');
    setEtapa(1);
    setHumor(null);
    setPeriodo(null);
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {etapa === 1 && (
        <>
          <Text style={styles.titulo}>Como está a criança agora?</Text>
          <Text style={styles.subtitulo}>
            Toque no emoji que melhor representa
          </Text>
          <View style={styles.emojiGrid}>
            {EMOJIS.map((item) => (
              <TouchableOpacity
                key={item.label}
                style={styles.emojiBtn}
                onPress={() => handleEmoji(item)}
              >
                <Text style={styles.emoji}>{item.emoji}</Text>
                <Text style={styles.emojiLabel}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </>
      )}

      {etapa === 2 && (
        <>
          <Text style={styles.titulo}>Qual período do dia?</Text>
          {PERIODOS.map((p) => (
            <TouchableOpacity
              key={p}
              style={styles.opcaoBtn}
              onPress={() => handlePeriodo(p)}
            >
              <Text style={styles.opcaoTexto}>{p}</Text>
            </TouchableOpacity>
          ))}
        </>
      )}

      {etapa === 3 && (
        <>
          <Text style={styles.titulo}>O que aconteceu antes?</Text>
          <Text style={styles.subtitulo}>Selecione o gatilho</Text>
          {GATILHOS.map((g) => (
            <TouchableOpacity
              key={g}
              style={styles.opcaoBtn}
              onPress={() => handleGatilho(g)}
            >
              <Text style={styles.opcaoTexto}>{g}</Text>
            </TouchableOpacity>
          ))}
        </>
      )}
    </ScrollView>
  );
}