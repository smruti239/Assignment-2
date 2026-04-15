import { useState } from "react";

function SecretMessage() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <h2>Secret Message</h2>
      <label>
        <input
          type="checkbox"
          onChange={(e) => setShow(e.target.checked)}
        />
        Show Secret
      </label>
      {show && <p>This is a secret message</p>}
    </div>
  );
}

export default SecretMessage;