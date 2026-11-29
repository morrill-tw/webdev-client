"use client";
import { useState } from "react";

const SYMBOLS: Record<string, string> = {
  add: "+",
  subtract: "-",
  multiply: "*",
  divide: "/",
};

export default function CalculatorNextWebApiClient() {
  const [a, setA] = useState("3");
  const [b, setB] = useState("5");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const calculate = async (op: string) => {
    const params = new URLSearchParams({ a, b, operation: op });
    const response = await fetch(`/api/lab5/calculator?${params}`);
    const data = await response.json();
    if (!response.ok) {
      setResult("");
      setError(data.error);
      return;
    }
    setError("");
    setResult(
      `${data.a} ${SYMBOLS[data.operation]} ${data.b} = ${data.result}`,
    );
  };

  return (
    <div id="wd-calculator-next-web-api-client">
      <h4>Calculator (Next.js Web API)</h4>
      <div className="mb-3 flex gap-2">
        <input
          id="wd-calculator-a"
          type="number"
          className="rounded-lg border border-gray-400 px-3 py-2"
          value={a}
          onChange={(e) => setA(e.target.value)}
        />
        <input
          id="wd-calculator-b"
          type="number"
          className="rounded-lg border border-gray-400 px-3 py-2"
          value={b}
          onChange={(e) => setB(e.target.value)}
        />
        <select
          id="wd-calculator-operation"
          className="rounded-lg border border-gray-400 px-3 py-2"
          value={operation}
          onChange={(e) => {
            setOperation(e.target.value);
            calculate(e.target.value);
          }}
        >
          <option value="add">+</option>
          <option value="subtract">-</option>
          <option value="multiply">*</option>
          <option value="divide">/</option>
        </select>
        <button
          type="button"
          id="wd-calculator-calculate"
          className="rounded-lg bg-blue-600 px-4 py-2 text-white"
          onClick={() => calculate(operation)}
        >
          Calculate
        </button>
      </div>
      <div>Result: {result}</div>
      {error && (
        <p id="wd-calculator-error" className="text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
