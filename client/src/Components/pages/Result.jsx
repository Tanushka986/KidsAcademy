{/*import React from 'react';
import { Link } from 'react-router-dom';
import { assets } from '../../assets/image/assets';


const Result = () => {
  return (
    <div className="flex items-center justify-between mx-4 py-3 lg:mx-44">
      

      {/* Navigation Link with Animation */}
      {/*<Link 
        to="/" 
        className="group relative block overflow-hidden h-6"
      ></Link>*/}
        {/* First State (Slides Up) */}
        {/*<div className="transition-transform duration-300 ease-out group-hover:-translate-y-full text-zinc-700">
          Home
        </div></Link>*/}
        
        {/* Second State (Slides In) */}
        {/*<div className="absolute inset-0 translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0 text-[#e8602e]">
          Home
        </div>
      </Link>

  
    </div>*/}
  {/*});
};*/}{/*</Link>

export default Result;*/}
import React, { useState, useCallback, useEffect, useRef } from 'react';

function App() {
  // 1. States define karein
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  // 2. useRef hook (Copy karne ke liye input ka reference)
  const passwordRef = useRef(null);

  // 3. Password banane ka function (useCallback for optimization)
  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    
    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`";

    for (let i = 1; i <= length; i++) {
      let charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  // 4. Copy to Clipboard function
  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 100); // Selection range limit
    window.navigator.clipboard.writeText(password);
  }, [password]);

  // 5. useEffect: Jab bhi dependencies change hon, password generate ho jaye
  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);

  return (
    <div className="container mt-5 p-4 bg-dark text-white rounded">
      <h2 className="text-center mb-4">Password Generator</h2>
      
      {/* Input Field and Copy Button */}
      <div className="input-group mb-3">
        <input
          type="text"
          value={password}
          className="form-control"
          placeholder="Password"
          readOnly
          ref={passwordRef}
        />
        <button 
          className="btn btn-primary" 
          onClick={copyPasswordToClipboard}
        >
          Copy
        </button>
      </div>

      {/* Controls */}
      <div className="d-flex gap-4 flex-wrap">
        <div className="d-flex align-items-center">
          <input 
            type="range" 
            min={6} 
            max={50} 
            value={length} 
            className="cursor-pointer"
            onChange={(e) => setLength(e.target.value)}
          />
          <label className="ms-2">Length: {length}</label>
        </div>

        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            checked={numberAllowed}
            id="numberInput"
            onChange={() => setNumberAllowed((prev) => !prev)}
          />
          <label className="form-check-label" htmlFor="numberInput">Numbers</label>
        </div>

        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            checked={charAllowed}
            id="characterInput"
            onChange={() => setCharAllowed((prev) => !prev)}
          />
          <label className="form-check-label" htmlFor="characterInput">Characters</label>
        </div>
      </div>
    </div>
  );
}

export default App;                                                                                                                                                                                                                                                                                                            