import { memo, useRef } from "react"
import { Text, TextInput, TextInputProps, View } from "react-native"

export const Input = memo((props: TextInputProps) => {
const renderCount = useRef(0)
  renderCount.current++

  return <View>
    <Text>{props.placeholder} - renders {renderCount.current}</Text>

<TextInput {...props} style={{
    borderWidth: 1,
    color: "#000",
    borderColor: "#000", width: "100%",height: 40, padding: 10, marginBottom: 20,
    borderRadius: 12
  }} />

  </View>
})