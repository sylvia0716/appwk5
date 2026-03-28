import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { pickImage } from '../components/DiaryItem.js';

export default function App() {
    const [photo, setPhoto] = useState(null);

    const SelectPhoto = async () => {
        const base64String = await pickImage();
        if (base64String) {
            setPhoto(base64String);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>你最喜歡哪張照片呢？</Text>
                <Text style={styles.title2}>從相簿裡選出一張圖片吧!</Text>

                <View style={styles.imageContainer}>
                    {photo && (
                        <Image
                            source={{ uri: photo }}
                            style={styles.image}
                            resizeMode="cover"
                        />
                    )}
                    {!photo && (
                        <Text style={styles.placeholderText}>尚未選擇照片</Text>
                    )}
                </View>

                <TouchableOpacity
                    onPress={SelectPhoto}
                    style={styles.button}
                >
                    <Text style={styles.buttonText}>選擇照片</Text>
                </TouchableOpacity>

            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8fafc',
    },

    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
    },

    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },

    title2: {
        fontSize: 16,
        marginBottom: 20,
    },

    imageContainer: {
        width: '100%',
        height: 200,
        backgroundColor: '#f1f5f9',
        borderRadius: 12,
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 30,
    },

    image: {
        width: '100%',
        height: '100%',
    },

    button: {
        backgroundColor: '#3b82f6',
        padding: 15,
        borderRadius: 10,
    },

    buttonText: {
        color: 'white',
        fontWeight: 'bold',
    },
});