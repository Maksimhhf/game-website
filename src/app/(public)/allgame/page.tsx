"use client";
import React, { useEffect, useRef } from "react";
import { games } from "../games/page.games";
import Link from "next/link";
import Header from "../header/page.header";
import { gsap } from "gsap";

const AllGamesPage = () => {
  const cardsRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    gsap.fromTo(
      titleRef.current,
      {
        opacity: 0,
        y: -50,
        scale: 0.5,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        ease: "back.out(1.7)",
      }
    );

    cardsRef.current.forEach((card, index) => {
      if (card) {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            x: -10,
            scale: 0,
          },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 1.2,
            ease: "power3.out",
            delay: 0.3 + index * 0.15,
          }
        );
      }
    });
  }, []);

  return (
    <>
      <div className="fixed inset-0 bg-black z-0"></div>
      <header className="sticky top-0 left-0 w-full z-20 pointer-events-auto">
        <div className="backdrop-blur-[2px] bg-black/20">
          <Header />
        </div>
      </header>
      <div className="relative min-h-screen font-[Playfair_Display]">
        <div className="absolute inset-0 bg-black z-0"></div>
        <div className="relative z-10 p-10">
          <h1
            ref={titleRef}
            className="text-white text-5xl font-bold mt-7 mb-15 flex justify-center"
          >
            All Games
          </h1>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {games.map((game, index) => (
              <Link
                key={game.id}
                href={`/allgame/${game.id}`}
                ref={(el) => {
                  cardsRef.current[index] = el;
                }}
                 className="bg-gray-800 rounded-lg overflow-hidden"
              >
                <div className="relative h-64">
                  <img
                    src={game.image}
                    alt={game.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h2 className="text-white text-xl font-bold mb-2">
                    {game.title}
                  </h2>
                  <p className="text-gray-400 text-sm mb-2">{game.genre}</p>
                  <p className="text-gray-300 text-sm line-clamp-3">
                    {game.description || game.description}
                  </p>
                  <div className="mt-4">
                    <span className="text-gray-400 text-base">More →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default AllGamesPage;