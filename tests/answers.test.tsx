import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { LocaleProvider } from "../src/i18n/index.ts";
import { AnswerSurface } from "../src/results/answers/AnswerSurface.tsx";
import { Answers } from "../src/results/answers/Answers.tsx";
import { WeatherAnswer } from "../src/results/answers/WeatherAnswer.tsx";
import type { AnswerData } from "../src/results/types.ts";

afterEach(() => {
  cleanup();
});

const stockBase = {
  answer: "",
  engine: "stock_quote",
  url: "",
  template: "answer/stock.html",
};

const fullStock: AnswerData = {
  ...stockBase,
  template: "answer/stock.html",
  data: {
    kind: "stock",
    symbol: "AAPL",
    name: "Apple Inc.",
    market: "US",
    exchange: "NASDAQ",
    currency: "USD",
    price: 100.5,
    previous_close: 99,
    change: 1.5,
    change_percent: 1.52,
    open: 99.5,
    high: 101,
    low: 99,
    pe: null,
    market_cap: null,
    avg_volume: null,
    week52_high: null,
    week52_low: null,
    as_of_date: "2026-12-04",
    as_of_time: "",
    ranges: {
      "1D": {
        labels: ["10:00", "10:05"],
        candles: [
          [100, 101, 99, 100.5, 123],
          [100.5, 101.5, 100, 101, 130],
        ],
      },
    },
  },
} as unknown as AnswerData;

describe("Answers render boundary", () => {
  it("renders the full stock payload with the price hero", () => {
    render(
      <LocaleProvider locale="en">
        <Answers answers={[fullStock]} />
      </LocaleProvider>,
    );
    expect(screen.getByText("Apple Inc.")).toBeTruthy();
    expect(screen.getByText("+1.50 (+1.52%)")).toBeTruthy();
    // the range pills speak the catalog, never raw keys (the keys were
    // missing from the package catalog after the client-side move)
    expect(screen.getByText("1D")).toBeTruthy();
    expect(screen.queryByText("range_1d")).toBeNull();
  });

  it("degrades null hero numbers instead of crashing (partial payload)", () => {
    const partial = {
      ...fullStock,
      data: {
        ...(fullStock as { data: Record<string, unknown> }).data,
        price: null,
        change: null,
        change_percent: null,
        previous_close: null,
        ranges: {
          "1M": {
            labels: ["2026-11-20", "2026-11-21"],
            candles: [
              [340, 348, 339, 346, 900],
              [346, 350, 344, 347, 900],
            ],
          },
        },
      },
    } as unknown as AnswerData;
    render(
      <LocaleProvider locale="en">
        <Answers answers={[partial]} />
      </LocaleProvider>,
    );
    expect(screen.getByText("Apple Inc.")).toBeTruthy();
    // the null hero numbers degrade to the zero-change string (text nodes
    // split across the icon/spans, so match the section text)
    expect(document.querySelector("section")?.textContent ?? "").toContain("0.00");
    // no 1D in the payload: the chart falls to the first available range
    // (the hardcoded 1D default rendered an empty chart, live bug shape)
    expect(document.querySelector("section")?.querySelector("svg")).toBeTruthy();
  });

  it("degrades a stock answer without its payload to the raw text", () => {
    const bare = { ...stockBase, template: "answer/stock.html", answer: "AAPL 100.5" } as unknown as AnswerData;
    render(
      <LocaleProvider locale="en">
        <Answers answers={[bare]} />
      </LocaleProvider>,
    );
    expect(screen.getByText("AAPL 100.5")).toBeTruthy();
    expect(screen.queryByText("Apple Inc.")).toBeNull();
  });

  it("renders a legacy answer string", () => {
    const legacy: AnswerData = {
      template: "answer/legacy.html",
      answer: "3",
      engine: "basic",
      url: "",
    };
    render(
      <LocaleProvider locale="en">
        <Answers answers={[legacy]} />
      </LocaleProvider>,
    );
    expect(screen.getByText("3")).toBeTruthy();
  });
});

