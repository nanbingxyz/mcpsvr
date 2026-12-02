"use client";
import Footer from "@/components/footer";
import HeroText from "@/components/hero-text";
import { RetroGrid } from "@/components/ui/retro-grid";
import SearchInput from "@/components/search-input";
import categoryLabels from "@/lib/server-categories.json";
import allServers from "@/public/servers.json";
import { useState, useMemo, useCallback, useEffect } from "react";
import ServerDialog from "@/components/server-dialog";
import { cn } from "@/lib/utils";

const cmdBgColor = (cmd: string) => {
  switch (cmd) {
    case "npx":
      return "bg-blue-100";
    case "uvx":
      return "bg-violet-100";
    case "node":
      return "bg-green-100";
    case "python":
      return "bg-purple-100";
    default:
      return "bg-gray-100";
  }
};

const catalog = allServers
  .map(({ category, ...config }) => ({ category, config }))
  .sort(({ config: a }, { config: b }) =>
    (a.name || a.key).localeCompare(b.name || b.key),
  );
const catalogCategories = new Set(catalog.map(({ category }) => category));
const categoryNames = new Map(Object.entries(categoryLabels));
const availableCategories = [...categoryNames].filter(
  ([category]) => catalogCategories.has(category),
);
const categoryButtonClass =
  "min-h-9 rounded-full border border-stone-200 bg-white px-2 py-0.5 smpx-2.5 sm:py-1.5 text-xs sm:text-[13px] font-medium text-stone-700 transition-colors hover:border-stone-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-700 aria-pressed:border-stone-800 aria-pressed:bg-stone-800 aria-pressed:text-white sm:px-3.5 sm:text-sm";

function CopyServerButton({ config }: { config: (typeof catalog)[number]["config"] }) {
  const [label, setLabel] = useState<"Copy" | "Copied" | "Copy failed">("Copy");

  useEffect(() => {
    if (label === "Copy") return;

    const timeout = window.setTimeout(() => setLabel("Copy"), 2000);
    return () => window.clearTimeout(timeout);
  }, [label]);

  async function copyConfig() {
    try {
      await navigator.clipboard.writeText(JSON.stringify(config, null, 2));
      setLabel("Copied");
    } catch {
      setLabel("Copy failed");
    }
  }

  return (
    <button
      type="button"
      className="shrink-0 rounded-full bg-neutral-100 px-4 py-1 text-sm group-hover:bg-red-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-700"
      onClick={copyConfig}
    >
      <span aria-live="polite">{label}</span>
    </button>
  );
}

