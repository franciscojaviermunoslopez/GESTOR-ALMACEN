import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';

// Seleccionar imagen de la galería
export const seleccionarImagen = async () => {
    try {
        // Pedir permiso
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (status !== 'granted') {
            alert('Necesitamos permiso para acceder a tus fotos');
            return null;
        } //si el status no es granted, es decir, si el usuario no dio permiso, se muestra un alerta y se retorna null

        // Abrir galería
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true, // permite editar la imagen antes de guardarla
            aspect: [4, 3], // si quitamos este aspecto, la imagen se mostrara en su tamaño original
            quality: 0.7,
        });

        if (!result.canceled) {
            return result.assets[0].uri;
        }
        return null;
    } catch (error) {
        console.error('Error al seleccionar imagen:', error);
        return null;
    }
};

// Tomar foto con la cámara
export const tomarFoto = async () => {
    try {
        // Pedir permiso
        const { status } = await ImagePicker.requestCameraPermissionsAsync();

        if (status !== 'granted') {
            alert('Necesitamos permiso para usar la cámara');
            return null;
        }

        // Abrir cámara
        const result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.7,
        });

        if (!result.canceled) {
            return result.assets[0].uri;
        }
        return null;
    } catch (error) {
        console.error('Error al tomar foto:', error);
        return null;
    }
};

// Obtener ubicación actual
export const obtenerUbicacion = async () => {
    try {
        // Pedir permiso
        const { status } = await Location.requestForegroundPermissionsAsync();

        if (status !== 'granted') {
            alert('Necesitamos permiso para acceder a tu ubicación');
            return null;
        }

        // Obtener ubicación
        const location = await Location.getCurrentPositionAsync({});

        return {
            latitude: location.coords.latitude, //latitud de la ubicación actual
            longitude: location.coords.longitude, //longitud de la ubicación actual
        };
    } catch (error) {
        console.error('Error al obtener ubicación:', error);
        return null;
    }
};
