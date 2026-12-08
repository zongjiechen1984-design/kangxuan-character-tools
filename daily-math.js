"use strict";

const readings = {
  八: "ㄅㄚ", 本: "ㄅㄣˇ", 筆: "ㄅㄧˇ", 餅: "ㄅㄧㄥˇ",
  彩: "ㄘㄞˇ", 顆: "ㄎㄜ", 看: "ㄎㄢˋ", 共: "ㄍㄨㄥˋ", 乾: "ㄍㄢ", 橘: "ㄐㄩˊ",
  加: "ㄐㄧㄚ", 減: "ㄐㄧㄢˇ", 檢: "ㄐㄧㄢˇ", 幾: "ㄐㄧˇ", 基: "ㄐㄧ", 借: "ㄐㄧㄝˋ", 今: "ㄐㄧㄣ", 進: "ㄐㄧㄣˋ",
  小: "ㄒㄧㄠˇ", 習: "ㄒㄧˊ", 學: "ㄒㄩㄝˊ", 現: "ㄒㄧㄢˋ", 請: "ㄑㄧㄥˇ",
  首: "ㄕㄡˇ", 上: "ㄕㄤˋ", 十: "ㄕˊ", 數: "ㄕㄨˋ", 書: "ㄕㄨ", 剩: "ㄕㄥˋ", 生: "ㄕㄥ", 出: "ㄔㄨ", 吃: "ㄔ", 查: "ㄔㄚˊ", 乘: "ㄔㄥˊ", 礎: "ㄔㄨˇ",
  在: "ㄗㄞˋ", 再: "ㄗㄞˋ", 字: "ㄗˋ", 子: "˙ㄗ", 答: "ㄉㄚˊ", 到: "ㄉㄠˋ", 的: "˙ㄉㄜ", 第: "ㄉㄧˋ", 掉: "ㄉㄧㄠˋ", 袋: "ㄉㄞˋ",
  糖: "ㄊㄤˊ", 天: "ㄊㄧㄢ", 題: "ㄊㄧˊ", 貼: "ㄊㄧㄝ", 填: "ㄊㄧㄢˊ", 退: "ㄊㄨㄟˋ", 拿: "ㄋㄚˊ", 內: "ㄋㄟˋ", 了: "˙ㄌㄜ", 兩: "ㄌㄧㄤˇ",
  法: "ㄈㄚˇ", 付: "ㄈㄨˋ", 複: "ㄈㄨˋ", 回: "ㄏㄨㄟˊ", 還: "ㄏㄞˊ", 盒: "ㄏㄜˊ", 後: "ㄏㄡˋ", 活: "ㄏㄨㄛˊ", 混: "ㄏㄨㄣˋ", 合: "ㄏㄜˊ",
  每: "ㄇㄟˇ", 買: "ㄇㄞˇ", 沒: "ㄇㄟˊ", 片: "ㄆㄧㄢˋ", 枝: "ㄓ", 張: "ㄓㄤ", 找: "ㄓㄠˇ", 珠: "ㄓㄨ", 紙: "ㄓˇ",
  案: "ㄢˋ", 二: "ㄦˋ", 有: "ㄧㄡˇ", 又: "ㄧㄡˋ", 一: "ㄧ", 以: "ㄧˇ", 頁: "ㄧㄝˋ", 要: "ㄧㄠˋ", 應: "ㄧㄥˋ", 用: "ㄩㄥˋ", 與: "ㄩˇ", 元: "ㄩㄢˊ",
  日: "ㄖˋ", 入: "ㄖㄨˋ", 位: "ㄨㄟˋ", 對: "ㄉㄨㄟˋ", 都: "ㄉㄡ", 送: "ㄙㄨㄥˋ", 算: "ㄙㄨㄢˋ", 色: "ㄙㄜˋ", 彈: "ㄉㄢˋ",
  綜: "ㄗㄨㄥ", 練: "ㄌㄧㄢˋ", 作: "ㄗㄨㄛˋ", 哪: "ㄋㄚˇ", 個: "ㄍㄜˋ", 符: "ㄈㄨˊ", 號: "ㄏㄠˋ", 該: "ㄍㄞ", 方: "ㄈㄤ", 格: "ㄍㄜˊ",
  裡: "ㄌㄧˇ", 帶: "ㄉㄞˋ", 長: "ㄔㄤˊ", 公: "ㄍㄨㄥ", 分: "ㄈㄣ", 是: "ㄕˋ", 點: "ㄉㄧㄢˇ", 鐘: "ㄓㄨㄥ", 這: "ㄓㄜˋ", 塊: "ㄎㄨㄞˋ",
  些: "ㄒㄧㄝ", 錢: "ㄑㄧㄢˊ", 幣: "ㄅㄧˋ", 星: "ㄒㄧㄥ", 期: "ㄑㄧˊ", 類: "ㄌㄟˋ", 照: "ㄓㄠˋ", 規: "ㄍㄨㄟ", 律: "ㄌㄩˋ", 排: "ㄆㄞˊ",
  下: "ㄒㄧㄚˋ", 去: "ㄑㄩˋ", 什: "ㄕㄣˊ", 麼: "˙ㄇㄜ", 圖: "ㄊㄨˊ", 形: "ㄒㄧㄥˊ", 面: "ㄇㄧㄢˋ", 積: "ㄐㄧ", 裝: "ㄓㄨㄤ", 滿: "ㄇㄢˇ",
  瓶: "ㄆㄧㄥˊ", 同: "ㄊㄨㄥˊ", 樣: "ㄧㄤˋ", 杯: "ㄅㄟ", 容: "ㄖㄨㄥˊ", 量: "ㄌㄧㄤˋ", 比: "ㄅㄧˇ", 較: "ㄐㄧㄠˋ", 大: "ㄉㄚˋ", 重: "ㄓㄨㄥˋ",
  木: "ㄇㄨˋ", 順: "ㄕㄨㄣˋ", 序: "ㄒㄩˋ", 從: "ㄘㄨㄥˊ", 左: "ㄗㄨㄛˇ", 邊: "ㄅㄧㄢ", 來: "ㄌㄞˊ", 三: "ㄙㄢ", 角: "ㄐㄧㄠˇ", 條: "ㄊㄧㄠˊ",
  開: "ㄎㄞ", 始: "ㄕˇ", 中: "ㄓㄨㄥ", 正: "ㄓㄥˋ", 圓: "ㄩㄢˊ", 四: "ㄙˋ", 五: "ㄨˇ", 六: "ㄌㄧㄡˋ",
};

