import { AntDesign, Entypo } from "@expo/vector-icons";
import { use, useCallback, useContext, useState } from "react";
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { GlobalState } from "./Context/GlobalContext";
import { Image } from "react-native";
import correct from '../assets/correct.png'
import { useFocusEffect } from "@react-navigation/native";
const height = Dimensions.get('window').height;
const width = Dimensions.get('window').width;

export default function DetailsPage() {
    const { PickImage, image, setImage ,captureImage} = useContext(GlobalState);


    return (

        <View style={styles.container}>
            <TouchableOpacity onPress={() => PickImage()} style={{ position: 'absolute', top: 10, left: 10, zIndex: 100 }}>
                <AntDesign name="plus" size={35} color="blue" />
            </TouchableOpacity>
            <View style={{ width: width, height: height * .5, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                {
                    image ? <Image source={{ uri: image }} style={{ width: width * .9, height: height * .5, objectFit: 'contain' }} /> :
                        <Entypo name="image-inverted" size={100} color="rgba(189, 189, 189, 1)" />
                }
            </View>
            {
                image && (
                    <View style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 20 }}>
                        <Image source={correct} style={{ height: 25, width: 25 }} />
                        <Text style={{ fontSize: 15, fontWeight: 700, color: 'rgba(165, 165, 165, 1)' }}>Successfully Selected</Text>
                    </View>
                )
            }
            <TouchableOpacity style={{ position: 'absolute', right: 10, top: 10, backgroundColor: 'rgba(212, 212, 212, 0.44)', paddingHorizontal: 15, paddingVertical: 7, borderRadius: 40 }} onPress={() => setImage(null)}>
                <Text style={{ fontSize: 15, fontWeight: 600, color: 'rgba(103, 103, 103, 1)' }}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => captureImage()} style={{ position: 'absolute', top: 15, left: 60, zIndex: 100 }}>
                <Entypo name="camera" size={24} color="rgba(39, 39, 38, 0.75)" />
            </TouchableOpacity>
        </View>
    )
}
const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    container: {
        flex: 1,
        backgroundColor: 'white',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
    }
})