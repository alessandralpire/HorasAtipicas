import React, { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { carregarRegistros } from '../storage/storage';
import styles from '../styles/AnaliseStyles';

const DIAS_SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

export default function AnaliseScreen() {
  const [contDias, setContDias] = useState({});
  const [contGatilhos, setContGatilhos] = useState({});
  const [total, setTotal] = useState(0);

  useFocusEffect(
    React.useCallback(() => {
      carregarRegistros().then((registros) => {
        const limite = new Date();
        limite.setDate(limite.getDate() - 7);
        const recentes = registros.filter(
          (r) => new Date(r.data) >= limite
        );
        setTotal(recentes.length);

        const dias = {};
        recentes.forEach((r) => {
          const d = DIAS_SEMANA[new Date(r.data).getDay()];
          dias[d] = (dias[d] || 0) + 1;
        });
        setContDias(dias);

        const gatilhos = {};
        recentes.forEach((r) => {
          gatilhos[r.gatilho] = (gatilhos[r.gatilho] || 0) + 1;
        });
        setContGatilhos(gatilhos);
      });
    }, [])
  );

  const maxDia = Math.max(...Object.values(contDias), 1);
  const maxGatilho = Math.max(...Object.values(contGatilhos), 1);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>📊 Análise dos últimos 7 dias</Text>
      <Text style={styles.total}>Total de registros: {total}</Text>

      <Text style={styles.secao}>📅 Dias com mais registros</Text>
      {DIAS_SEMANA.map((dia) => {
        const valor = contDias[dia] || 0;
        const largura = (valor / maxDia) * 100;
        return (
          <View key={dia} style={styles.barraRow}>
            <Text style={styles.barraLabel}>{dia}</Text>
            <View style={styles.barraFundo}>
              <View
                style={[
                  styles.barraPreenchida,
                  { width: `${largura}%` },
                ]}
              />
            </View>
            <Text style={styles.barraValor}>{valor}</Text>
          </View>
        );
      })}

      <Text style={styles.secao}>⚡ Gatilhos mais frequentes</Text>
      {Object.entries(contGatilhos)
        .sort((a, b) => b[1] - a[1])
        .map(([gatilho, count]) => {
          const largura = (count / maxGatilho) * 100;
          return (
            <View key={gatilho} style={styles.barraRow}>
              <Text
                style={[styles.barraLabel, { width: 130 }]}
                numberOfLines={2}
              >
                {gatilho}
              </Text>
              <View style={styles.barraFundo}>
                <View
                  style={[
                    styles.barraPreenchida,
                    { width: `${largura}%`, backgroundColor: '#e07b39' },
                  ]}
                />
              </View>
              <Text style={styles.barraValor}>{count}</Text>
            </View>
          );
        })}

      {Object.keys(contGatilhos).length === 0 && (
        <Text style={styles.semDados}>
          Nenhum dado nos últimos 7 dias.
        </Text>
      )}
    </ScrollView>
  );
}