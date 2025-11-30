import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    Alert,
    Image,
    ScrollView,
} from 'react-native';
import {
    getProductosPorCategoria,
    crearProducto,
    eliminarProducto,
} from '../utils/api';
import { seleccionarImagen, tomarFoto, obtenerUbicacion } from '../utils/mediaUtils';
import ProductoItem from '../components/ProductoItem';
import Input from '../components/Input';
import Button from '../components/Button';
import MediaButtons from '../components/MediaButton';
import UbicacionInfo from '../components/UbicacionInfo';

export default function ProductosScreen({ route }) {
    const { categoriaId, categoriaNombre } = route.params; //route.params es un objeto que contiene los parametros de la ruta

    const [productos, setProductos] = useState([]);
    const [mostrarForm, setMostrarForm] = useState(false);

    // Estados del formulario
    const [nombre, setNombre] = useState(''); //en todas las lineas de abajo se refiere a los valores de los inputs y hacemos un array de ellos
    const [descripcion, setDescripcion] = useState('');
    const [cantidad, setCantidad] = useState('');
    const [precio, setPrecio] = useState('');
    const [imagenUri, setImagenUri] = useState(null); //Lo que hacemos es que cuando se selecciona una imagen o se toma una foto, se almacena en esta variable si eliminamos el producto, la imagen se elimina tambien
    const [ubicacion, setUbicacion] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        cargarProductos();
    }, []);

    const cargarProductos = async () => {
        try {
            setLoading(true);
            const data = await getProductosPorCategoria(categoriaId); //obtenemos los productos de la categoria si yo eliminara esto me mostraria todos los productos
            setProductos(data); //setProductos es una funcion que permite actualizar el estado de productos
        } catch (error) {
            Alert.alert('Error', 'No se pudieron cargar los productos');
        } finally {
            setLoading(false);
        }
    };

    const handleTomarFoto = async () => { //tomamos una foto
        const uri = await tomarFoto();
        if (uri) {
            setImagenUri(uri);
            Alert.alert('Éxito', 'Foto capturada');
        }
    };

    const handleSeleccionarImagen = async () => { //seleccionamos una imagen
        const uri = await seleccionarImagen();
        if (uri) {
            setImagenUri(uri);
            Alert.alert('Éxito', 'Imagen seleccionada');
        }
    };

    const handleObtenerUbicacion = async () => { //obtenemos la ubicacion actual 
        const coords = await obtenerUbicacion();
        if (coords) {
            setUbicacion(coords);
            Alert.alert(
                'Ubicación obtenida',
                `Lat: ${coords.latitude.toFixed(4)}\nLng: ${coords.longitude.toFixed(4)}`
            );
        }
    };

    const agregarProducto = async () => {
        if (!nombre.trim()) {
            Alert.alert('Error', 'El nombre es obligatorio');
            return;
        }

        try {
            const nuevoProducto = { //aqui lo que hacemos es crear un nuevo producto con los valores de los inputs
                nombre,
                descripcion,
                cantidad: parseInt(cantidad) || 0, //parseInt es una funcion que convierte un string a un numero entero
                precio: parseFloat(precio) || 0, //parseFloat es una funcion que convierte un string a un numero decimal
                imagen_url: imagenUri,
                ubicacion_lat: ubicacion?.latitude || null,
                ubicacion_lng: ubicacion?.longitude || null,
                categoria_id: categoriaId, //categoriaId es el id de la categoria esto es critico porque si no se especifica la categoria_id el producto no se creara
            };

            await crearProducto(nuevoProducto);

            // Limpiar formulario
            setNombre('');
            setDescripcion('');
            setCantidad('');
            setPrecio('');
            setImagenUri(null);
            setUbicacion(null);
            setMostrarForm(false);

            cargarProductos();
            Alert.alert('Éxito', 'Producto creado');
        } catch (error) {
            Alert.alert('Error', 'No se pudo crear el producto');
        }
    };

    const eliminar = (id, nombre) => {
        Alert.alert('Confirmar', `¿Eliminar "${nombre}"?`, [
            { text: 'Cancelar', style: 'cancel' },
            {
                text: 'Eliminar',
                style: 'destructive',
                onPress: async () => { //async es una funcion asincrona que permite ejecutar codigo de manera asincrona que significa que se ejecutara en segundo plano
                    try {
                        await eliminarProducto(id);
                        cargarProductos();
                        Alert.alert('Éxito', 'Producto eliminado');
                    } catch (error) {
                        Alert.alert('Error', 'No se pudo eliminar');
                    }
                },
            },
        ]);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Productos: {categoriaNombre}</Text>

            <Button
                title={mostrarForm ? 'Cancelar' : '+ Nuevo Producto'}
                onPress={() => setMostrarForm(!mostrarForm)}
                color={mostrarForm ? '#FF3B30' : '#34C759'}
            />

            {mostrarForm && (
                <ScrollView style={styles.form}>
                    <Input
                        placeholder="Nombre del producto"
                        value={nombre}
                        onChangeText={setNombre}
                    />
                    <Input
                        placeholder="Descripción"
                        value={descripcion}
                        onChangeText={setDescripcion}
                        multiline
                    />
                    <Input
                        placeholder="Cantidad"
                        value={cantidad}
                        onChangeText={setCantidad}
                        keyboardType="numeric"
                    />
                    <Input
                        placeholder="Precio (€)"
                        value={precio}
                        onChangeText={setPrecio}
                        keyboardType="decimal-pad"
                    />

                    <MediaButtons
                        onCamera={handleTomarFoto}
                        onGallery={handleSeleccionarImagen}
                        onLocation={handleObtenerUbicacion}
                    />

                    {imagenUri && (
                        <Image source={{ uri: imagenUri }} style={styles.preview} />
                    )}

                    <UbicacionInfo
                        latitude={ubicacion?.latitude}
                        longitude={ubicacion?.longitude}
                        showTitle={true}
                    />

                    <Button title="Guardar Producto" onPress={agregarProducto} />
                </ScrollView>
            )}

            <FlatList
                data={productos}
                keyExtractor={(item) => item.id}
                refreshing={loading}
                onRefresh={cargarProductos}
                renderItem={({ item }) => (
                    <ProductoItem
                        producto={item}
                        onDelete={() => eliminar(item.id, item.nombre)}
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
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    form: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        marginVertical: 15,
        maxHeight: 450,
    },
    preview: {
        width: '100%',
        height: 200,
        borderRadius: 10,
        marginVertical: 10,
    },
});
