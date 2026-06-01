"use client";

import {useCallback, useEffect, useRef, useState} from "react";
import Closing from "@/components/slides/Closing";
import Cover from "@/components/slides/Cover";
import Slide02 from "@/components/slides/Slide02";
import Slide03 from "@/components/slides/Slide03";
import Slide04 from "@/components/slides/Slide04";
import Slide07 from "@/components/slides/Slide07";
import Slide08 from "@/components/slides/Slide08";
import Slide09 from "@/components/slides/Slide09";
import Slide11 from "@/components/slides/Slide11";
import Slide13 from "@/components/slides/Slide13";
import Slide14 from "@/components/slides/Slide14";
import Slide15 from "@/components/slides/Slide15";
import Slide17 from "@/components/slides/Slide17";

const slides = [
  Cover,
  Slide02,
  Slide03,
  Slide04,
  Slide07,
  Slide08,
  Slide09,
  Slide11,
  Slide13,
  Slide14,
  Slide15,
  Slide17,
  Closing,
];

interface DeckPlayerProps {
  initialSlide: number;
}

export default function DeckPlayer({initialSlide}: DeckPlayerProps) {
  const [current, setCurrent] = useState(initialSlide);
  const [scale, setScale] = useState(1);
  const didHydrate = useRef(false);

  const goNext = useCallback(() => {
    setCurrent((value) => {
      return Math.min(value + 1, slides.length - 1);
    });
  }, []);

  const goPrev = useCallback(() => {
    setCurrent((value) => {
      return Math.max(value - 1, 0);
    });
  }, []);

  useEffect(() => {
    const updateScale = () => {
      setScale(Math.min(window.innerWidth / 1280, window.innerHeight / 720));
    };
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (["ArrowRight", "ArrowDown", " "].includes(event.key)) {
        event.preventDefault();
        goNext();
      }

      if (["ArrowLeft", "ArrowUp"].includes(event.key)) {
        event.preventDefault();
        goPrev();
      }

      if (event.key === "Home") {
        event.preventDefault();
        setCurrent(0);
      }

      if (event.key === "End") {
        event.preventDefault();
        setCurrent(slides.length - 1);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goNext, goPrev]);

  useEffect(() => {
    if (!didHydrate.current) {
      didHydrate.current = true;
      return;
    }

    const url = new URL(window.location.href);
    url.searchParams.set("slide", String(current + 1));
    window.history.replaceState({}, "", url.toString());
  }, [current]);

  const SlideComponent = slides[current];

  return (
    <>
      <main className="deck-stage">
        <div
          className="deck-scale"
          style={{
            transform: `scale(${scale})`,
          }}
        >
          <SlideComponent />
        </div>
      </main>
      <div className="slide-counter">
        {current + 1} / {slides.length}
      </div>
      <div className="nav-hint">Use arrow keys to navigate</div>
    </>
  );
}
