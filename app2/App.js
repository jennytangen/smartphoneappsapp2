import { StyleSheet, Text, View, Image } from "react-native";
import { NavigationContainer } from "@react-navigation/native"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { useEffect, useState } from "react"
import InfoScreen from "./Info"
import TasksScreen from "./Tasks"
import SettingsScreen from "./Settings"

const WelcomeScreen = () => (
  <View style={styles.background}>
    <Image style={styles.logoapp2Image}
    source={require('./assets/logoapp2.png')} />
    <View>
      <Text style={styles.welcomeTitle}  >Task Manager</Text>
    </View>
    </View>
);

const Tab = createBottomTabNavigator()

const MainApp = () => (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Info" component={InfoScreen} />
        <Tab.Screen name="Tasks" component={TasksScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
);

export default function App() {

  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return showWelcome ? <WelcomeScreen /> : <MainApp  />;

}

const styles = StyleSheet.create({
  welcomeTitle: {
    backgroundColor: '#F5F5F5',
    padding: 10,
    borderWidth: 1,
    colour: "#000000",
    top: 200,
    fontSize: 22,
  },
  background: {
    backgroundColor: "#F879F0",
    width: '100%',
    height: '100%',
  },
  logoapp2Image: {
    width: 70,
    height: 70,
    borderWidth: 1,
    position: "absolute",
    top: 70,
    left: 30,
  },
});
