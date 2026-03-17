import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { NIMInput, NameInput } from "./Input";



export default function Index() {
  const [name, setName] = useState("");
  const [nim, setNim] = useState("");

  const handleChangeMyName = (value : string) => {
    setName(value);
  }

  const handleChangeMyNIM = (value : string) => {
    setNim(value);
  }

  return (
    <View style={style.container}>
      <Text>{name} - {nim}</Text>

      <NameInput input={name} onChange={handleChangeMyName}/>
      <NIMInput input={nim} onChange={handleChangeMyNIM}/>

    </View>
  );
}

const style = StyleSheet.create({
  container:{
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    gap: 8
  }
})