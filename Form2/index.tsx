import { Button, Text, View } from "react-native"
import { Input } from "./Input"
import { memo, useRef, useState } from "react"
import { FormState, useFormStore } from "./store"
import { Controller } from "./Controller"

export const Form2 = memo(() => {
  const renderCount = useRef(0)
  renderCount.current++

    const [add, setAdd] = useState(0);
  

  return <View style={{ flex: 1, padding: 20 , flexDirection: 'column', }}>
    <Text style={{color: 'black'}}>Form2 render count: {renderCount.current}</Text>
    <Button title="Render Father" onPress={() => setAdd((c) => c + 1)} />

  <Controller
    store={useFormStore}
    getValue={(state: FormState) => state.name}
    setValue={(state) => state.setName}
    render={({value, onChange}) => <Input placeholder="Name" value={value} onChangeText={onChange} />}
  />

  <Controller
    store={useFormStore}
    getValue={(state: FormState) => state.email}
    setValue={(state) => state.setEmail}
    render={({value, onChange}) => <Input placeholder="Email" value={value} onChangeText={onChange} />}
  />
      
  </View>
})