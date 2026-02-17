import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, TouchableOpacity, View, Text } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ProductList } from './src/screens/ProductList';
import { ProductForm } from './src/components/ProductForm';
export type RootStackParamList = {
  Home: undefined;
  CreateProduct: undefined;
  Details: { productId: number };
};

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    // GestureHandlerRootView es obligatorio para que los gestos funcionen en Android
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <View style={styles.container}>
          <StatusBar style="light" />

          <NavigationContainer>
            <Stack.Navigator
              initialRouteName="Home"
              screenOptions={{
                headerStyle: {
                  backgroundColor: '#3f51b5',
                  elevation: 0,               // Quita sombra en Android
                  shadowOpacity: 0,           // Quita línea en iOS
                },
                headerTintColor: '#fff',
                headerTitleStyle: {
                  fontWeight: 'bold',
                  fontSize: 20,
                },
                headerBackButtonDisplayMode: 'minimal',
                ...TransitionPresets.SlideFromRightIOS,
              }}
            >
              {/* Pantalla Principal: Lista de Productos */}
              <Stack.Screen
                name="Home"
                component={ProductList}
                options={{ title: '📱 Marketplace Pro' }}
              />

              {/* Pantalla de Formulario: Se abre como Modal */}
              <Stack.Screen
                name="CreateProduct"
                component={ProductForm}
                options={({ navigation }) => ({
                  title: 'Nuevo Producto',
                  presentation: 'modal', // Efecto de tarjeta desde abajo
                  headerLeft: () => (
                    <TouchableOpacity
                      onPress={() => navigation.goBack()}
                      style={{ marginLeft: 15 }}
                    >
                      <Text style={{ color: 'white', fontWeight: '600' }}>Cancelar</Text>
                    </TouchableOpacity>
                  ),
                  ...TransitionPresets.ModalPresentationIOS,
                })}
              />
            </Stack.Navigator>
          </NavigationContainer>
        </View>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#3f51b5', // Fondo base para evitar destellos blancos
  },
});