function annotate(element, text) {
  const fragment = document.createDocumentFragment();
  const characters = Array.from(text);
  characters.forEach((character, index) => {
    let reading = readings[character];
    const pair = character + characters[index + 1];
    if (["一共", "一個", "一類", "一樣"].includes(pair)) reading = "ㄧˊ";
    if (["一枝", "一星", "一邊"].includes(pair)) reading = "ㄧˋ";
    if (pair === "還回") reading = "ㄏㄨㄢˊ";
    if (pair === "量，") reading = "ㄌㄧㄤˊ";
    if (pair === "數，" || pair === "數來") reading = "ㄕㄨˇ";
    if (!reading) {
      const previous = fragment.lastElementChild;
      if (/[，。？！]/.test(character) && previous === fragment.lastChild && previous?.classList.contains("annotated")) {
        const cluster = document.createElement("span");
        cluster.className = "punctuated";
        fragment.append(cluster);
        cluster.append(previous, character);
      } else {
        fragment.append(character);
      }
      return;
    }
    const unit = document.createElement("span");
    unit.className = "annotated";
    const han = document.createElement("span");
    han.className = "han";
    han.textContent = character;
    const zhuyin = document.createElement("span");
    zhuyin.className = "zhuyin";
    zhuyin.setAttribute("aria-hidden", "true");
    for (const symbol of reading.match(/[ㄅ-ㄩ]/g)) {
      const glyph = document.createElement("span");
      glyph.className = "zhuyin-glyph";
      glyph.textContent = symbol;
      zhuyin.append(glyph);
    }
    const tone = reading.match(/[ˊˇˋ˙]/)?.[0];
    if (tone) {
      const mark = document.createElement("span");
      mark.className = tone === "˙" ? "zhuyin-neutral" : "zhuyin-tone";
      mark.textContent = tone;
      (tone === "˙" ? zhuyin : zhuyin.lastElementChild).append(mark);
    }
    unit.append(han, zhuyin);
    fragment.append(unit);
  });
  element.replaceChildren(fragment);
}

