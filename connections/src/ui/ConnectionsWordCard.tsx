import "./ConnectionsWordCard.css";

export const ConnectionsWordCard = (props: {
  word: string;
  onClick?: () => void;
  selected?: boolean;
}) => {
  return (
    <button
      className={`word ${props.selected ? "selected" : ""}`}
      onClick={props.onClick}
    >
      {props.word}
    </button>
  );
};
