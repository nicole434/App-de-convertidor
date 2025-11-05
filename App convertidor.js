import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("C");
  const [toUnit, setToUnit] = useState("F");
  const [result, setResult] = useState(null);

  const convertTemperature = () => {
    let input = parseFloat(value);
    if (isNaN(input)) {
      toast.error("Por favor ingresa un numero valido");
      return;
    }

    let output = input;

    // Convertir a Celsius como punto de partida
    if (fromUnit === "F") output = (input - 32) * (5 / 9);
    else if (fromUnit === "K") output = input - 273.15;

    // Convertir desde Celsius a la unidad destino
    if (toUnit === "F") output = output * (9 / 5) + 32;
    else if (toUnit === "K") output = output + 273.15;

    setResult(output.toFixed(2));
    toast.success("conversacion realizada con exito ");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <header className="text-center mb-6">
        <h1 className="text-3xl font-bold text-blue-700">
          Convertidor de Temperatura
        </h1>
        <p className="text-gray-600 mt-2">
          Desarrollado por <strong>Xochilt Nicole Rivera Guadron</strong> — Carnet <strong>0700722</strong>
        </p>
      </header>

      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md">
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Valor a convertir:</label>
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="w-full p-2 border rounded-md"
            placeholder="Ejemplo: 25"
          />
        </div>

        <div className="flex justify-between mb-4">
          <div>
            <label className="block text-gray-700 mb-2">De:</label>
            <select
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
              className="p-2 border rounded-md"
            >
              <option value="C">°C</option>
              <option value="F">°F</option>
              <option value="K">K</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 mb-2">A:</label>
            <select
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
              className="p-2 border rounded-md"
            >
              <option value="C">°C</option>
              <option value="F">°F</option>
              <option value="K">K</option>
            </select>
          </div>
        </div>

        <button
          onClick={convertTemperature}
          className="bg-blue-600 hover:bg-blue-700 text-white w-full py-2 rounded-lg font-semibold"
        >
          Convertir
        </button>

        {result !== null && (
          <div className="mt-4 text-center">
            <p className="text-gray-700">
              Resultado:{" "}
              <span className="font-bold text-blue-600">
                {result} °{toUnit}
              </span>
            </p>
          </div>
        )}
      </div>

      <footer className="mt-6 text-gray-500 text-sm">
        © 2025 — Xochilt Nicole Rivera Guadron (0700722)
      </footer>

      <ToastContainer position="bottom-right" />
    </div>
  );
}

