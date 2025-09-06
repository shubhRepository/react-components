import { useState } from "react";
import "../styles.css";

type Message = {
  dataTestId: string;
  value: string;
};

const initialMessage = { dataTestId: "", value: "" };

function CopyClipboard() {
  const [text, setText] = useState<string>("");
  const [isCopyClicked, setIsCopyClicked] = useState<boolean>(false);
  const [message, setMessage] = useState<Message>(initialMessage);

  async function handleCopy(value: string) {
    setIsCopyClicked(true);
    if (!value || value.trim().length === 0) {
      setMessage({
        dataTestId: "error-message",
        value: "Type some values to copy",
      });
    } else {
      setMessage({ dataTestId: "copied-message", value: "Copied!" });
      await navigator.clipboard.writeText(value);
    }
    setTimeout(() => setIsCopyClicked(false), 2000);
  }

  return (
    <div className="copyToClipboard">
      <h1>Copy to Clipboard</h1>
      <p>Click the button to copy the text</p>

      <div className="copyToClipboard-container">
        <div className="form">
          <label htmlFor="text">
            Enter your text:
            <input
              type="text"
              id="text"
              data-testid="input-field"
              placeholder="Type Something"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </label>
          <button
            onClick={() => {
              handleCopy(text);
            }}
            className="btn"
            data-testid="copy-button"
          >
            Copy
          </button>
        </div>
        {isCopyClicked && (
          <p data-testid={message.dataTestId}>{message.value}</p>
        )}
      </div>
    </div>
  );
}

export default CopyClipboard;