describe("WeatherAnswer compact top-right meta", () => {
  const weatherAnswer: Extract<AnswerData, { template: "answer/weather.html" }> = {
    template: "answer/weather.html",
    engine: "open-meteo",
    service: "Open-Meteo",
    url: "https://open-meteo.org/",
    current: {
      summary: "light rain",
      symbol: "",
      location_name: "San Francisco",
      condition: "light rain",
      temp_c: 12,
      temp_f: 54,
      feels_like: 11,
      wind: "NW",
      wind_speed: 14,
      humidity: 84,
      pressure: 1013,
    },
    forecasts: [],
  };

  it("places the compact stats dl beside the hero in the top row instead of a full-width band below", () => {
    const { container } = render(
      <LocaleProvider locale="zh-CN">
        <WeatherAnswer answer={weatherAnswer} sources={[]} />
      </LocaleProvider>,
    );
    const dl = container.querySelector("dl");
    expect(dl).not.toBeNull();
    const hero = container.querySelector("dl")?.parentElement;
    expect(hero?.textContent).toContain("San Francisco");
    expect(dl?.textContent).toContain("体感温度");
    expect(dl?.textContent).toContain("11 °C");
    expect(dl?.textContent).toContain("84%");
    expect(dl?.textContent).toContain("NW 14 km/h");
    expect(dl?.textContent).toContain("1013 hPa");
  });

  it("gives compact mode a two-band summary with compact meta and no trend chart", () => {
    const { container } = render(
      <LocaleProvider locale="zh-CN">
        <WeatherAnswer answer={weatherAnswer} compact sources={[]} />
      </LocaleProvider>,
    );
    expect(container.querySelector("dl")?.textContent).toContain("11 °C");
    expect(container.querySelector('[role="img"]')).toBeNull();
  });
});

