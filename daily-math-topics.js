"use strict";

const comparisonSigns = ["＞", "＜", "＝"];
const choiceLetters = ["A", "B"];
const mathSymbols = ["■", "●", "▲"];

function mixedTopics(day, pick) {
  const groups = [
    [
      () => {
        const limit = day < 4 ? 30 : 200;
        const left = pick(2, limit);
        const right = day % 3 === 1 ? left : pick(1, limit);
        const order = Math.sign(left - right);
        return { prompt: "哪個符號應該填在方格裡？", diagram: ["symbols", [left, "□", right]], choices: comparisonSigns, answer: comparisonSigns[order === 1 ? 0 : order === -1 ? 1 : 2] };
      },
      () => {
        const start = day < 4 ? 0 : pick(0, 3);
        const length = pick(3, 10 - start);
        return { prompt: "色帶長幾公分？", diagram: ["ruler", start, start + length], answer: length };
      },
      () => {
        const hour = pick(1, 12);
        const minute = day === 0 ? 0 : pick(0, 11) * 5;
        return { prompt: minute === 0 ? "現在是幾點？" : "現在是幾點幾分？請填分鐘數。", diagram: ["clock", hour, minute], answer: minute === 0 ? hour : minute };
      },
      () => {
        const columns = Array.from({ length: 4 }, () => pick(1, 3));
        return { prompt: "這裡有幾個方塊？", diagram: ["blocks", columns], answer: columns.reduce((total, height) => total + height, 0) };
      },
    ],
    [
      () => {
        const value = pick(102, 199);
        const tens = day % 8 === 1;
        return { prompt: `${value} 的${tens ? "十" : "個"}位數字是幾？`, answer: tens ? Math.floor(value / 10) % 10 : value % 10 };
      },
      () => {
        const coins = [10, [1, 5, 10][pick(0, 2)], 5, 1, 1];
        return { prompt: "這些錢幣一共有幾元？", diagram: ["coins", coins], answer: coins.reduce((total, coin) => total + coin, 0) };
      },
      () => {
        const first = pick(2, 18);
        const offset = pick(1, 5);
        return { prompt: `這一星期裡，星期 ${offset} 是幾日？`, diagram: ["calendar", first], answer: first + offset };
      },
      () => {
        const counts = Array.from({ length: 3 }, () => pick(2, 7));
        const row = pick(0, 2);
        return { prompt: `${"ABC"[row]} 這一類有幾個？`, diagram: ["chart", counts], answer: counts[row] };
      },
    ],
    [
      () => {
        const offset = pick(0, 2);
        const pattern = Array.from({ length: 5 }, (_, i) => mathSymbols[(i + offset) % 3]);
        return { prompt: "照規律排下去，下一個是什麼圖形？", diagram: ["symbols", [...pattern, "□"]], choices: mathSymbols, answer: mathSymbols[(5 + offset) % 3] };
      },
      () => {
        const rows = [pick(2, 4), pick(2, 4), pick(1, 2)];
        return { prompt: "這塊圖形的面積有幾個小方格？", diagram: ["area", rows], answer: rows.reduce((total, row) => total + row, 0) };
      },
      () => {
        const left = pick(3, 8);
        const right = left + (left < 6 ? pick(1, 3) : -pick(1, 3));
        return { prompt: "裝滿兩瓶要用同樣的小杯，哪一瓶的容量比較大？", diagram: ["measures", left, right, "cup"], choices: choiceLetters, answer: left > right ? "A" : "B" };
      },
      () => {
        const light = pick(2, 4);
        const heavy = light + pick(1, 3);
        const [left, right] = day % 8 === 2 ? [heavy, light] : [light, heavy];
        return { prompt: "用一樣重的積木量，哪一個比較重？", diagram: ["measures", left, right, "weight"], choices: choiceLetters, answer: left > right ? "A" : "B" };
      },
    ],
    [
      () => {
        const step = [2, 5, 10][pick(0, 2)];
        const start = pick(3, 10) * step;
        return { prompt: "照順序數，方格裡要填幾？", diagram: ["symbols", [start, start + step, "□", start + step * 3]], answer: start + step * 2 };
      },
      () => {
        const positions = Array.from({ length: 7 }, () => "●");
        const index = pick(1, 5);
        positions[index] = "▲";
        return { prompt: "從左邊數來，三角形排在第幾個？", diagram: ["symbols", positions], answer: index + 1 };
      },
      () => {
        const short = pick(3, 6);
        const long = short + pick(1, 3);
        const [left, right] = day % 8 === 3 ? [short, long] : [long, short];
        return { prompt: "兩條色帶從同一邊開始，哪一條比較長？", diagram: ["strips", left, right], choices: choiceLetters, answer: left > right ? "A" : "B" };
      },
      () => {
        const target = pick(0, 2);
        const shapes = [0, 1, 2, ...Array.from({ length: 4 }, () => pick(0, 2))];
        return { prompt: `圖中有幾個${["正方形", "圓形", "三角形"][target]}？`, diagram: ["symbols", shapes.map(shape => mathSymbols[shape])], answer: shapes.filter(shape => shape === target).length };
      },
    ],
  ];
  return groups[day % groups.length].map(makeQuestion => makeQuestion());
}

