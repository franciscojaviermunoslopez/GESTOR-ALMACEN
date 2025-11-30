import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function UbicacionInfo({ latitude, longitude, showTitle = false }) {
    if (!latitude || !longitude) return null;

    return (
        <View style={styles.container}>
            {showTitle && <Text style={styles.title}> Ubicación guardada:</Text>}
            <Text style={styles.coordinates}>
                Lat: {latitude.toFixed(4)}, Lng: {longitude.toFixed(4)}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#e8f5e9',
        padding: 12,
        borderRadius: 8,
        marginVertical: 10,
    },
    title: {
        fontWeight: 'bold',
        marginBottom: 5,
        fontSize: 14,
    },
    coordinates: {
        fontSize: 13,
        color: '#34C759',
    },
});
