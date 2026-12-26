import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { LocaleProvider } from "../src/i18n/index.ts";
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

  it("keeps compact mode free of the meta block", () => {
    const { container } = render(
      <LocaleProvider locale="zh-CN">
        <WeatherAnswer answer={weatherAnswer} compact sources={[]} />
      </LocaleProvider>,
    );
    expect(container.querySelector("dl")).toBeNull();
  });
});
