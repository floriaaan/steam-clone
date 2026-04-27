import { Layout } from "../components/Layout/Layout";
import { useAuth } from "../hooks/useAuth";
import { useEffect } from "react";
import { useInstall } from "../hooks/useInstall";
import { useRouter } from "next/router";
import { GameCard } from "../components/Game/GameCard";

import Link from "next/link";
import dynamic from "next/dynamic";
import { Store } from "../components/Icons/Store";

import { getAllGames } from "../libs/mockData";

const { MotionSlider } = dynamic(() => import("../components/MotionSlider"), {
  ssr: false,
});

export default function Index({ games }) {
  const { user, library } = useAuth();
  const { installed } = useInstall();
  const router = useRouter();

  useEffect(() => {
    if (installed) router.push("/library", "/");
  }, [installed]);

  return (
    <Layout noPadding>
      <section className="flex flex-col grid-cols-3 gap-4 px-8 pt-32 pb-24 lg:px-24 md:grid lg:grid-cols-4">
        <div className="flex-col justify-center hidden row-span-2 space-y-4 text-center text-gray-200 lg:flex">
          <h3 className="flex justify-start mb-6 text-3xl font-extrabold tracking-tight text-white select-none md:text-5xl ">
            Featured
          </h3>
          <LinkCard href="/" title="Now" />
          <LinkCard href="/store/promotions" title="Promotions" />
          <LinkCard href="/store/independants" title="Independants" />
          <LinkCard href="/store/friends" title="Friends games" />
        </div>

        <div className="flex col-span-2 row-span-2">
          <GameCard size="2xl" {...games[6]} />
        </div>

        <GameCard {...games[7]} />

        <GameCard {...games[0]} />

        <div className="flex col-span-2 row-span-2">
          <GameCard size="2xl" {...games[3]} />
        </div>

        <div className="row-span-2">
          <GameCard {...games[1]} />
        </div>

        <LinkCard
          href="/store"
          icon={<Store className="w-5 h-5 mr-2" />}
          title="Store"
        />

        <GameCard {...games[4]} />
      </section>
    </Layout>
  );
}

export async function getStaticProps() {
  const games = getAllGames();
  return { props: { games } };
}

const LinkCard = ({ icon, title, href }) => (
  <Link href={href}>
    <a
      className={`bg-gray-800 bg-opacity-90 py-5 w-full rounded-lg inline-flex ${
        icon ? "justify-center" : "pl-12"
      } items-center text-gray-200 font-extrabold tracking-tight hover:bg-opacity-100 hover:text-black hover:bg-yellow-500 transition duration-500`}
    >
      {icon}
      {title}
    </a>
  </Link>
);

