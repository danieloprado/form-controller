import { Text, View } from "react-native"
import { Input } from "./InputMemo"
import { memo, useRef } from "react"
import { FormState, useFormStore } from "./store"
import { Controller } from "./Controller"

export const Form2 = memo(() => {
  const renderCount = useRef(0)
  renderCount.current++

  return <View style={{ flex: 1, padding: 20 , flexDirection: 'column', }}>
    <Text style={{color: 'black'}}>Form1 render count: {renderCount.current}</Text>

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