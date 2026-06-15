import React from "react";
import Weather from "./Weather";

const Search = ({ search, handleSearch, handleInputChange }) => {
  return (
    <form className="search-engine" onSubmit={handleSearch}>
      <input
        type="text"
        placeholder="Enter city name"
        name="search"
        value={search}
        onChange={handleInputChange}
        className="search-input"
      />
      <button type="submit" className="search-btn">
        Search
      </button>
    </form>
  );
};

export default Search;
