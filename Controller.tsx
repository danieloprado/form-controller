import { StoreApi, UseBoundStore } from "zustand";

interface ControllerProps<T,  S extends StoreApi<T>, B extends UseBoundStore<S>> {
  store: B;
  getValue: (state: T) => string;
  setValue: (state: T) => (state: string) => void;
  getError?: (state: T) => (state: string) => string | null | undefined;
  render: (props: {value: string, onChange: (value: string) => void}) => React.ReactNode
}

export const Controller = <T,  S extends StoreApi<T>, B extends UseBoundStore<S>>({ store, getValue, setValue, render }: ControllerProps<T, S, B>) => {
  const value = store(getValue)
  const onChange = store(setValue)

  return render({ value, onChange})
}