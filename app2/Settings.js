import { StyleSheet, View, Text } from "react-native"

export default function Settings() {
  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 24 }}>Settings</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
})