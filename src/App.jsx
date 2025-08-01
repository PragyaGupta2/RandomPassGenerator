import { useCallback, useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const [number, setNumber] = useState(false);
  const [symbols, setSymbol] = useState(false);
  const [pass, setPass] = useState("");

  const passwordRef=useRef(null)

  const passG = useCallback(() => {
    let password = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (number) str += "0123456789";
    if (symbols) str += "!@#$%^&";
    for (let i = 1; i <= length; i++) {
      let c = Math.floor(Math.random() * str.length + 1);
      password = password + str.charAt(c);
    }
    setPass(password);
  }, [length, number, symbols, setPass]);
  useEffect(()=>{passG()},[length,number,symbols,passG])

  const copyPasswordToClipboard=useCallback(()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(pass)
  },[pass])

  return (
    <>
      <h1 className="text-amber-100 font-bold text-3xl text-center py-3">
        Password Generator
      </h1>
      <div className="w-full max-w-md mx-auto bg-gray-700 shadow-md rounded-lg px-4 py-3 my-8 text-orange-600">
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={pass}
            className="w-full py-1 px-3 outline-none bg-white "
            placeholder="Password"
            readOnly
            onChange={()=>setPass(e.target.value)}
            ref={passwordRef}
          />
          <button onClick={copyPasswordToClipboard} className="bg-blue-600 p-2 text-white hover:bg-blue-800 cursor-pointer">copy</button>
        </div>
        <div>
          <div className="flex text-sm gap-x-1 ">
            <input
              type="range"
              min={8}
              max={50}
              value={length}
              className="cursor-pointer"
              onChange={(e) => {
                setLength(e.target.value);
              }}
            />
            <label className="pr-2">Length: {length}</label>
            <input className="cursor-pointer" type="checkbox"value={false} onChange={()=>setNumber((prev)=>!prev)}/>
            <label className="pr-2">Numbers</label>
            <input className="cursor-pointer" type="checkbox" onChange={()=>setSymbol((prev)=>!prev)}/>
            <label>Symbols</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
