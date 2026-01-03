import React, { useMemo, useState, useEffect } from "react";
import { BookOpen, Hash, MessageSquare, Smile } from "lucide-react";
import Phase from "./Phase";

// Helper to resolve asset URL (Vite/ESM)
const assetUrl = (relPath) => new URL(relPath, import.meta.url).toString();
const ALPHABETS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export default function Course() {
  const [activeSection, setActiveSection] = useState("Alphabet");
  const [activeItem, setActiveItem] = useState(null);
  const [practiceMode, setPracticeMode] = useState("Alphabet");

  // For demo, simulate learned signs number - replace with real user data fetch
  const [signsLearned, setSignsLearned] = useState(12);

  const sections = [
    { id: "Alphabet", name: "Alphabets", icon: BookOpen },
    { id: "Numbers", name: "Numbers", icon: Hash },
    { id: "Words", name: "Words", icon: MessageSquare },
    { id: "Phrases", name: "Phrases", icon: Smile }, // camera practice area
  ];

  const alphabetList = useMemo(
    () =>
      ALPHABETS.map((ch) => ({
        label: ch,
        img: assetUrl(`../assets/SignImages/${ch}.png`),
      })),
    []
  );

  const numberList = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        label: String(i + 1),
        img: assetUrl(`../assets/SignImages/${i + 1}.png`),
      })),
    []
  );

  const wordList = useMemo(() => {
    const words = ["HELLO", "PLEASE", "OK", "NO", "YES", "MEET", "NAME"];
    return words.map((w) => ({
      label: w,
      img: assetUrl(`../assets/SignImages/${w}.png`),
    }));
  }, []);

  const itemsForPractice = useMemo(() => {
    if (practiceMode === "Alphabet") return alphabetList;
    if (practiceMode === "Numbers") return numberList;
    if (practiceMode === "Words") return wordList;
    return alphabetList;
  }, [practiceMode, alphabetList, numberList, wordList]);

  const { title, description, items } = useMemo(() => {
    if (activeSection === "Alphabet") {
      return {
        title: "Alphabet",
        description: "Learn A–Z in American Sign Language with easy hand signs.",
        items: alphabetList,
      };
    }
    if (activeSection === "Numbers") {
      return {
        title: "Numbers",
        description: "Practice counting from 1 to 10 using sign language gestures.",
        items: numberList,
      };
    }
    if (activeSection === "Words") {
      return {
        title: "Words",
        description: "Learn common everyday words like Hello, Thank you, Please.",
        items: wordList,
      };
    }
    return {
      title: "Phrases",
      description: "Practice with live camera — make the correct sign to score.",
      items: itemsForPractice,
    };
  }, [activeSection, alphabetList, numberList, wordList, itemsForPractice]);

  useEffect(() => {
    if (items) setActiveItem(items?.[0] || null);
  }, [items]);

  const handlePracticeModeChange = (e) => {
    setPracticeMode(e.target.value);
  };

  const totalSigns = alphabetList.length + numberList.length + wordList.length;

  return (
    <main className="mx-auto mt-28 mb-16 min-h-screen max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar */}
        <aside className="lg:col-span-3">
          <div className="sticky top-24 rounded-2xl border border-gray-200 bg-white/80 backdrop-blur shadow-sm">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-semibold text-[#2B788B]">Sign Language Guide</h2>
            </div>
            <nav className="p-3 space-y-2">
              {sections.map((section) => {
                const active = activeSection === section.id;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={[
                      "group flex w-full items-center gap-3 rounded-xl px-4 py-3 text-base transition",
                      "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-400",
                      active ? "bg-blue-50 text-blue-700 ring-1 ring-blue-200" : "text-gray-700 hover:bg-gray-50",
                    ].join(" ")}
                  >
                    <section.icon className={["h-5 w-5", active ? "text-blue-600" : "text-gray-400 group-hover:text-gray-500"].join(" ")} />
                    <span className="truncate">{section.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>
        {/* Main */}
        <section className="lg:col-span-9">
          <header className="mb-6">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">{title}</h1>
            <p className="mt-2 text-gray-600">{description}</p>

            {/* Learning Progress Bar */}
            <div className="mt-4 mb-8">
              <label htmlFor="learnProgress" className="block mb-1 text-gray-700 font-semibold">
                Learning Progress: {signsLearned} / {totalSigns} signs learned
              </label>
              <div className="w-full bg-gray-200 h-6 rounded-full">
                <div
                  id="learnProgress"
                  className="bg-[#2B788B] h-6 rounded-full transition-width duration-1000"
                  style={{ width: `${(signsLearned / totalSigns) * 100}%` }}
                />
              </div>
            </div>

            {/* Show dropdown only on Phrases section */}
            {activeSection === "Phrases" && (
              <div className="mt-3">
                <label htmlFor="practiceMode" className="block mb-1 font-medium text-gray-700">
                  Select Practice Type:
                </label>
                <select
                  id="practiceMode"
                  value={practiceMode}
                  onChange={handlePracticeModeChange}
                  className="rounded border border-gray-300 px-3 py-2"
                >
                  <option value="Alphabet">Alphabets</option>
                  <option value="Numbers">Numbers</option>
                  <option value="Words">Words</option>
                </select>
              </div>
            )}
          </header>

          {/* Conditional render */}
          {activeSection === "Phrases" ? (
            <Phase type={activeSection} items={itemsForPractice} />
          ) : (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
              {/* List */}
              <div className="xl:col-span-5">
                <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
                  <div className="p-4 border-b border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-800">Pick one</h3>
                  </div>
                  <ul className="max-h-[55vh] overflow-auto divide-y  divide-gray-100">
                    {items?.map((it) => {
                      const selected = activeItem?.label === it.label;
                      return (
                        <li key={it.label}>
                          <button
                            onClick={() => setActiveItem(it)}
                            className={[
                              "flex w-full items-center justify-between px-4 py-3 transition",
                              "focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400",
                              selected ? "bg-blue-50" : "hover:bg-gray-50",
                            ].join(" ")}
                          >
                            <span className={["font-medium", selected ? "text-blue-700" : "text-gray-800"].join(" ")}>
                              {it.label}
                            </span>
                            {selected && (
                              <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                                Selected
                              </span>
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              {/* Preview */}
              <div className="xl:col-span-7">
                <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
                  <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-800">Preview</h3>
                    {activeItem?.label && <span className="text-sm text-gray-500">Showing: {activeItem.label}</span>}
                  </div>

                  <div className="p-6">
                    <div className="size-80 max-w-xl rounded-xl mx-auto ring-1 ring-gray-100 overflow-hidden">
                      <div className="aspect-square flex items-center justify-center">
                        {activeItem?.img ? (
                          <img src={activeItem.img} alt={activeItem.label} className="size-74 object-contain" loading="lazy" />
                        ) : (
                          <span className="text-gray-400">No image</span>
                        )}
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between">
                      <div className="text-lg font-semibold text-gray-900">{activeItem?.label}</div>
                      <div className="flex gap-3">
                        <button
                          onClick={() => {
                            const idx = items.findIndex((x) => x.label === activeItem?.label);
                            const next = items[(idx + 1) % items.length];
                            setActiveItem(next);
                          }}
                          className="rounded-xl bg-blue-600 text-white px-4 py-2 text-sm font-medium shadow hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-400"
                        >
                          Next →
                        </button>
                        <button
                          onClick={() => {
                            const idx = items.findIndex((x) => x.label === activeItem?.label);
                            const prev = items[(idx - 1 + items.length) % items.length];
                            setActiveItem(prev);
                          }}
                          className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-gray-700 ring-1 ring-gray-200 shadow-sm hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-400"
                        >
                          ← Prev
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 text-sm text-gray-500">
                  Tip: Use the sidebar to switch between sections; select an item from the list to preview its sign. Ensure image files exist with exact names.
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
