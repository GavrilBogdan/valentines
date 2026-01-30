"use client";

import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";

type Step = "intro" | "confirmed" | "question" | "yes";

export default function Home() {
  const firstMessage =
    "Bun venit! Înainte sa începem, trebuie să verificăm dacă ești iubu sau nu. Te rog introduce-ți numele în casuța de mai jos: PS: e foarte Important sa Utilizezi I cu majUscula";

  const successMessage = "❤️ Confirmat! Accesul îți este permis ! ❤️";
  const questionMessage =
    "Vrei să fii valentines-ul meu de Valentine’s Day? 💘";
  const yesMessage = "🥰Te iubesc foarte mult frumoasa mea❤️";

  const speed = 120;

  const [step, setStep] = useState<Step>("intro");
  const [message, setMessage] = useState(firstMessage);
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [inputValue, setInputValue] = useState("");

  const [yesScale, setYesScale] = useState(1);
  const [noScale, setNoScale] = useState(1);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (index >= message.length) return;

    const t = setTimeout(() => {
      setText((prev) => prev + message[index]);
      setIndex((prev) => prev + 1);
    }, speed);

    return () => clearTimeout(t);
  }, [index, message]);

  useEffect(() => {
    if (step === "confirmed" && index === message.length) {
      setTimeout(() => {
        setMessage(questionMessage);
        setText("");
        setIndex(0);
        setStep("question");
      }, 800);
    }
  }, [index, step, message]);

  function handleSubmit() {
    if (inputValue.trim() === "Iubu") {
      setMessage(successMessage);
      setText("");
      setIndex(0);
      setStep("confirmed");

      confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.7 },
        colors: ["#ff4d6d", "#ff758f", "#ffb3c1", "#ffffff"],
      });
    }
  }

  function moveNoButton() {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const maxX = rect.width / 2 - 60;
    const maxY = 100;

    setNoPos({
      x: Math.random() * maxX * (Math.random() > 0.5 ? 1 : -1),
      y: Math.random() * maxY * (Math.random() > 0.5 ? 1 : -1),
    });

    setNoScale((s) => Math.max(0.3, s - 0.15));
  }

  function handleYes() {
    setYesScale((s) => s + 0.25);

    confetti({
      particleCount: 200,
      spread: 120,
      origin: { y: 0.6 },
      colors: ["#ff4d6d", "#ff758f", "#ffb3c1"],
    });

    setTimeout(() => {
      setMessage(yesMessage);
      setText("");
      setIndex(0);
      setStep("yes");
    }, 400);
  }

  return (
    <section className="min-h-screen flex justify-center items-center">
      <div
        ref={containerRef}
        className="flex flex-col items-center min-h-[8rem] gap-5 relative"
      >
        {/* GIF – doar la întrebare */}
        {step === "question" && (
          <img
            src="/ber.gif"
            alt="ber"
            className="w-36 mb-2 pointer-events-none"
          />
        )}

        {/* TEXT */}
        <p className="text-3xl font-bold text-white text-center">{text}</p>

        {step === "intro" && (
          <>
            <input
              type="text"
              placeholder="Numele tău"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="text-center border-2 border-pink-200 py-2 px-4 rounded-2xl text-pink-100 bg-transparent"
            />

            <button
              onClick={handleSubmit}
              className="bg-green-400 px-4 rounded-lg text-white font-bold py-2 hover:bg-green-500 transition hover:scale-105"
            >
              Submit
            </button>
          </>
        )}

        {step === "question" && (
          <div className="relative flex gap-8 mt-6 h-24 items-center">
            <button
              onClick={handleYes}
              style={{ transform: `scale(${yesScale})` }}
              className="bg-pink-400 cursor-pointer px-8 py-3 rounded-xl text-white font-bold transition-transform duration-200"
            >
              DA 💖
            </button>

            <button
              onMouseEnter={moveNoButton}
              onClick={moveNoButton}
              style={{
                transform: `translate(${noPos.x}px, ${noPos.y}px) scale(${noScale})`,
              }}
              className="bg-gray-800 cursor-pointer px-8 py-3 rounded-xl text-white font-bold transition-transform duration-200 absolute"
            >
              NU
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
