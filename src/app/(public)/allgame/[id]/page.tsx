"use client";
import React, { useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import { games } from "../../games/page.games";
import { gsap } from "gsap";

const Game_Page = () => {
  const { id } = useParams();
  const router = useRouter();
  const game = games.find((g) => g.id === id);

 
  const btnRef = useRef<HTMLButtonElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const gradeRef = useRef<HTMLDivElement>(null);
  const genreRef = useRef<HTMLDivElement>(null);
  const descriptionTitleRef = useRef<HTMLDivElement>(null);
  const descriptionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
   
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      btnRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.6 }
    )
      .fromTo(
        imageRef.current,
        { opacity: 0, scale: 0.8, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 0.8 },
        "-=0.3"
      )
      .fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6 },
        "-=0.4"
      )
      .fromTo(
        gradeRef.current,
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.5 },
        "-=0.3"
      )
      .fromTo(
        genreRef.current,
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.5 },
        "-=0.3"
      )
      .fromTo(
        descriptionTitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5 },
        "-=0.2"
      );

    if (descriptionRef.current) {
      const paragraphs = descriptionRef.current.querySelectorAll("p");
      tl.fromTo(
        paragraphs,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.15 },
        "-=0.3"
      );
    }
  }, []);

  return (
    <div className="bg-black text-white font-[Playfair_Display]">
      <button
        ref={btnRef}
        className="gp_btn"
        onClick={() => router.back()}
        style={{ opacity: 0 }}
      >
        <div className="gp_btn_icon">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="currentColor"
          >
            <path d="M7.82843 10.9999H20V12.9999H7.82843L13.1924 18.3638L11.7782 19.778L4 11.9999L11.7782 4.22168L13.1924 5.63589L7.82843 10.9999Z"></path>
          </svg>
        </div>
        <div className="gp_btn_text">
          <p>Back</p>
        </div>
      </button>
      <div>
        <div ref={imageRef} className="gp_big_icon" style={{ opacity: 0 }}>
          <img src={game?.image} alt="" />
        </div>
      </div>
      <div>
        <div>
          <div ref={titleRef} className="gp_big_text" style={{ opacity: 0 }}>
            <h1>{game?.title}</h1>
          </div>
        </div>
        <div ref={gradeRef} className="gp_grade" style={{ opacity: 0 }}>
          <div className="gp_grade_text">
            <p>Grade: 5/5</p>
          </div>
          <div className="gp_grade_icon">
            <img src="/Stars.svg" alt="" />
          </div>
        </div>
        <div>
          <div ref={genreRef} className="gp_genre" style={{ opacity: 0 }}>
            <p>{game?.genre}</p>
          </div>
        </div>
        <div className="gp_description">
          <div
            ref={descriptionTitleRef}
            className="gp_description_small"
            style={{ opacity: 0 }}
          >
            <p>Description</p>
          </div>
          <div ref={descriptionRef} className="gp_description_big space-y-6">
            {game?.description_big
              .split("\n\n")
              .map(
                (paragraph, i) =>
                  paragraph.trim() && (
                    <p
                      key={i}
                      className="text-justify leading-relaxed text-lg"
                      style={{ opacity: 0 }}
                    >
                      {paragraph.trim()}
                    </p>
                  )
              )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Game_Page;