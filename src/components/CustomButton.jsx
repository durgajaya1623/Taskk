export default function CustomButton({ label, onBtnClick }) {
  return (
    <button
      onClick={onBtnClick}
      style={{
        backgroundColor: "#ff9f00",
        color: "white",
        border: "none",
        padding: "12px 25px",
        borderRadius: "10px",
        fontSize: "18px",
        cursor: "pointer",
      }}
    >
      {label}
    </button>
  );
}