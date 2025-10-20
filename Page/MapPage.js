import { Image, Text, TouchableOpacity, View } from "react-native";
import MapView, { Callout, Marker, PROVIDER_GOOGLE } from "react-native-maps";
import GlobalContext, { GlobalState } from "./Context/GlobalContext";
import { useCallback, useContext, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useNavigation } from "@react-navigation/native";

export default function MapPage() {
  const { location,image } = useContext(GlobalState);
  const navigation = useNavigation();
  const [url,setUrl]= useState('');
  useFocusEffect(useCallback(()=>{
    setUrl(image);
    return()=>{
      
    }
  }))
  return (
    <View style={{ flex: 1 }}>
      <TouchableOpacity style={{ position: 'absolute', zIndex: 100, top: 10, left: 10 }} onPress={() => navigation.goBack()}>
        <Ionicons name="chevron-back-circle" size={35} color="rgba(94, 94, 94, 0.73)" />
      </TouchableOpacity>
      <MapView style={{ flex: 1 }}
        provider={PROVIDER_GOOGLE}
        region={{
          latitude: location ? location.latitude : 37.78825,
          longitude: location ? location.longitude : -122.4324,
          latitudeDelta: 0.09221,
          longitudeDelta: 0.0421,
        }}
      >
        <Marker
          coordinate={{ latitude: location ? location.latitude : 37.78825, longitude: location ? location.longitude : -122.4324, }}
          title="Pranto House"
        >
          <Callout tooltip>
            <View
              style={{
                backgroundColor: "white",
                borderRadius: 10,
                padding: 10,
                width: 150,
                alignItems: "center",
                shadowColor: "#000",
                shadowOpacity: 0.3,
                shadowOffset: { width: 0, height: 2 },
                shadowRadius: 4,
                elevation: 5,
              }}
            >
              <Image
                source={{
                  uri: url? url: 'https://www.pngall.com/wp-content/uploads/5/User-Profile-PNG-High-Quality-Image.png',
                }}
                style={{
                  width: "100%",
                  height: 100,
                  borderRadius: 10,
                  marginBottom: 5,
                }}
              />
            </View>
          </Callout>
        </Marker>
      </MapView>
    </View>
  )
}