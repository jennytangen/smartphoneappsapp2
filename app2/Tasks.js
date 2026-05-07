import { StyleSheet, View, Text } from "react-native"

export default function Tasks() {
  return (
    <View style={styles.container} >
      <Text style={styles.heading}>Tasks</Text>

      <Text style={styles.task1}>Task1</Text>

      <Text style={styles.task2}>Task2</Text>

      <Text style={styles.task3}>Task3</Text>

      <Text style={styles.task4}>Task4</Text>

      <Text style={styles.task5}>Task5</Text>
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
  task1: {
    padding: 10,
    borderWidth: 1,
    colour: "#000000",
    fontSize: 18,
    bottom: 30,
  },
  task2: {
    padding: 10,
    borderWidth: 1,
    colour: "#000000",
    fontSize: 18,
    bottom: 10,
  },
  task3: {
    padding: 10,
    borderWidth: 1,
    colour: "#000000",
    fontSize: 18,
    bottom: -10,
  },
  task4: {
    padding: 10,
    borderWidth: 1,
    colour: "#000000",
    fontSize: 18,
    bottom: -30,
  },
  task5: {
    padding: 10,
    borderWidth: 1,
    colour: "#000000",
    fontSize: 18,
    bottom: -50,
  },
  container: {
    justifyContent: 'center',
    padding: 8,
    alignItems: "center",
  },
})