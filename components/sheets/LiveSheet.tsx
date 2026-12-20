"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

/** Sample stock. "Left" at or below this number asks for a new order. */
const LOW = 10;

const items = [
  { name: "Chair", price: 120, stock: 40, bar: "bg-brand" },
  { name: "Desk", price: 300, stock: 16, bar: "bg-amber" },
  { name: "Lamp", price: 45, stock: 60, bar: "bg-green" },
];

/** The orders that "Add an order" brings in, one after the other. */
const orders: [number, number][] = [[1, 3], [0, 8], [2, 12], [1, 2], [0, 6], [2, 10]];

const opening = [12, 4, 20];
const usd = (n: number) => "USD " + n.toLocaleString("en-US");
const headers = ["Item", "Sold today", "Price", "Stock", "Sales", "Left", "Status"];

/** A working sheet: change a number and every result follows. */
export default function LiveSheet() {
  const [sold, setSold] = useState(opening);
  const [next, setNext] = useState(0);
  const [formulas, setFormulas] = useState(false);

  const change = (i: number, value: number) =>
    setSold((old) => old.map((n, j) => (j === i ? Math.min(Math.max(value || 0, 0), items[i].stock) : n)));

  const addOrder = () => {
    // Skip anything that is sold out, so every click does something.
    let n = next;
    while (left[orders[n % orders.length][0]] === 0) n++;
    const [item, amount] = orders[n % orders.length];
    change(item, sold[item] + amount);
    setNext(n + 1);
  };

  const sales = items.map((item, i) => item.price * sold[i]);
  const left = items.map((item, i) => item.stock - sold[i]);
  const total = sales.reduce((a, b) => a + b, 0);
  const most = Math.max(...sales, 1);
  const low = items.filter((_, i) => left[i] <= LOW);
  const soldOut = left.every((n) => n === 0);

  const cell = "border border-[#d5dbd8] px-3 py-2.5 whitespace-nowrap";
  const edge = "border border-[#d5dbd8] bg-[#eef2f0] px-2 py-1.5 text-center text-sm font-normal text-[#4b5a54]";

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-0">
      <div className="border-rule min-w-0 rounded-sm border bg-white p-4 text-[#14231d] sm:p-6">
        <div
          tabIndex={0}
          role="region"
          aria-label="Sample sheet"
          className="focus-ring relative overflow-x-auto"
        >
          <table className="w-full min-w-[42rem] border-collapse text-left text-base tabular-nums">
            <thead>
              <tr aria-hidden="true">
                <td className={edge} />
                {["A", "B", "C", "D", "E", "F", "G"].map((l) => (
                  <td key={l} className={edge}>{l}</td>
                ))}
              </tr>
              <tr>
                <td aria-hidden="true" className={edge}>1</td>
                {headers.map((h) => (
                  <th key={h} scope="col" className={`${cell} font-semibold`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map((item, i) => {
                const row = i + 2;
                const isLow = left[i] <= LOW;
                return (
                  <tr key={item.name}>
                    <td aria-hidden="true" className={edge}>{row}</td>
                    <th scope="row" className={`${cell} font-medium`}>{item.name}</th>
                    <td className="border-2 border-[#007a59] p-0">
                      <input
                        type="number"
                        inputMode="numeric"
                        min={0}
                        max={item.stock}
                        value={sold[i]}
                        onFocus={(e) => e.target.select()}
                        onChange={(e) => change(i, e.target.valueAsNumber)}
                        aria-label={`${item.name} sold today`}
                        className="h-11 w-full min-w-24 bg-[#eaf7f1] px-3 font-semibold text-[#14231d] [color-scheme:light] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007a59]"
                      />
                    </td>
                    <td className={cell}>{item.price}</td>
                    <td className={cell}>{item.stock}</td>
                    <td className={cell}>{formulas ? `=B${row}*C${row}` : sales[i].toLocaleString("en-US")}</td>
                    <td className={cell}>{formulas ? `=D${row}-B${row}` : left[i]}</td>
                    <td className={`${cell} ${isLow && !formulas ? "bg-[#ffe2c2] font-semibold" : ""}`}>
                      {formulas ? `=IF(F${row}<=${LOW},"Order more","OK")` : isLow ? "Order more" : "OK"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button size="xl" disabled={soldOut} onClick={addOrder}>Add an order</Button>
          <Button
            size="xl"
            variant="quiet"
            aria-pressed={formulas}
            className="border-[#4b5a54] text-[#14231d] hover:border-[#14231d]"
            onClick={() => setFormulas(!formulas)}
          >
            {formulas ? "Show results" : "Show formulas"}
          </Button>
          <Button
            size="xl"
            variant="quiet"
            className="border-transparent text-[#14231d] hover:border-[#14231d]"
            onClick={() => {
              setSold(opening);
              setNext(0);
            }}
          >
            Start again
          </Button>
        </div>
      </div>

      <div className="lg:pl-12">
        <h3 className="text-soft text-lg">Sales today</h3>
        <p className="head text-scene mt-1 tabular-nums" aria-live="polite">{usd(total)}</p>
        <dl className="mt-6 space-y-4">
          {items.map((item, i) => (
            <div key={item.name} className="grid grid-cols-[4rem_minmax(0,1fr)_5rem] items-center gap-3">
              <dt className="font-medium">{item.name}</dt>
              <dd aria-hidden="true" className="bg-paper-2 h-7 overflow-hidden rounded-sm">
                <span
                  className={`${item.bar} block h-full origin-left transition-transform duration-500 ease-out motion-reduce:transition-none`}
                  style={{ transform: `scaleX(${sales[i] / most})` }}
                />
              </dd>
              <dd className="text-right tabular-nums">{sales[i].toLocaleString("en-US")}</dd>
            </div>
          ))}
        </dl>
        <div className="border-rule mt-8 border-t pt-6">
          <h3 className="text-lg font-semibold">What happens by itself</h3>
          <ul aria-live="polite" className="text-ink-2 mt-3 space-y-2 text-lg leading-snug">
            <li>The owner&rsquo;s dashboard shows {usd(total)}.</li>
            {low.length === 0 ? (
              <li>Stock is fine, so nobody is disturbed.</li>
            ) : (
              low.map((item) => (
                <li key={item.name} className="text-brand animate-arrive font-medium">
                  The supplier gets an email: {item.name.toLowerCase()}s, only{" "}
                  {left[items.indexOf(item)]} left.
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
