import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

import RegistroScreen from './src/screens/RegistroScreen';
import HistoricoScreen from './src/screens/HistoricoScreen';
import AnaliseScreen from './src/screens/AnaliseScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#2d2d7a',
          tabBarInactiveTintColor: '#aaa',
          headerStyle: { backgroundColor: '#2d2d7a' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Tab.Screen
          name="Registrar"
          component={RegistroScreen}
          options={{
            tabBarIcon: () => <Text style={{ fontSize: 20 }}>✏️</Text>,
          }}
        />
        <Tab.Screen
          name="Histórico"
          component={HistoricoScreen}
          options={{
            tabBarIcon: () => <Text style={{ fontSize: 20 }}>📋</Text>,
          }}
        />
        <Tab.Screen
          name="Análise"
          component={AnaliseScreen}
          options={{
            tabBarIcon: () => <Text style={{ fontSize: 20 }}>📊</Text>,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
