import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import UbicacionInfo from './UbicacionInfo';

export default function ProductoItem({ producto, onDelete }) {
    return (
        <View style={styles.container}>
            {producto.imagen_url && (
                <Image source={{ uri: producto.imagen_url }} style={styles.image} />
            )}
            <View style={styles.content}>
                <Text style={styles.title}>{producto.nombre}</Text>
                {producto.descripcion && (
                    <Text style={styles.description}>{producto.descripcion}</Text>
                )}
                <View style={styles.infoRow}>
                    <Text style={styles.info}>{producto.cantidad} unidades</Text>
                    <Text style={styles.info}>€{producto.precio}</Text>
                </View>
                <UbicacionInfo
                    latitude={producto.ubicacion_lat}
                    longitude={producto.ubicacion_lng}
                    showTitle={false}
                />
            </View>
            <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
                <Text style={styles.deleteText}>✕</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        marginBottom: 10,
        flexDirection: 'row',
        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
        elevation: 3,
    },
    image: {
        width: 80,
        height: 80,
        borderRadius: 8,
        marginRight: 12,
        backgroundColor: '#f0f0f0',
    },
    content: {
        flex: 1,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 4,
    },
    description: {
        color: '#666',
        fontSize: 14,
        marginBottom: 6,
    },
    infoRow: {
        flexDirection: 'row',
        gap: 15,
        marginBottom: 4,
    },
    info: {
        color: '#007AFF',
        fontSize: 13,
        fontWeight: '500',
    },
    deleteButton: {
        backgroundColor: '#FF3B30',
        width: 35,
        height: 35,
        borderRadius: 17.5,
        justifyContent: 'center',
        alignItems: 'center',
    },
    deleteText: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    },
});
