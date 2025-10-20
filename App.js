import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import HomePage from './Page/HomePage';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import DetailsPage from './Page/DetailsPage';
import { Entypo, Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import GlobalContext from './Page/Context/GlobalContext';
import { createStackNavigator } from '@react-navigation/stack';
import MapPage from './Page/MapPage';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();
function BottomTab() {
  return (

    <Tab.Navigator screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, color, size }) => {
        let iconName;

        if (route.name === 'Home') {
          iconName = focused
            ? 'location'
            : 'location';
        }
        if (route.name === 'Details') {
          iconName = focused ? 'image-inverted' : 'image-inverted';
        }
        return <Entypo name={iconName} size={size + 5} color={color} />



      },
      tabBarActiveTintColor: 'white',
      tabBarInactiveTintColor: 'gray',
      tabBarStyle: {
        backgroundColor: 'rgba(19, 8, 6, 0.93)',
        height: 60,
        borderColor: 'rgba(0, 0, 0, 1)2'
      },

      tabBarLabelStyle: {
        fontSize: 10,
        fontWeight: 600,
        marginTop: 5,
      },

      headerStyle: {
        backgroundColor: 'white',
        height: 60,
      }
    })}
    >
      <Tab.Screen name='Home' component={HomePage} />
      <Tab.Screen name='Details' component={DetailsPage} />
    </Tab.Navigator>

  )
}
export default function App() {
  return (


    <GlobalContext>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="MyHome" component={BottomTab} />
          <Stack.Screen name="Map" component={MapPage} />
        </Stack.Navigator>
      </NavigationContainer>

    </GlobalContext>

  );
}

const styles = StyleSheet.create({
  SafeAreaView: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