const calculation = (expression, answer) => ({ prompt: expression, answer });
const add = (a, b) => calculation(`${a}＋${b}＝`, a + b);
const subtract = (a, b) => calculation(`${a}－${b}＝`, a - b);
const multiply = (a, b) => calculation(`${a}×${b}＝`, a * b);
const story = (prompt, answer) => ({ prompt, answer, story: true });
const sweets = (a, b) => story(`有 ${a} 顆糖，再拿到 ${b} 顆，一共有幾顆？`, a + b);
const stickers = (a, b) => story(`有 ${a} 張貼紙，送出 ${b} 張，還剩幾張？`, a - b);
const pencils = (a, b) => story(`有 ${a} 枝彩色筆，又買了 ${b} 枝，現在有幾枝？`, a + b);
const marbles = (a, b) => story(`有 ${a} 顆彈珠，送出 ${b} 顆，還剩幾顆？`, a - b);
const books = (a, b, c) => story(`有 ${a} 本書，借出 ${b} 本，又還回 ${c} 本。現在有幾本？`, a - b + c);
const oranges = (a, b) => story(`每袋有 ${a} 顆橘子，${b} 袋一共有幾顆？`, a * b);
const cookies = (a, b) => story(`有 ${a} 盒餅乾，每盒 ${b} 片。一共有幾片？`, a * b);

function questionsFor(day) {
  // A date always uses the same numbers, including after a reload.
  let seed = Math.imul(day, 0x9e3779b9);
  function number(min, max) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return min + Math.floor((seed / 4294967296) * (max - min + 1));
  }
  function smallSum(max) {
    const a = number(2, max - 2);
    return add(a, number(2, max - a));
  }
  function smallDifference(min, max) {
    const a = number(min, max);
    return subtract(a, number(min > 10 ? a - 9 : 1, min > 10 ? 9 : a - 1));
  }
  function noCarry() {
    const ones = number(1, 7);
    return add(number(1, 4) * 10 + ones, number(1, 4) * 10 + number(1, 9 - ones));
  }
  function noBorrow() {
    const tens = number(3, 9);
    const ones = number(2, 9);
    return subtract(tens * 10 + ones, number(1, tens - 1) * 10 + number(1, ones));
  }
  function carry() {
    const ones = number(4, 9);
    return add(number(1, 4) * 10 + ones, number(1, 4) * 10 + number(10 - ones, 9));
  }
  function borrow() {
    const tens = number(3, 9);
    const ones = number(0, 6);
    return subtract(tens * 10 + ones, number(1, tens - 1) * 10 + number(ones + 1, 9));
  }
  function missing(min, max) {
    const total = number(min, max);
    const known = number(2, total - 2);
    return calculation(`${known}＋□＝${total}`, total - known);
  }
  function twoSteps() {
    const a = number(20, 49);
    const b = number(10, 29);
    const c = number(3, 18);
    return calculation(`${a}＋${b}－${c}＝`, a + b - c);
  }
  function arithmetic() {
    switch (day % 7) {
      case 0:
        return [smallSum(10), smallDifference(5, 10), missing(6, 10), sweets(number(2, 5), number(2, 5))];
      case 1:
        return [add(number(6, 9), number(5, 9)), smallDifference(11, 18), missing(11, 19), stickers(number(13, 20), number(4, 9))];
      case 2:
        return [noCarry(), noBorrow(), missing(25, 60), pencils(number(20, 35), number(11, 23))];
      case 3:
        return [carry(), borrow(), carry(), marbles(number(40, 74), number(15, 29))];
      case 4:
        return [carry(), borrow(), twoSteps(), books(number(30, 65), number(11, 25), number(4, 12))];
      case 5:
        return [multiply(number(2, 5), number(2, 9)), multiply(number(6, 9), number(2, 9)), twoSteps(), oranges(5, number(2, 9))];
      default:
        return [smallSum(20), borrow(), multiply(number(2, 9), number(2, 9)), cookies(number(3, 8), 5)];
    }
  }
  const calculations = arithmetic();
  const otherTopics = mixedTopics(day, number);
  return calculations.flatMap((question, index) => [question, otherTopics[index]]);
}

const storagePrefix = "daily-math:v2:";
const dayLength = 86_400_000;
const taipeiDate = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Taipei", year: "numeric", month: "numeric", day: "numeric" });
const read = (key) => {
  try { return localStorage.getItem(storagePrefix + key); } catch { return null; }
};
const save = (key, value) => {
  try { localStorage.setItem(storagePrefix + key, value); } catch { /* The current practice can still be completed. */ }
};
function currentDay() {
  const parts = Object.fromEntries(taipeiDate.formatToParts(new Date()).map(({ type, value }) => [type, Number(value)]));
  return Date.UTC(parts.year, parts.month - 1, parts.day) / dayLength;
}

