"use client";

import { useEffect, useState } from "react";
import { Textarea } from "./ui/textarea";
import prohibitedWordsJson from "@/lib/word.json";
import { Button } from "./ui/button";
import { Copy, Check } from "lucide-react";

interface RestrictedWord {
  word: string;
  alternatives: string[];
}

interface RestrictedWordsJSON {
  restrictedWords: RestrictedWord[];
}

export default function Checker() {
  const [prohibitedWords, setProhibitedWords] = useState<RestrictedWord[]>([]);
  const [inputText, setInputText] = useState("");
  const [isFound, setIsFound] = useState(false);
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const data: RestrictedWordsJSON = prohibitedWordsJson;
    setProhibitedWords(data.restrictedWords);
  }, []);

  const handleCheck = () => {
    const foundProhibitedWords = prohibitedWords.filter((word) =>
      inputText.toLowerCase().includes(word.word.toLowerCase())
    );

    if (foundProhibitedWords.length > 0) {
      setIsFound(true);
      setFoundWords(foundProhibitedWords.map((w) => w.word));
    } else {
      setIsFound(false);
      setFoundWords([]);
    }
  };

  const handleRewrite = () => {
    let rewritten = inputText;

    prohibitedWords.forEach((word) => {
      const regex = new RegExp(`\\b${word.word}\\b`, "gi");
      const hyphenated = word.word.slice(0, 2) + "-" + word.word.slice(2);
      rewritten = rewritten.replace(regex, hyphenated);
    });

    setInputText(rewritten);
    setIsFound(false);
    setFoundWords([]);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(inputText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  const renderTextWithHighlights = (text: string) => {
    if (!isFound || foundWords.length === 0) {
      return text;
    }

    let highlightedText = text;
    foundWords.forEach((word) => {
      const regex = new RegExp(`\\b(${word})\\b`, "gi");
      highlightedText = highlightedText.replace(
        regex,
        `<span style="text-decoration: underline; text-decoration-color: red; text-decoration-thickness: 2px; font-weight: 600;">$1</span>`
      );
    });

    return highlightedText;
  };

  return (
    <section className="py-10">
      <div className="max-w-4xl mx-auto px-4">
        <div className="relative">
          {inputText.trim() && (
            <Button
              onClick={handleCopy}
              className="absolute top-2 right-2 z-10 h-8 w-8 p-0 bg-transparent"
              variant="outline"
              size="sm"
            >
              {copied ? (
                <Check className="h-4 w-4" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          )}

          <div className="relative">
            <Textarea
              placeholder="Type your message here."
              className="h-[550px] py-6 px-4"
              onChange={(e) => setInputText(e.target.value)}
              value={inputText}
            />

            {isFound && (
              <div
                className="absolute inset-0 h-[550px] w-full rounded-md px-3 py-6 text-sm whitespace-pre-wrap pointer-events-none overflow-hidden"
                style={{
                  background: "transparent",
                  color: "transparent",
                  border: "none",
                }}
                dangerouslySetInnerHTML={{
                  __html: renderTextWithHighlights(inputText),
                }}
              />
            )}
          </div>
        </div>

        <div className="flex justify-between items-center pt-3">
          <Button
            className="border w-28 h-10"
            onClick={handleRewrite}
            disabled={!inputText.trim()}
          >
            Fix
          </Button>

          {isFound ? (
            <p className="text-red-500">Prohibited words found!</p>
          ) : (
            <p className="text-green-500">No prohibited words found.</p>
          )}

          <Button
            className="border w-28 h-10"
            onClick={handleCheck}
            disabled={!inputText.trim()}
          >
            Check
          </Button>
        </div>
      </div>
    </section>
  );
}
