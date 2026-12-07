import { useEffect, useState, useTransition } from "react";
import "./WordGrid.css"
import { getConnectionsBoard } from "../interfaces/NYTConnectionsGame";
import type { ConnectionsCategory, ConnectionsCategoryCard } from "../types/ConnectionsBoard";
import { ConnectionsWordCard } from "./ConnectionsWordCard";

export const WordGrid = () => {
    const [board, setBoard] = useState<Array<string>>([]);
    const [isPending, startTransition] = useTransition();

    useEffect(() => {
        startTransition(async () => {
            const nytBoard = await getConnectionsBoard();
            const newBoard = new Array(16);

            nytBoard.categories.forEach((category: ConnectionsCategory) => {
                category.cards.forEach((card: ConnectionsCategoryCard) => {
                    newBoard[card.position] = card.content;
                })
            });

            setBoard(newBoard);
        })
    }, [])

    return <div id="wordGrid">
        {isPending ? <></> : board.map((word) =>
            <ConnectionsWordCard word={word} />
        )}
    </div>

}