const rememberedStart = Number(read("start"));
const start = Number.isInteger(rememberedStart) && rememberedStart > 0 && rememberedStart <= currentDay() ? rememberedStart : currentDay();
save("start", start);

const $ = (id) => document.getElementById(id);
const entries = new Map();
let day = currentDay() - start;
let activeQuestions;

function answersFor(date) {
  if (!entries.has(date)) {
    try {
      const saved = JSON.parse(read(`answers:${date}`));
      entries.set(date, Array.isArray(saved) ? saved : []);
    } catch {
      entries.set(date, []);
    }
  }
  return entries.get(date);
}

function createQuestion(question, index, answer) {
  const card = document.createElement("li");
  card.className = "question";
  const number = document.createElement("span");
  number.className = "question-number";
  number.textContent = index + 1;
  number.setAttribute("aria-hidden", "true");
  const label = document.createElement("label");
  label.className = `prompt ${question.story || /\p{Script=Han}/u.test(question.prompt) ? "story" : "formula"}`;
  label.htmlFor = `answer-${index}`;
  annotate(label, question.prompt);
  const input = document.createElement(question.choices ? "select" : "input");
  input.id = label.htmlFor;
  input.className = "answer";
  if (question.choices) {
    input.append(new Option("—", ""), ...question.choices.map(choice => new Option(choice, choice)));
  } else {
    input.inputMode = "numeric";
    input.autocomplete = "off";
    input.maxLength = 3;
  }
  input.value = answer ?? "";
  const feedback = document.createElement("span");
  feedback.id = `feedback-${index}`;
  feedback.className = "feedback";
  input.setAttribute("aria-describedby", feedback.id);
  input.addEventListener("input", () => {
    const saved = answersFor(day);
    saved[index] = input.value;
    save(`answers:${day}`, JSON.stringify(saved));
    delete card.dataset.state;
    feedback.replaceChildren();
    input.removeAttribute("aria-invalid");
    annotate($("result"), "請檢查答案");
  });
  card.append(number, label, input);
  if (question.diagram) {
    const diagram = makeDiagram(question.diagram);
    diagram.id = `diagram-${index}`;
    input.setAttribute("aria-describedby", `${diagram.id} ${feedback.id}`);
    card.append(diagram);
  }
  card.append(feedback);
  return card;
}

function showDay(selected) {
  day = selected;
  const date = new Date((start + day) * dayLength).toISOString().slice(0, 10);
  $("date").dateTime = date;
  $("date").textContent = date.replaceAll("-", "/");
  annotate($("day-number"), `第 ${day + 1} 天`);
  annotate($("topic"), "今日綜合練習");
  annotate($("result"), "請作答");
  activeQuestions = questionsFor(day);
  const answers = answersFor(day);
  $("questions").replaceChildren(...activeQuestions.map((question, index) => createQuestion(question, index, answers[index])));
  $("previous").disabled = day === 0;
  $("today").disabled = day === currentDay() - start;
}

$("practice").addEventListener("submit", (event) => {
  event.preventDefault();
  let correct = 0;
  let blank = 0;
  activeQuestions.forEach((question, index) => {
    const input = $(`answer-${index}`);
    const feedback = $(`feedback-${index}`);
    const value = input.value.normalize("NFKC").trim();
    const card = input.closest(".question");
    if (!value) {
      blank += 1;
      delete card.dataset.state;
      input.removeAttribute("aria-invalid");
      feedback.replaceChildren();
      return;
    }
    const right = question.choices ? input.value === question.answer : /^\d+$/.test(value) && Number(value) === question.answer;
    correct += Number(right);
    card.dataset.state = right ? "correct" : "retry";
    input.setAttribute("aria-invalid", String(!right));
    annotate(feedback, right ? "答對了" : "再算算看");
  });
  const summary = correct === activeQuestions.length ? "八題都答對了！" : `答對 ${correct} 題${blank ? `，還有 ${blank} 題沒填` : ""}。`;
  annotate($("result"), summary);
});

document.querySelectorAll("[data-zhuyin]").forEach((element) => annotate(element, element.textContent));
$("previous").addEventListener("click", () => showDay(day - 1));
$("today").addEventListener("click", () => showDay(currentDay() - start));
$("next").addEventListener("click", () => showDay(day + 1));
showDay(day);
