import { useState } from "react";
import "./App.css";

function App() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(12);
  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(false);
  const [copied, setCopied] = useState(false);

  function canToggle(currentValue: boolean) {
    const selectedCount =
      Number(uppercase) +
      Number(lowercase) +
      Number(numbers) +
      Number(symbols);

    return !(selectedCount === 1 && currentValue);
  }

  function generatePassword() {
    const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowerChars = "abcdefghijklmnopqrstuvwxyz";
    const numberChars = "0123456789";
    const symbolChars = "!@#$%^&*()_+";

    let chars = "";

    if (uppercase) chars += upperChars;
    if (lowercase) chars += lowerChars;
    if (numbers) chars += numberChars;
    if (symbols) chars += symbolChars;

    let generatedPassword = "";

    for (let i = 0; i < length; i++) {
      const randomArray = new Uint32Array(1);

      window.crypto.getRandomValues(randomArray);

      const randomIndex = randomArray[0] % chars.length;

      generatedPassword += chars[randomIndex];
    }

    setPassword(generatedPassword);
  }

  function copyPassword() {
    if (!password) return;

    navigator.clipboard.writeText(password);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-violet-950 to-slate-900">
      <div className="relative w-full max-w-lg rounded-2xl bg-slate-800/80 p-6 shadow-2xl backdrop-blur">
        
        {copied && (
          <div className="absolute right-4 top-4 animate-pulse rounded-xl border border-emerald-500/30 bg-emerald-500/20 px-4 py-2 text-sm font-medium text-emerald-300 shadow-lg backdrop-blur">
            ✓ Password copied successfully
          </div>
        )}

        <h1 className="mb-6 text-center text-3xl font-bold text-violet-400">
          Password Generator
        </h1>

        {/* Password Display */}
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={password}
            readOnly
            placeholder="Generate Password"
            className="flex-1 rounded-lg border border-violet-700 bg-slate-900 px-4 py-4 text-white placeholder-gray-400 outline-none focus:border-violet-500"
          />

          <button
            onClick={copyPassword}
            className="rounded-lg bg-violet-600 px-4 py-4 font-medium text-white transition hover:bg-violet-700"
          >
            Copy
          </button>
        </div>

        {/* Length */}
        <div className="mt-6">
          <div className="mb-2 flex justify-between">
            <label className="text-gray-300">
              Password Length
            </label>

            <span className="font-semibold text-violet-400">
              {length}
            </span>
          </div>

          <input
            type="range"
            min="4"
            max="50"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-900"
          />
        </div>

        {/* Options */}
        <div className="mt-6 space-y-3 text-gray-300">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={uppercase}
              onChange={() => {
                if (canToggle(uppercase)) {
                  setUppercase(!uppercase);
                }
              }}
            />
            Uppercase Letters
          </label>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={lowercase}
              onChange={() => {
                if (canToggle(lowercase)) {
                  setLowercase(!lowercase);
                }
              }}
            />
            Lowercase Letters
          </label>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={numbers}
              onChange={() => {
                if (canToggle(numbers)) {
                  setNumbers(!numbers);
                }
              }}
            />
            Numbers
          </label>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={symbols}
              onChange={() => {
                if (canToggle(symbols)) {
                  setSymbols(!symbols);
                }
              }}
            />
            Symbols
          </label>
        </div>

        {/* Generate Button */}
        <button
          onClick={generatePassword}
          className="mt-6 w-full rounded-lg bg-violet-600 py-3 font-semibold text-white transition hover:bg-violet-700"
        >
          Generate Password
        </button>
      </div>
    </div>
  );
}

export default App;