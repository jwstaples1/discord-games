import { useEffect, useState, useTransition } from "react";
import "./WordGrid.css";
import { getConnectionsBoard } from "../interfaces/NYTConnectionsGame";
import type {
  ConnectionsCategory,
  ConnectionsCategoryCard,
} from "../types/ConnectionsBoard";
import { ConnectionsWordCard } from "./ConnectionsWordCard";

export const WordGrid = () => {
  const [board, setBoard] = useState<Array<string>>([]);
  const [selectedCards, setSelectedCards] = useState<Array<string>>([]);
  const [isPending, startTransition] = useTransition();

  /**
   * If the card toggled is already selected, unselect it
   * If the card isnt selected, check if we already have 4 cards selected
   * If we do have 4 cards selected, ignore the toggle. Otherwise select it.
   */
  const toggleSelected = (word: string) => {
    const newSelection = selectedCards.slice();
    const existingIndex = newSelection.findIndex(
      (selectedWord: string) => selectedWord === word,
    );

    // Handle the case where we find the selection
    if (existingIndex !== -1) {
      newSelection.splice(existingIndex, 1);
      setSelectedCards(newSelection);
      return;
    }

    // if we dont find the selection and have less than 4, select it
    if (selectedCards.length < 4) {
      newSelection.push(word);
      setSelectedCards(newSelection);
      return;
    }
  };

  useEffect(() => {
    startTransition(async () => {
      const nytBoard = await getConnectionsBoard();
      const newBoard = new Array(16);

      nytBoard.categories.forEach((category: ConnectionsCategory) => {
        category.cards.forEach((card: ConnectionsCategoryCard) => {
          newBoard[card.position] = card.content;
        });
      });

      setBoard(newBoard);
    });
  }, []);

  return (
    <div id="wordGrid">
      {isPending ? (
        <></>
      ) : (
        board.map((word) => (
          <ConnectionsWordCard
            word={word}
            onClick={toggleSelected.bind(this, word)}
            selected={
              selectedCards.findIndex(
                (selectedWord: string) => selectedWord === word,
              ) !== -1
            }
          />
        ))
      )}
    </div>
  );
};
