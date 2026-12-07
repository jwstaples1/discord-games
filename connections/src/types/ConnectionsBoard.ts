// Represents 1 card in the category
export interface ConnectionsCategoryCard {
    content: string;
    position: number;
}

// Represents a category on the board
export interface ConnectionsCategory {
    title: string;
    cards: ConnectionsCategoryCard[];
}

// Represents the full board
export interface ConnectionsBoard {
    categories: ConnectionsCategory[];
}