import { createContext, useState } from "react";
import * as Location from 'expo-location'
import * as ImagePicker from 'expo-image-picker';
export const GlobalState = createContext();
export default function GlobalContext({ children }) {
    const [location, setLocation] = useState('');
    const [image, setImage] = useState(null);

    const getLocation = async () => {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
            setLocation('Permission to access location was denied');
            return;
        }
        else {
            const { coords } = await Location.getCurrentPositionAsync({});
            setLocation(coords);
        }

    }

    const PickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            quality: 1,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);

        }
    }
    const captureImage = async () => {
        const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
        if (permissionResult.granted === false) {
            alert("Camera permission is required to take photos!");
            return;
        }
        let result = await ImagePicker.launchCameraAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            quality: 1,
        });

        if (!result.canceled) {

            setImage(result.assets[0].uri);
        }
    };

    const value = { location, setLocation, getLocation, PickImage, image, setImage,captureImage };
    return (
        <GlobalState.Provider value={value}>
            {children}
        </GlobalState.Provider>
    )
}
