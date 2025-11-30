import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, Alert } from 'react-native';
import { getCategorias, crearCategoria, eliminarCategoria } from '../utils/api';
import CategoriaItem from '../components/CategoriaItem';
import Input from '../components/Input';
import Button from '../components/Button';

export default function CategoriasScreen({ navigation }) {
    const [categorias, setCategorias] = useState([]);
    const [nombre, setNombre] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        cargarCategorias();
    }, []);

    const cargarCategorias = async () => {
        try {
            setLoading(true);
            const data = await getCategorias();
            setCategorias(data);
        } catch (error) {
            Alert.alert('Error', 'No se pudieron cargar las categorías');
        } finally {
            setLoading(false);
        }
    };

    const agregarCategoria = async () => {
        if (!nombre.trim()) {
            Alert.alert('Error', 'El nombre es obligatorio');
            return;
        } //TRIM LO UTILIZAMOS PARA QUITAR ESPACIOS EN BLANCO AL INICIO Y AL FINAL

        try {
            await crearCategoria(nombre, descripcion);
            setNombre(''); //LIMPIA LOS CAMPOS
            setDescripcion(''); //LIMPIA LOS CAMPOS
            cargarCategorias(); //CARGA DE NUEVO LA LISTA DE CATEGORIAS
            Alert.alert('Éxito', 'Categoría creada');
        } catch (error) {
            Alert.alert('Error', 'No se pudo crear la categoría');
        }
    };

    const eliminar = (id, nombre) => {
        Alert.alert(
            'Confirmar',
            `¿Eliminar "${nombre}"? Esto eliminará todos sus productos.`,
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Eliminar',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await eliminarCategoria(id);
                            cargarCategorias();
                            Alert.alert('Éxito', 'Categoría eliminada');
                        } catch (error) {
                            Alert.alert('Error', 'No se pudo eliminar');
                        }
                    },
                },
            ]
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Gestión de Categorías</Text>

            <View style={styles.form}>
                <Input
                    placeholder="Nombre de la categoría"
                    value={nombre}
                    onChangeText={setNombre}
                />
                <Input
                    placeholder="Descripción (opcional)"
                    value={descripcion}
                    onChangeText={setDescripcion}
                    multiline
                />
                <Button title="Agregar Categoría" onPress={agregarCategoria} />
            </View>

            <FlatList //FlatList es un componente que permite mostrar una lista de elementos
                data={categorias}
                keyExtractor={(item) => item.id} //KEYExtractor es una funcion que permite identificar cada elemento de la lista
                refreshing={loading}
                onRefresh={cargarCategorias} //onRefresh es una funcion que permite refrescar la lista
                renderItem={({ item }) => (
                    <CategoriaItem
                        categoria={item} //item es el elemento actual de la lista
                        onPress={() =>
                            navigation.navigate('Productos', {
                                categoriaId: item.id, //categoriaId es el id de la categoria
                                categoriaNombre: item.nombre, //categoriaNombre es el nombre de la categoria
                            })
                        }
                        onDelete={() => eliminar(item.id, item.nombre)} //onDelete es una funcion que permite eliminar la categoria
                    />
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        color: '#333',
    },
    form: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        marginBottom: 20,
    },
});
