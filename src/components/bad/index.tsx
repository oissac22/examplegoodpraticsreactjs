import { useState, type ChangeEvent } from "react";
import type { TestProps } from "../../types";

let lastOnChange:any = null;

export function Test ({ words }:TestProps) {
  const [value, setValue] = useState<string>('');

  function onChange (e:ChangeEvent<HTMLInputElement>) {
    setValue(e.target.value)
  }

  const values = value.replace(/ {2,}/g,'').split(' ');
  const valid = values.reduce((result, prev) => {
    if (words.includes(prev))
      return true;
    return result;
  }, false)

  if (onChange !== lastOnChange)
    console.log('BAD: onChange recreated')

  lastOnChange = onChange;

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