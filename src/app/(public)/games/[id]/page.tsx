"use client";
import React, { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import Header from "../../header/page.header";
import { games } from "../page.games";
import Btn_first from "../../First/page.btn";
import Change from "../../halper/page.change";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

interface GameType {
  id: string;
  title: string;
  image: string;
  small_image: string;
  first_platform?: string;
  genre?: string;
  description?: string;
}

const Game = () => {
  const params = useParams();
  const id = params.id as string;
  const initialGame = games.find((g) => g.id === id) as GameType;

  if (!initialGame) return <div>Game not found</div>;

  const [activeGame, setActiveGame] = useState<GameType>(initialGame);
  const [transitioning, setTransitioning] = useState(false);

  const bgRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const platformRef = useRef<HTMLDivElement>(null);
  const genreRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<(HTMLDivElement | null)[]>([]);
  const overlayRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  const otherGames = games.filter((g) => g.id !== activeGame.id);

  useEffect(() => {
    if (!bgRef.current) return;

    // Убиваем старые ScrollTriggers
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

    gsap.set(
      [
        titleRef.current,
        platformRef.current,
        genreRef.current,
        descRef.current,
        btnRef.current,
      ],
      { opacity: 0, y: 30 }
    );

    gsap.set(bgRef.current, { opacity: 1 });

    if (headerRef.current) gsap.set(headerRef.current, { opacity: 0, y: -20 });

    // КЛЮЧЕВОЕ ИЗМЕНЕНИЕ: Сразу делаем карточки видимыми
    cardRef.current.forEach((card) => {
      if (card) gsap.set(card, { opacity: 1, x: 0 });
    });

    const tl = gsap.timeline();

    if (headerRef.current) {
      tl.to(headerRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
      });
    }

    tl.to(
      [
        titleRef.current,
        platformRef.current,
        genreRef.current,
        descRef.current,
        btnRef.current,
      ],
      { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: "power2.out" },
      "-=0.4"
    );

    // Создаём ScrollTrigger только если не идёт переход
    if (!transitioning) {
      cardRef.current.forEach((card) => {
        if (!card) return;

        // Устанавливаем начальное состояние для scroll-анимации
        gsap.set(card, { opacity: 0, x: -80 });

        ScrollTrigger.create({
          trigger: card,
          start: "top 80%",
          onEnter: () => {
            gsap.to(card, {
              opacity: 1,
              x: 0,
              duration: 0.6,
              ease: "power2.out",
            });
          },
          onLeaveBack: () => {
            gsap.to(card, {
              opacity: 0,
              x: -80,
              duration: 0.3,
              ease: "power2.out",
            });
          },
        });
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [activeGame, transitioning]); // Добавили transitioning в зависимости

  const handleCardClick = (e: React.MouseEvent, game: GameType) => {
    e.preventDefault();
    if (!overlayRef.current || transitioning) return;
    setTransitioning(true);

    const overlay = overlayRef.current;
    const card = e.currentTarget as HTMLDivElement;

    // Убиваем все ScrollTriggers перед переходом
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

    gsap.to(
      [
        titleRef.current,
        platformRef.current,
        genreRef.current,
        descRef.current,
        btnRef.current,
        headerRef.current,
      ],
      {
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
      }
    );

    // Скрываем все карточки перед переходом
    gsap.to(cardRef.current.filter(Boolean), {
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
    });

    window.scrollTo(0, 0);

    const rect = card.getBoundingClientRect();

    gsap.set(overlay, {
      display: "block",
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
      borderRadius: "20px",
      backgroundImage: `url(${game.image})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      position: "fixed",
      zIndex: 9999,
      opacity: 1,
    });

    const tl = gsap.timeline({
      onComplete: () => {
        if (bgRef.current)
          gsap.set(bgRef.current, { backgroundImage: `url(${game.image})` });
        gsap.set(overlay, { display: "none" });

        setActiveGame(game);

        gsap.to(headerRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
        });

        gsap.fromTo(
          [
            titleRef.current,
            platformRef.current,
            genreRef.current,
            descRef.current,
            btnRef.current,
          ],
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" }
        );

        // Плавно показываем новые карточки
        gsap.fromTo(
          cardRef.current.filter(Boolean),
          { opacity: 0, x: -80 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            ease: "power2.out",
            stagger: 0.1,
            onComplete: () => {
              // Переход завершён
              setTransitioning(false);
            },
          }
        );
      },
    });

    tl.to(overlay, {
      left: 0,
      top: 0,
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
      duration: 0.6,
      ease: "power3.inOut",
    });
  };

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      <div
        ref={bgRef}
        className="fixed inset-0 bg-cover bg-center bg-black z-0"
        style={{ backgroundImage: `url(${activeGame.image})` }}
      />
      <header
        ref={headerRef}
        className="sticky top-0 left-0 w-full z-20 pointer-events-auto"
      >
        <div className="backdrop-blur-[2px] bg-black/20">
          <Header />
        </div>
      </header>

      <div className="relative z-10 p-10 text-white">
        <div ref={titleRef} className="first_big_text mb-4">
          <h1>{activeGame.title}</h1>
        </div>
        <div ref={platformRef} className="platform mb-3">
          <div className="star mb-2">
            <img src="/Stars.svg" alt="" />
          </div>
          <Change
            className="first_platform"
            text={activeGame.first_platform || ""}
            lineColor="red"
          />
        </div>

        <Change
          className="genre mb-3"
          text={activeGame.genre || ""}
          lineColor="red"
          ref={genreRef}
        />

        <div ref={descRef} className="first_text mb-6">
          <p>{activeGame.description}</p>
        </div>

        <Btn_first ref={btnRef} />

        <div className="icon_games flex justify-end flex-wrap gap-4 mt-10">
          {otherGames.map((game, i) => (
            <div
              key={game.id}
              ref={(el) => {
                cardRef.current[i] = el;
              }}
              onClick={(e) => handleCardClick(e, game)}
              className="relative cursor-pointer"
            >
              <img
                src={game.small_image}
                alt={game.title}
                className="rounded-xl w-40 h-56 object-cover hover:scale-105 transition-transform"
              />
              <p className="absolute bottom-2 left-2 text-white text-sm">
                {game.title}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div
        ref={overlayRef}
        className="fixed inset-0 z-30 pointer-events-none"
      ></div>
    </div>
  );
};

export default Game;