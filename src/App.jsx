import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [prediction, setPrediction] = useState("");
  const [mode, setMode] = useState("word"); // NEW
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    if (!text) return;

    setLoading(true);

    try {
      const endpoint =
        mode === "word"
          ? "https://sentance-prediction-backend.onrender.com/predict"
          : "https://sentance-prediction-backend.onrender.com/predict-sentence";

      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      const data = await res.json();

      setPrediction(mode === "word" ? data.next_word : data.generated_sentence);
    } catch (error) {
      console.error("Error:", error);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center">
          Word & Sentence Prediction 🔮 <br /> By Nawaz
        </h1>

        {/* 🔘 Mode Toggle */}
        <div className="flex justify-center mb-4 gap-4">
          <button
            onClick={() => setMode("word")}
            className={`px-4 py-2 rounded-lg ${
              mode === "word" ? "bg-blue-500" : "bg-gray-600"
            }`}
          >
            Word
          </button>

          <button
            onClick={() => setMode("sentence")}
            className={`px-4 py-2 rounded-lg ${
              mode === "sentence" ? "bg-green-500" : "bg-gray-600"
            }`}
          >
            Sentence
          </button>
        </div>

        <input
          type="text"
          placeholder="Type a sentence..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !loading) {
              handlePredict();
            }
          }}
          className="w-full p-3 rounded-lg text-white bg-gray-600 placeholder:text-gray-400 mb-4"
        />

        <button
          onClick={handlePredict}
          className="w-full bg-blue-500 hover:bg-blue-600 p-3 rounded-lg font-semibold cursor-pointer"
        >
          {loading
            ? "Predicting..."
            : mode === "word"
              ? "Predict Next Word"
              : "Generate Sentence"}
        </button>

        {prediction && (
          <div className="mt-6 text-center">
            <p className="text-gray-400">
              {mode === "word" ? "Next Word:" : "Generated Sentence:"}
            </p>

            <h2 className="text-xl font-bold text-green-400">{prediction}</h2>
          </div>
        )}
        <button
          onClick={() => {
            setText("");
            setPrediction("");
          }}
          className="w-full mt-3 bg-gray-500 hover:bg-red-600 transition-all duration-200 p-3 rounded-lg font-semibold cursor-pointer"
        >
          Clear
        </button>
      </div>
    </div>
  );
}

export default App;
