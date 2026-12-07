/**
 * Fetches the connection board from NYT:
 * 
 * The full endpoint looks like `https://www.nytimes.com/svc/connections/v2/YYYY-MM-DD.json`.
 * We store the base, and then create the .json file we need to get based on today's date
 * 
 * To get around CORS for now, this is proxied by Vite
 */

import type { ConnectionsBoard } from "../types/ConnectionsBoard";

const NYT_CONNECTIONS_PROXY_BASE = "/nyt/svc/connections/v2";

export const getConnectionsBoard = async (): Promise<ConnectionsBoard> => {
    const today = new Date();

    /* Parse today's date and get the year, month, and day. 
    *  Month is 0-based, so 0 is Jan and 11 is Dec, meaning we have to add one to be useful
    */
    const [year, month, day] = [String(today.getFullYear()), String(today.getMonth() + 1).padStart(2, "0"), String(today.getDate()).padStart(2, "0")]

    const fileName: string = `${year}-${month}-${day}.json`

    // fetch the board from NYT
    try {
        const response = await fetch(`${NYT_CONNECTIONS_PROXY_BASE}/${fileName}`);
        if (!response.ok) {
            throw new Error();
        }

        const board = await response.json();

        if (!validateBoard(board)) {
            throw new Error();
        }

        // Simplify the return type to just the categories
        return { categories: board.categories };
    } catch (error) {
        console.error("An error occured fetching the board");

        // throw an error just to reject the promise for now
        throw new Error();
    }
}

const validateBoard = (board: any): board is ConnectionsBoard => {
    if (board["categories"] === undefined) {
        throw new Error();
    }

    const categories = board["categories"] as any[];

    // validate we have 4 valid categories
    if (categories.length !== 4) {
        throw new Error();
    }

    for (let i = 0; i < categories.length; i++) {
        const category = categories[i];

        if (category["title"] === undefined || category["cards"] === undefined) {
            throw new Error();
        }

        const cards = category["cards"] as any[];

        // validate we have 4 valid cards per category
        if (cards.length !== 4) {
            throw new Error();
        }

        for (let j = 0; j < cards.length; j++) {
            const card = cards[j];

            if (card["content"] === undefined || card["position"] === undefined) {
                throw new Error();
            }
        }
    }

    return true;
}