import { StyleSheet, View, Text } from "react-native"

export default function Tasks() {
  return (
    <View>
      <Text style={styles.heading}>Information</Text>

      <Text style={styles.subHeading}>How to use the app:</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  heading: {
    flex: 1,
    alignItems: "center",
    padding: 90,
    fontSize: 25,
  },
  subHeading: {
    flex: 1,
    alignItems: "center",
    position: "absolute",
    padding: 50,
    top: 100,
    left: -20,
    fontSize: 16,
  },
})