export default function Home() {
  const [keywords, setKeywords] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const [server, setServer] = useState<
    (typeof catalog)[number]["config"] | null
  >(null);
  const onSearch = useCallback((words: string[]) => {
    setKeywords(words.map((word) => word.toLowerCase()));
  }, []);

  const toggleCategory = (category: string) => {
    setSelectedCategories((current) =>
      current.includes(category)
        ? current.filter((value) => value !== category)
        : [...current, category],
    );
  };

  const searchPattern = useMemo(() => {
    if (keywords.length === 0) return null;
    const escaped = keywords.map((word) =>
      word.replace(/[.*+?^${}|[\]\\]/g, "\\$&"),
    );
    return new RegExp("(" + escaped.join("|") + ")", "gi");
  }, [keywords]);

  const highlightText = (text: string) =>
    searchPattern
      ? text.split(searchPattern).map((part, index) =>
          index % 2 === 0 ? (
            part
          ) : (
            <mark className="highlight" key={index}>
              {part}
            </mark>
          ),
        )
      : text;

  const servers = catalog.filter(({ category, config }) => {
    if (
      selectedCategories.length > 0 &&
      !selectedCategories.includes(category)
    ) {
      return false;
    }
    const name = (config.name || config.key).toLowerCase();
    const description = (config.description || "").toLowerCase();
    return keywords.every(
      (word) => name.includes(word) || description.includes(word),
    );
  });

  return (
    <div className="mx-auto w-full h-full flex flex-col">
      <header className="mb-4 w-full sm:px-2">
        <div className="border-b py-2 sm:px-0 px-2">
          <div className="flex justify-between items-center max-w-6xl mx-auto">
            <div className="mr-3 flex-shrink-0">
              <img src="/logo.png" width="48" alt="mcpsvr logo" />
            </div>
            <div className="flex min-w-0 gap-2">
              <SearchInput onSearch={onSearch} />
              <a
                href="https://github.com/nanbingxyz/mcpsvr"
                target="_blank"
                className="bg-stone-800 px-2 sm:px-4 py-2 rounded-md text-gray-50 flex shrink-0 justify-start gap-1"
              >
                <svg
                  width="24px"
                  height="24px"
                  strokeWidth="1"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  color="#FFFFFF"
                >
                  <path
                    d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                    stroke="#FFFFFF"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                  <path
                    d="M14.3333 19V17.137C14.3583 16.8275 14.3154 16.5163 14.2073 16.2242C14.0993 15.9321 13.9286 15.6657 13.7067 15.4428C15.8 15.2156 18 14.4431 18 10.8989C17.9998 9.99256 17.6418 9.12101 17 8.46461C17.3039 7.67171 17.2824 6.79528 16.94 6.01739C16.94 6.01739 16.1533 5.7902 14.3333 6.97811C12.8053 6.57488 11.1947 6.57488 9.66666 6.97811C7.84666 5.7902 7.05999 6.01739 7.05999 6.01739C6.71757 6.79528 6.69609 7.67171 6.99999 8.46461C6.35341 9.12588 5.99501 10.0053 5.99999 10.9183C5.99999 14.4366 8.19999 15.2091 10.2933 15.4622C10.074 15.6829 9.90483 15.9461 9.79686 16.2347C9.68889 16.5232 9.64453 16.8306 9.66666 17.137V19"
                    stroke="#FFFFFF"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                  <path
                    d="M9.66667 17.7018C7.66667 18.3335 6 17.7018 5 15.7544"
                    stroke="#FFFFFF"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
                <span className="hidden sm:inline">Submit</span>
              </a>
            </div>
          </div>
        </div>
        <div className="header">
          <div className="relative overflow-hidden ">
            <RetroGrid className="inset-0 hidden md:block" />
            <div className="relative px-4 md:px-0 ">
              <HeroText />
            </div>
            <div
              role="group"
              aria-label="Filter by category"
              className="mx-auto mb-2 sm:mb-6 flex max-w-5xl flex-wrap justify-center gap-1.5 px-4 sm:gap-2 -mt-6 sm:-mt-4"
            >
              <button
                type="button"
                aria-pressed={selectedCategories.length === 0}
                className={categoryButtonClass}
                onClick={() => setSelectedCategories([])}
              >
                All categories
              </button>
              {availableCategories.map(([category, label]) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selectedCategories.includes(category)}
                  className={categoryButtonClass}
                  onClick={() => toggleCategory(category)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>
      <main className="w-full flex-grow px-4">
        <p
          role="status"
          className={
            servers.length > 0 ? "sr-only" : "py-12 text-center text-stone-600"
          }
        >
          {servers.length > 0
            ? servers.length === 1
              ? "1 server found"
              : servers.length + " servers found"
            : "No servers match your search and category filters."}
        </p>
        <div className="servers grid justify-items-start gap-4">
          {servers.map(({ category, config: s }) => (
            <div
              key={s.key}
              className="hover:bg-stone-100 p-4 rounded-lg sm:max-w-72 w-full bg-stone-50 text-left flex flex-col group"
            >
              <div
                className="cursor-pointer"
                onClick={() => {
                  setServer(s);
                  setOpen(true);
                }}
              >
                <div className="text-xl font-medium mb-2">
                  {highlightText(s.name || s.key)}
                </div>
                <div className="flex flex-start gap-2 items-center mb-2">
                  {s.command && (
                    <div
                      className={cn(
                        "text-sm px-2 rounded-md",
                        cmdBgColor(s.command),
                      )}
                    >
                      {s.command}
                    </div>
                  )}
                  {s.homepage && (
                    <div>
                      <a
                        href={s.homepage}
                        target="_blank"
                        className="text-sm text-gray-400 hover:text-gray-600"
                      >
                        {new URL(s.homepage).hostname}
                      </a>
                    </div>
                  )}
                </div>
                <div
                  className="text-sm overflow-hidden h-[85px]"
                  style={{
                    display: "-webkit-box",
                    WebkitLineClamp: 5,
                    WebkitBoxOrient: "vertical",
                    lineHeight: "1.2",
                  }}
                >
                  {highlightText(s.description || "")}
                </div>
              </div>
              <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                <span className="text-sm text-stone-600">
                  {categoryNames.get(category) ?? category}
                </span>
                <CopyServerButton config={s} />
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
      {server && <ServerDialog server={server} open={open} setOpen={setOpen} />}
    </div>
  );
}
