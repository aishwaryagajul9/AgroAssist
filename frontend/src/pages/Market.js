import React, { useEffect, useState } from "react";
import "./Market.css";

function Market() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/market/")
      .then((res) => res.json())
      .then((resData) => {
        setData(resData);
        setFilteredData(resData);
      })
      .catch((err) => console.log(err));
  }, []);

  const handleSearch = () => {
    const result = data.filter((item) =>
      (item.crop || "")
        .toLowerCase()
        .includes(search.toLowerCase())
    );
    setFilteredData(result);
  };

  return (
    <div className="container">
      <div className="card">
        <h2 className="title">Market Prices</h2>

        <input
          type="text"
          placeholder="Enter crop name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input"
        />

        <button onClick={handleSearch} className="button">
          Search
        </button>

        <div className="results">
          {filteredData.length > 0 ? (
            filteredData.map((item) => (
              <div key={item.id} className="item">
                {item.crop} - ₹{item.price}
              </div>
            ))
          ) : (
            <p>No data found</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Market;