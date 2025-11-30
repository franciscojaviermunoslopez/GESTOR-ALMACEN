import React from 'react';
import { TextInput, StyleSheet } from 'react-native';

export default function Input({
    placeholder,
    value,
    onChangeText,
    keyboardType = 'default',
    multiline = false,
}) {
    return (
        <TextInput
            style={[styles.input, multiline && styles.multiline]}
            placeholder={placeholder}
            value={value}
            onChangeText={onChangeText}
            keyboardType={keyboardType}
            multiline={multiline}
            placeholderTextColor="#999"
        />
    );
}

const styles = StyleSheet.create({
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        padding: 12,
        borderRadius: 8,
        marginBottom: 10,
        fontSize: 16,
        backgroundColor: 'white',
    },
    multiline: {
        height: 80,
        textAlignVertical: 'top',
    },
});
