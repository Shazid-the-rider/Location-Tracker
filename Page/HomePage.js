import { useContext, useEffect, useState } from "react";
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { GlobalState } from "./Context/GlobalContext";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
const height = Dimensions.get('window').height;
const width = Dimensions.get('window').width;
export default function HomePage() {
    const  {location, setLocation, getLocation}= useContext(GlobalState);
    const navigation = useNavigation();
    return (

        <View style={styles.container}>
          <View style={{display:'flex',gap:10,width:width,alignItems:'center',justifyContent:'center'}}>
            <View style={{display:'flex',width:width*.9,flexDirection:'row',alignItems:'center',}}>
            <View style={{width:width*.25}}>
                <Text style={{fontSize:16,fontWeight:600,color:'black'}}>Lattitue</Text>
            </View>
            <View style={{width:width*.65,backgroundColor:'rgba(226, 226, 226, 1)',paddingVertical:10,paddingLeft:10}}>
                <Text style={{fontSize:18,fontWeight:600,color:'rgba(119, 119, 119, 1)'}}>{location? location.latitude : 'N/A'}</Text>
            </View>
          </View>
          <View style={{display:'flex',width:width*.9,flexDirection:'row',alignItems:'center'}}>
          <View style={{width:width*.25}}>
              <Text style={{fontSize:16,fontWeight:600,color:'black'}}>Longitude</Text>
          </View>
            <View style={{width:width*.65,backgroundColor:'rgba(226, 226, 226, 1)',paddingVertical:10,paddingLeft:10}}>
                <Text style={{fontSize:18,fontWeight:600,color:'rgba(119, 119, 119, 1)'}}>{location? location.latitude : 'N/A'}</Text>
            </View>
          </View>
          </View>
          <TouchableOpacity onPress={()=>getLocation()} style={{display:'flex',gap:5,flexDirection:'row',alignItems:'center',backgroundColor:"rgba(7, 96, 213, 0.95)",width:200,paddingVertical:7,justifyContent:'center',borderRadius:5}}>
           <MaterialCommunityIcons name="map-marker" size={24} color="white" />
           <Text style={{fontSize:18,fontWeight:600,color:'white'}}>Get your location</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={()=>navigation.navigate('Map')} >
            <Text style={{fontSize:13,fontWeight:800,color:'rgba(7, 159, 40, 0.81)',}}>View your location</Text>
          </TouchableOpacity>
        </View>

    )
}
const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: 'white',
        justifyContent:"center",
        alignItems:'center',
        gap:20,
    }
})