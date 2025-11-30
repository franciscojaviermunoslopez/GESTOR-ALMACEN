import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import CategoriasScreen from './src/screens/CategoriasScreen';
import ProductosScreen from './src/screens/ProductosScreen';

const Stack = createStackNavigator();

export default function App() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="Categorias"
                screenOptions={{
                    headerStyle: {
                        backgroundColor: '#007AFF',
                    },
                    headerTintColor: '#fff',
                    headerTitleStyle: {
                        fontWeight: 'bold',
                    },
                }}
            >
                <Stack.Screen
                    name="Categorias"
                    component={CategoriasScreen}
                    options={{ title: 'Gestión de Almacén' }}
                />
                <Stack.Screen
                    name="Productos"
                    component={ProductosScreen}
                    options={{ title: 'Productos' }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
