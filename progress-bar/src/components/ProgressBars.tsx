import { useState } from "react";

const progressContainer: React.CSSProperties = {
  width: "50%",
  height: "2rem",
  backgroundColor: "grey",
  textAlign: "center",
  position: "relative",
  borderRadius: "10px",
};

const progress: React.CSSProperties = {
  width: "50%",
  height: "100%",
  backgroundColor: "red",
  borderRadius: "10px 0px 0px 10px",
};

const progressText: React.CSSProperties = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  fontSize: "20px",
  fontWeight: "bold",
  color: "white",
};

type ButtonProps = {
  textContent: string;
  style?: React.CSSProperties;
  onClick: () => void;
};

type ProgressBarProps = {
  style?: React.CSSProperties;
  progressVal: number;
};

function ProgressBar({ style, progressVal }: ProgressBarProps) {
  const dynamicProgress = {
    ...progress,
    width: `${progressVal}%`,
    borderRadius: progressVal === 100 ? "10px" : "10px 0px 0px 10px",
    backgroundColor:
      progressVal < 40 ? "red" : progressVal < 80 ? "orange" : "green",
  };

  return (
    <div>
      <h1>Progress Bar</h1>
      <div style={{ ...progressContainer, ...style }}>
        <span style={progressText}>{progressVal}%</span>
        <div style={dynamicProgress}></div>
      </div>
    </div>
  );
}

function Button({ textContent, style, onClick }: ButtonProps) {
  return (
    <button style={{ ...style }} onClick={onClick}>
      {textContent}
    </button>
  );
}

function ProgressBars() {
  const [value, setValue] = useState(0);

  function handleDecrementByTen() {
    const nextVal = value - 10;
    setValue(nextVal < 0 ? 0 : nextVal);
  }

  function handleIncrementByTen() {
    const nextVal = value + 10;
    setValue(nextVal > 100 ? 100 : nextVal);
  }

  return (
    <>
      <ProgressBar style={{ marginBottom: "1rem" }} progressVal={value} />
      <Button
        textContent={"-10%"}
        style={{ marginRight: "1rem" }}
        onClick={handleDecrementByTen}
      />
      <Button textContent={"+10%"} onClick={handleIncrementByTen} />
    </>
  );
}

export default ProgressBars;
