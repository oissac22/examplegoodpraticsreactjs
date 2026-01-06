import { useCallback, useMemo, useState, type ChangeEvent } from "react";

interface Words {
  words: string[];
}

interface TestProps extends ReturnType<typeof useTest>, Words {}

let lastOnChange:any = null;

export function useTest ({ words }:Words) {
  const [value, setValue] = useState<string>('');

  const onChange = useCallback((e:ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value)
  }, [])
  
  const valid = useMemo(() => {
    const values = value.replace(/ {2,}/g,'').split(' ');
    return values.reduce((result, prev) => {
      if (words.includes(prev))
        return true;
      return result;
    }, false)
  }, [value])

  if (onChange !== lastOnChange)
    console.log('BAD: onChange recreated');

  lastOnChange = onChange;

  return { value, onChange, valid }
}

export function UITest ({ value, onChange, valid, words }:TestProps) {
  return <div>
    <input value={value} onChange={onChange} />
    <div>
      {words.join(", ")}
    </div>
    <div>
      {valid ? "valid" : "invalid"}
    </div>
  </div>
}

export function TestFactory1 () {
  const words = ["casa", "carro"];
  const props = useTest({words});
  return <UITest {...props} words={words} />
}

export function TestFactory2 () {
  const words = ["bola", "mola"];
  const props = useTest({words});
  return <UITest {...props} words={words} />
}