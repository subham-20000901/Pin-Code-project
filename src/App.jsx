import React from "react";
import { useState } from "react";
import { Search } from "lucide-react";
import "./App.css";

const App = () => {
  const [pin, setPin] = useState("");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filtered, setFiltered] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [error, setError] = useState("");

  async function handleLookup() {
    setError("");

    if (pin.length !== 6) {
      setError("Pincode must be 6 digits");
      return;
    }
    try {
      setLoading(true);
      setShowResult(false);

      const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
      const result = await res.json();
      if (result[0].Status === "Error") {
        setError("No data found");
        return;
      }
      setData(result[0].PostOffice);
      setFiltered(result[0].PostOffice);
      setShowResult(true);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  function handleFilter(value) {
    const res = data.filter((data) =>
      data.Name.toLowerCase().includes(value.toLowerCase()),
    );
    setFiltered(res);
  }
  return (
    <div className="container">
      {loading && <h2>Loading...</h2>}

      {!loading && !showResult && (
        <>
          <h2>Enter Pincode</h2>
          <input
            className="inputBox"
            type="text"
            placeholder="Pincode"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
          />
          <br />
          <button onClick={handleLookup} className="lookupBtn">
            Lookup
          </button>

          {error && <p style={{ color: "red" }}>{error}</p>}
        </>
      )}

      {!loading && showResult && (
        <div className="output">
          <div className="top">
            <h3>Pincode:{pin}</h3>
            <p>
              <b>Message:</b>Number of pincode(s) found: {data.length}
            </p>

            <div className="searchWrapper">
              <Search className="searchIcon" size={18} />
              <input
                className="filterBox"
                type="text"
                placeholder="filter"
                onChange={(e) => handleFilter(e.target.value)}
              />
            </div>

          </div>

          {error && <p style={{ color: "red" }}>{error}</p>}

          {filtered.length === 0 ? (
            <p>Couldn’t find the postal data you’re looking for…</p>
          ) : (
            filtered.map((d) => (
              <div className="cards" key={d.Name}>
                <p>
                  <b>Name:</b> {d.Name}
                </p>
                <p>
                  <b>Branch Type:</b> {d.BranchType}
                </p>
                <p>
                  <b>Delivery Status:</b> {d.DeliveryStatus}
                </p>
                <p>
                  <b>District:</b> {d.District}
                </p>
                <p>
                  <b>Division:</b> {d.Division}
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default App;
