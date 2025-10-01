import { useRef } from "react";
import { Text, View } from "react-native";
import { StoreApi, UseBoundStore } from "zustand";

interface ControllerProps<T,  S extends StoreApi<T>, B extends UseBoundStore<S>> {
  store: B;
  getValue: (state: T) => string;
  setValue: (state: T) => (state: string) => void;
  getError?: (state: T) => (state: string) => string | null | undefined;
  render: (props: {value: string, onChange: (value: string) => void}) => React.ReactNode
}

export const Controller = <T,  S extends StoreApi<T>, B extends UseBoundStore<S>>({ store, getValue, setValue, render }: ControllerProps<T, S, B>) => {
const renderCount = useRef(0)
  renderCount.current++

  const value = store(getValue)
  const onChange = store(setValue)

  return <View>
    <Text>Controller renders: {renderCount.current}</Text>
    {render({ value, onChange})}
  </View>
}