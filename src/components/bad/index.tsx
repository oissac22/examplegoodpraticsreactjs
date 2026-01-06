import { useState, type ChangeEvent } from "react";
import type { TestProps } from "../../types";

let lastOnChange:any = null;

function Bad ({ words }:TestProps) {
  const [value, setValue] = useState<string>('');

  function onChange (e:ChangeEvent<HTMLInputElement>) {
    setValue(e.target.value)
  }

  if (onChange !== lastOnChange)
    console.log('BAD: onChange recreated')

  return <div>
    <input value={value} onChange={onChange} />
    <div>
      {words.join("")}
    </div>
  </div>
}