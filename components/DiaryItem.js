import * as ImagePicker from 'expo-image-picker';
import { Alert } from 'react-native';

export const pickImage = async () => {
    // 向使用者取得可以使用相簿照片的權限
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
        Alert.alert('抱歉', '我們需要相簿權限才能選取照片!');
        return null;
    }

    // 打開相簿
    let result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.4,
        base64: true,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
        return `data:image/jpeg;base64,${result.assets[0].base64}`;
    }
    return null;
};