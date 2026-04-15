import { useState } from "react";

function SearchBar() {
  const [text, setText] = useState("");

  return (
    <div>
      <h2>Search</h2>
      <input onChange={(e) => setText(e.target.value)} />
      <p>{text.toUpperCase()}</p>
    </div>
  );
}

export default SearchBar;