import { StyleSheet, View, Text } from "react-native"

export default function Settings() {
  return (
    <View style={styles.container} >
      <Text style={styles.heading}>Settings</Text>

      <Text style={styles.settingOption1}>Settings Option 1</Text>

      <Text style={styles.settingOption2}>Settings Option 2</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  heading: {
    alignItems: "center",
    padding: 90,
    fontSize: 25,
  },
  settingOption1: {
    padding: 10,
    borderWidth: 1,
    colour: "#000000",
    fontSize: 18,
    left: -90,
  },
  settingOption2: {
    padding: 10,
    borderWidth: 1,
    colour: "#000000",
    fontSize: 18,
    top: 30,
    left: -90,
  },
  container: {
    justifyContent: 'center',
    padding: 8,
    alignItems: "center",
  },
})