import { StyleSheet, View, Text } from "react-native"

export default function Info() {
  return (
    <View>
      <Text style={styles.heading}>Information</Text>

      <Text style={styles.subHeading}>How to use the app:</Text>

      <Text style={styles.explain}>You can add a task and then when completed you can tick it off. Also, it will save your added tasks so it's easier to put in repeated tasks!</Text>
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
  explain: {
    padding: 10,
    borderWidth: 1,
    colour: "#000000",
    fontSize: 18,
    bottom: 30,
  },
})