import games from "../public/data/games.json";

export const getAllGames = () => games;

export const getGameBySlug = (slug) =>
  games.find((game) => game.slug === slug) ?? null;

export const getAllSlugs = () => games.map((game) => game.slug);
