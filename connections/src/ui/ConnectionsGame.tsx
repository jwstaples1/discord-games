import { WordGrid } from "./WordGrid";
import "./ConnectionsGame.css";
import { Controls, type ControlsProps } from "./Controls";
import { Mistakes } from "./Mistakes";
import { useEffect, useState, useTransition } from "react";
import { getConnectionsBoard } from "../interfaces/NYTConnectionsGame";
import type {
  ConnectionsCategory,
  ConnectionsCategoryCard,
} from "../types/ConnectionsBoard";

export const ConnectionsGame = () => {
  const [mistakesRemaining, setMistakesRemaining] = useState<number>(4);
  const [board, setBoard] = useState<Array<string>>([]);
  const [selectedCards, setSelectedCards] = useState<Array<string>>([]);
  const [_, startTransition] = useTransition();

  /** When we first laod the board, flatten the array based on the position provided */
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

  const shuffle = () => {
    return;
  };

  const deselectAll = () => {
    setSelectedCards([]);
  };

  const submit = () => {
    setMistakesRemaining((currentMistakes) => currentMistakes - 1);
  };

  const controlsProps: ControlsProps = {
    canShuffle: true,
    onShuffle: shuffle,
    canDeselectAll: selectedCards.length > 0,
    onDeselectAll: deselectAll,
    canSubmit: selectedCards.length === 4,
    onSubmit: submit,
  };

  return (
    <div id="game">
      <p id="header">Create four groups of four!</p>
      <WordGrid
        board={board}
        selected={selectedCards}
        toggleSelected={toggleSelected}
      />
      <Mistakes remaining={mistakesRemaining} />
      <Controls {...controlsProps} />
    </div>
  );
};
