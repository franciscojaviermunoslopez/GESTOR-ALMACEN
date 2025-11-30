import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function MediaButtons({ onCamera, onGallery, onLocation }) {
    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.button} onPress={onCamera}>
                <Text style={styles.text}>Cámara</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={onGallery}>

                <Text style={styles.text}>Galería</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={onLocation}>
                <Text style={styles.text}>GPS</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 10,
        gap: 10,
    },
    button: {
        flex: 1,
        backgroundColor: '#007AFF',
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
    icon: {
        fontSize: 24,
        marginBottom: 4,
    },
    text: {
        color: 'white',
        fontSize: 12,
        fontWeight: '600',
    },
});
