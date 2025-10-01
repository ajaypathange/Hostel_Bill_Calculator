import React, { useState } from "react";

function App() {
  const [days, setDays] = useState("");
  const [perDayCharge, setPerDayCharge] = useState("");
  const [messCharge, setMessCharge] = useState("");
  const [otherCharge, setOtherCharge] = useState("");
  const [total, setTotal] = useState(null);

  const calculateBill = () => {
    const d = parseFloat(days) || 0;
    const perDay = parseFloat(perDayCharge) || 0;
    const mess = parseFloat(messCharge) || 0;
    const other = parseFloat(otherCharge) || 0;

    const totalBill = d * perDay + mess + other;
    setTotal(totalBill);
  };

  return (
    <div>
      <h1>Hostel Bill Calculator</h1>

      <div>
        <label>Number of days stayed: </label>
        <input
          type="number"
          value={days}
          onChange={(e) => setDays(e.target.value)}
        />
      </div>

      <div>
        <label>Per day hostel charge: </label>
        <input
          type="number"
          value={perDayCharge}
          onChange={(e) => setPerDayCharge(e.target.value)}
        />
      </div>

      <div>
        <label>Mess charges: </label>
        <input
          type="number"
          value={messCharge}
          onChange={(e) => setMessCharge(e.target.value)}
        />
      </div>

      <div>
        <label>Other charges: </label>
        <input
          type="number"
          value={otherCharge}
          onChange={(e) => setOtherCharge(e.target.value)}
        />
      </div>

      <button onClick={calculateBill}>Calculate Bill</button>

      {total !== null && <h2>Total Bill: ₹ {total}</h2>}
    </div>
  );
}

export default App;
