import "./ConnectionsWordCard.css";

export const ConnectionsWordCard = (props: {
  word: string;
  selectable: boolean;
  onClick?: () => void;
  selected?: boolean;
}) => {
  return (
    <button
      className={`word ${props.selected ? "selected" : ""} ${props.selectable ? "selectable" : ""}`}
      onClick={props.onClick}
    >
      {props.word}
    </button>
  );
};
