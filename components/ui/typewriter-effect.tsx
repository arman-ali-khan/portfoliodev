"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export const TypewriterEffect = ({
  words,
  className,
  cursorClassName,
}: {
  words: {
    text: string;
    className?: string;
  }[];
  className?: string;
  cursorClassName?: string;
}) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const typingSpeed = isDeleting ? 50 : 100;
    const word = words[currentWordIndex].text;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(word.slice(0, currentText.length + 1));
      } else {
        setCurrentText(word.slice(0, currentText.length - 1));
      }
    }, typingSpeed);

    if (!isDeleting && currentText === word) {
      setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentWordIndex((currentWordIndex + 1) % words.length);
    }

    return () => clearTimeout(timeout);
  }, [currentText, currentWordIndex, isDeleting, words]);

  return (
    <div className={cn("inline-flex text-center", className)}>
      {words.map((word, idx) => {
        const isCurrentWord = idx === currentWordIndex;
        return (
          <div key={word.text} className="relative inline-flex">
            {isCurrentWord && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={cn("inline-block", word.className)}
              >
                {currentText}
              </motion.span>
            )}
            {isCurrentWord && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
                className={cn(
                  "inline-block w-[2px] h-[80%] bg-primary ml-[2px]",
                  cursorClassName
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};