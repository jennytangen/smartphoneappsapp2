import { StyleSheet, View, Text, Button, Alert, Image } from "react-native"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { useEffect, useState } from "react"


export default function Tasks() {

  const [bgc, setBgc] = useState("#fff")

    const storeData = async () => {
  try {
    await AsyncStorage.setItem("bgc", bgc)
  } catch (e) {
    alert(e)
    }
  }
  const getData = async () => {
    try {
      const value = await AsyncStorage.getItem("bgc")
      if (value !== null) {
        setBgc(value)
      }
    } catch (e) {
      alert(e)
    }
  }

  useEffect(() => {
    getData()
  }, [])
 
  useEffect(() => {
    storeData()
  }, [bgc])


  return (

    <View>
    <View style={[styles.storage, { backgroundColor: bgc }]}>
      <Button title="Red" onPress={() => setBgc("#ff777777")}></Button>
      <Button title="Blue" onPress={() => setBgc("#7777ff77")}></Button>
      <Button title="White" onPress={() => setBgc("#fff")}></Button>
      <Button title="Save" onPress={() => storeData()}></Button>
    </View>

    <View style={styles.container} >
    <View style={styles.button} >
      <Button
      title="Add a task"
      onPress={() => 
      Alert.alert("Adding a task", "This is still in development", [
        { text: "Done" },
      ])
    }
  />
  </View>

    <View>
      <Text style={styles.heading}>Tasks</Text>

      <Text style={styles.task1}>Task1</Text>

      <Text style={styles.task2}>Task2</Text>

      <Text style={styles.task3}>Task3</Text>

      <Text style={styles.task4}>Task4</Text>

      <Text style={styles.task5}>Task5</Text>
    </View>

    </View>

    </View>
  )
}

const styles = StyleSheet.create({
  heading: {
    alignItems: "center",
    padding: 20,
    fontSize: 25,
    left: -20,
  },
  button: {
    fontSize: 15,
    top: 10,
  },
  task1: {
    padding: 10,
    borderWidth: 1,
    colour: "#000000",
    fontSize: 18,
    top: 100,
    position: "absolute",
  },
  task2: {
    padding: 10,
    borderWidth: 1,
    colour: "#000000",
    fontSize: 18,
    top: 150,
    position: "absolute",
  },
  task3: {
    padding: 10,
    borderWidth: 1,
    colour: "#000000",
    fontSize: 18,
    top: 200,
    position: "absolute",
  },
  task4: {
    padding: 10,
    borderWidth: 1,
    colour: "#000000",
    fontSize: 18,
    top: 250,
    position: "absolute",
  },
  task5: {
    padding: 10,
    borderWidth: 1,
    colour: "#000000",
    fontSize: 18,
    top: 300,
    position: "absolute",
  },
  container: {
    justifyContent: 'center',
    padding: 8,
    alignItems: "center",
  },
  storage: {
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
})