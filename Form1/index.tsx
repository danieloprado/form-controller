import { Text, View, Button } from "react-native"
import { Input } from "./Input"
import { memo, useRef, useState } from "react"
import { useFormStore } from "./store"

export const Form1 = memo(() => {
  const renderCount = useRef(0)
  renderCount.current++

  const [add, setAdd] = useState(0);

  const name = useFormStore((state) => state.name)
  const setName = useFormStore((state) => state.setName)

  const email = useFormStore((state) => state.email)
  const setEmail = useFormStore((state) => state.setEmail)

  return <View style={{ flex: 1, padding: 20, flexDirection: 'column', }}>
    <Text style={{ color: 'black' }}>Form1 render count: {renderCount.current}</Text>
    <Button title="Render Father" onPress={() => setAdd((c) => c + 1)} />

    <Input placeholder="Name" value={name} onChangeText={setName} />
    <Input placeholder="Email" value={email} onChangeText={setEmail} />

  </View>
})