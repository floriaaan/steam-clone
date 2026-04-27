import { getAllGames } from "../../libs/mockData";

const Insert = ({ games }) => {
  return (
    <div className="p-8 text-white bg-gray-900 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Mock Game Catalogue</h1>
      <ul className="space-y-2">
        {games.map((game) => (
          <li key={game.slug} className="bg-gray-800 rounded p-3">
            <span className="font-semibold text-yellow-400">{game.slug}</span>
            {" — "}
            {game.title}
          </li>
        ))}
      </ul>
    </div>
  );
};

export async function getStaticProps() {
  const games = getAllGames();
  return { props: { games } };
}

export default Insert;