describe("Answer size tiers (fixed widget rectangles + natural general text)", () => {
  it("maps every kind to its tier and forces sm under compact", async () => {
    const { answerSizeTier, ANSWER_SIZE_SPECS } = await import("../src/results/answers/answerStyles.ts");
    for (const k of ["sm", "md", "lg", "auto"] as const) {
      expect(ANSWER_SIZE_SPECS[k].width).toBe("w-full");
    }
    expect(ANSWER_SIZE_SPECS.sm.height).toBe("h-44");
    expect(ANSWER_SIZE_SPECS.md.height).toBe("h-56");
    expect(ANSWER_SIZE_SPECS.lg.height).toBe("h-108");
    expect(ANSWER_SIZE_SPECS.auto.height).toBe("");
    expect(ANSWER_SIZE_SPECS.auto.frame).toBe("p-3");
    for (const k of ["time", "value", "hash", "stats", "tor_check", "self"]) {
      expect(answerSizeTier(k)).toBe("sm");
    }
    for (const k of ["translations", "unit_conversion"]) {
      expect(answerSizeTier(k)).toBe("md");
    }
    for (const k of ["general", "wikipedia", "unknown_plugin"]) {
      expect(answerSizeTier(k)).toBe("auto");
    }
    for (const k of ["weather", "stock", "calculator"]) {
      expect(answerSizeTier(k)).toBe("lg");
    }
    for (const k of ["time", "general", "translations", "unit_conversion", "weather", "stock"]) {
      expect(answerSizeTier(k, true)).toBe("sm");
    }
  });

  it("Answers renders general text on natural-height p-3 shell with no fixed h-56 frame", () => {
    const general: AnswerData = {
      template: "answer/legacy.html",
      engine: "wikipedia",
      answer:
        "SearXNG is a metasearch engine forked from the discontinued searX. It is free and open-source and does not collect information about users.",
      url: "https://en.wikipedia.org/wiki/SearXNG",
    };
    const { container } = render(
      <LocaleProvider locale="en">
        <Answers answers={[general]} />
      </LocaleProvider>,
    );
    const card = container.querySelector("[data-ai-source]") as HTMLElement;
    expect(card.className).not.toContain("h-56");
    expect(card.className).not.toContain("min-h-");
    expect(card.classList.contains("p-3")).toBe(true);
    expect(card.firstElementChild?.classList.contains("flex-1")).toBe(false);
    expect(card.textContent).toContain("en.wikipedia.org");
  });

  it("wraps mixed kinds at one width with fixed tier heights, zero nested card shells and a fixed body slot", async () => {
    const { DirectAnswerCard } = await import("../src/results/answers/DirectAnswerCard.tsx");
    const { CalculatorAnswer } = await import("../src/results/answers/CalculatorAnswer.tsx");
    const tr: AnswerData = {
      template: "answer/translations.html",
      engine: "libretranslate",
      url: "https://example.com/en/de/hello",
      translations: [{ text: "hallo", transliteration: "", examples: [], definitions: [], synonyms: [] }],
    };
    const legacyTime: AnswerData = {
      template: "answer/legacy.html",
      engine: "plugin: time_zone",
      answer: "18:41",
      url: "",
      data: { kind: "time", zone: "Asia/Tokyo", time: "18:41", abbr: "JST" },
    };
    const { container } = render(
      <LocaleProvider locale="en">
        <Answers answers={[tr, legacyTime]} />
      </LocaleProvider>,
    );
    const items = [...container.querySelectorAll("[data-ai-source]")] as HTMLElement[];
    expect(items).toHaveLength(2);
    expect(items[0]?.classList.contains("h-56")).toBe(true);
    expect(items[1]?.classList.contains("h-44")).toBe(true);
    for (const item of items) {
      expect(item.classList.contains("w-full")).toBe(true);
      expect(item.classList.contains("overflow-hidden")).toBe(true);
      expect(item.classList.contains("max-w-sm")).toBe(false);
      expect(item.classList.contains("max-w-md")).toBe(false);
      expect(item.classList.contains("max-w-xl")).toBe(false);
      expect(item.querySelector(".rounded-card")).toBeNull();
      expect(item.firstElementChild?.classList.contains("flex-1")).toBe(true);
    }

    const da = render(
      <LocaleProvider locale="en">
        <DirectAnswerCard
          answer={{
            kind: "hash",
            text: "abc",
            data: { kind: "hash", algo: "md5", digest: "d41d8cd98f00b204e9800998ecf8427e" },
          }}
        />
      </LocaleProvider>,
    );
    const daCard = da.container.querySelector("[data-direct-answer]") as HTMLElement;
    expect(daCard.classList.contains("h-44")).toBe(true);
    expect(daCard.classList.contains("w-full")).toBe(true);
    expect(daCard.classList.contains("p-3")).toBe(true);
    da.unmount();

    const calc = render(<CalculatorAnswer calc={{ expr: "1+1", value: 2 }} />);
    const calcCard = calc.container.firstElementChild as HTMLElement;
    expect(calcCard.classList.contains("h-108")).toBe(true);
    expect(calcCard.classList.contains("w-full")).toBe(true);
    expect(calcCard.classList.contains("p-4")).toBe(true);
  });
});

describe("UnitConverterAnswer readable fixed-panel values", () => {
  it("formats compact values to 4 decimals and full cards to 6 while copy keeps full precision", () => {
    const data = {
      kind: "unit_conversion",
      from_value: "10",
      from_unit: "km",
      to_value: "6.21371",
      to_unit: "mi",
      units: [
        { symbol: "km", to_si: 1000 },
        { symbol: "mi", to_si: 1609.34 },
      ],
    };
    const { container } = render(
      <LocaleProvider locale="en">
        <AnswerSurface answer={{ kind: "unit_conversion", text: "10 km = 6.2137 mi", data }} compact />
      </LocaleProvider>,
    );
    const result = [...container.querySelectorAll("p")].find((el) => el.textContent === "6.2137");
    expect(result).toBeTruthy();
    expect(result?.title).toBe("6.2137273665");
  });
});
