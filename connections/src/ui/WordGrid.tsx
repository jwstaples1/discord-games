import "./WordGrid.css";
import { ConnectionsWordCard } from "./ConnectionsWordCard";

export interface WordGridProps {
  board: string[];
  selected: string[];
  toggleSelected: (word: string) => void;
}

export const WordGrid = ({
  board,
  selected,
  toggleSelected,
}: WordGridProps) => {
  return (
    <div id="wordGrid">
      {board.map((word) => (
        <ConnectionsWordCard
          word={word}
          onClick={toggleSelected.bind(this, word)}
          selected={
            selected.findIndex(
              (selectedWord: string) => selectedWord === word,
            ) !== -1
          }
          selectable={selected.length < 4}
        />
      ))}
    </div>
  );
};
