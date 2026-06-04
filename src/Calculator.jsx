import {useState} from 'react'

const Keys = [
  "AC",
  "C",
  "%",
  "/",
  "7",
  "8",
  "9",
  "*",
  "4",
  "5",
  "6",
  "-",
  "1",
  "2",
  "3",
  "+",
  ".",
  "0",
  "Equals",
];
const Calculator = () => {
  const [input, setInput] = useState("");

  

   const handleClick = (value) => {
     if (value === "AC") {
       setInput("");
       return;
     }

    if (value === "C") {
      setInput((prev) => prev.slice(0, -1));
      return;
    }

    if (value === "Equals") {
      try {
        setInput(eval(input).toString());
      } catch {
        setInput("Error");
      }
      return;
    }

    setInput((prev) => prev + value);
   };

  return (
    <div className="bg-black min-h-screen flex flex-col items-center justify-center">
      <div className="bg-gray-900 p-4 rounded-2xl w-80">
        <div className="text-white text-right text-3xl mb-4 p-4 bg-gray-800 rounded">
          {input || "0"}
        </div>

        <div className="grid grid-cols-4 gap-2">
          {Keys.map((item, index) => (
            <button
              key={index}
              onClick={() => handleClick(item)}
              className="bg-gray-700 text-white p-4 rounded-4xl  hover:bg-slate-900"
            >
              {item === "Equals" ? "=" : item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Calculator;