function makeDiagram([kind, ...data]) {
  const view = document.createElement("div");
  view.className = `diagram diagram-${kind}`;
  const add = (parent, cssClass, content = "") => {
    const part = document.createElement("span");
    part.className = cssClass;
    part.textContent = content;
    parent.append(part);
    return part;
  };
  if (kind === "clock") {
    const [hour, minute] = data;
    const dial = add(view, "clock-face");
    dial.setAttribute("role", "img");
    dial.setAttribute("aria-label", `鐘面。長針從 12 順時針走了 ${minute} 小格，短針${minute ? "在兩個數字之間" : `指向 ${hour}`}。`);
    for (let number = 1; number <= 12; number++) {
      const angle = number * Math.PI / 6;
      const label = add(dial, "clock-number", number);
      label.style.left = `${50 + 39 * Math.sin(angle)}%`;
      label.style.top = `${50 - 39 * Math.cos(angle)}%`;
    }
    add(dial, "clock-hand clock-hour").style.transform = `rotate(${hour * 30 + minute / 2}deg)`;
    add(dial, "clock-hand clock-minute").style.transform = `rotate(${minute * 6}deg)`;
    add(dial, "clock-pin");
  } else if (kind === "ruler") {
    const [start, end] = data;
    view.setAttribute("role", "img");
    view.setAttribute("aria-label", `色帶左端對齊 ${start}，右端對齊 ${end}。`);
    const scale = add(view, "ruler-scale");
    const strip = add(scale, "ruler-strip");
    strip.style.left = `${start * 10}%`;
    strip.style.width = `${(end - start) * 10}%`;
    for (let mark = 0; mark <= 10; mark++) {
      add(scale, "ruler-tick", mark).style.left = `${mark * 10}%`;
    }
  } else if (kind === "blocks" || kind === "area") {
    data[0].forEach(count => {
      const group = add(view, "tile-group");
      for (let i = 0; i < count; i++) add(group, "tile");
      group.setAttribute("aria-label", `${count} 個方格`);
      group.setAttribute("role", "img");
    });
  } else if (kind === "chart") {
    data[0].forEach((count, index) => {
      const row = add(view, "chart-row");
      add(row, "diagram-key", "ABC"[index]);
      add(row, "diagram-marks", "●".repeat(count));
    });
  } else if (kind === "measures" || kind === "strips") {
    const [left, right, mark] = data;
    [left, right].forEach((count, index) => {
      const row = add(view, "chart-row");
      add(row, "diagram-key", choiceLetters[index]);
      if (kind === "strips") {
        const strip = add(row, "compare-strip");
        strip.style.width = `${count * 9}%`;
        strip.setAttribute("role", "img");
        strip.setAttribute("aria-label", `長度為 ${count} 格`);
      } else {
        const marks = add(row, "measure-marks");
        marks.setAttribute("role", "img");
        marks.setAttribute("aria-label", `${count} ${mark === "cup" ? "杯" : "塊積木"}`);
        for (let index = 0; index < count; index++) add(marks, `measure-unit measure-${mark}`);
      }
    });
  } else if (kind === "calendar") {
    const first = data[0];
    for (const day of ["日", "一", "二", "三", "四", "五", "六"]) annotate(add(view, "calendar-heading"), day);
    for (let offset = 0; offset < 7; offset++) add(view, "calendar-date", first + offset);
  } else {
    for (const item of data[0]) add(view, kind === "coins" ? "coin" : "diagram-symbol", item);
  }
  return view;
}
