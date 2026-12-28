const KEY = "idiomQuest.v1";
const ROUND = 10;
const THEMES = { paper:["Пергамент",0], forest:["Лес",80], sakura:["Сакура",150], night:["Ночь",250] };
const RANKS = [[0,"Новичок"],[20,"Знаток"],[60,"Мастер слова"],[150,"Олимпиец"]];

let state = { coins:30, days:0, last:"", theme:"paper", owned:["paper"], mistakes:[], right:{} };
try { Object.assign(state, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} };

const ALL = Object.entries(DECKS).flatMap(([deck, d]) =>
  Object.entries(d.topics).flatMap(([topic, list]) =>
    list.map(([phrase, ru, en, example]) => ({ deck, topic, phrase, ru, en, example }))));

const $ = s => document.querySelector(s);
const app = $("#app");
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
function el(tag, props = {}, ...kids) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids);
  return node;
}
const button = (text, cls, onclick) => el("button", { type:"button", className:cls, textContent:text, onclick });
let filter = { deck:"all", topic:"all" };

function header() {
  $("#coins").textContent = state.coins;
  $("#days").textContent = state.days;
  document.documentElement.dataset.theme = state.theme;
}
const localDay = d => d.toLocaleDateString("sv");
function dailyBonus() {
  const today = localDay(new Date());
  if (state.last === today) return 0;
  const y = new Date(); y.setDate(y.getDate() - 1);
  state.days = state.last === localDay(y) ? state.days + 1 : 1;
  state.last = today;
  const bonus = Math.min(5 * state.days, 25);
  state.coins += bonus; save();
  return bonus;
}
function pool() {
  return ALL.filter(x => (filter.deck === "all" || x.deck === filter.deck) &&
                         (filter.topic === "all" || x.topic === filter.topic));
}

function home(bonus) {
  header();
  const learned = Object.values(state.right).filter(n => n >= 3).length;
  const rank = RANKS.filter(r => learned >= r[0]).pop()[1];

  const deckSel = el("select", { ariaLabel:"Раздел" });
  deckSel.append(new Option("Всё вместе","all"), ...Object.entries(DECKS).map(([k,d]) => new Option(d.title,k)));
  deckSel.value = filter.deck;
  deckSel.onchange = () => { filter = { deck:deckSel.value, topic:"all" }; home(); };

  const topicSel = el("select", { ariaLabel:"Тема" });
  const topics = [...new Set(ALL.filter(x => filter.deck === "all" || x.deck === filter.deck).map(x => x.topic))];
  topicSel.append(new Option("Все темы","all"), ...topics.map(t => new Option(t,t)));
  topicSel.value = filter.topic;
  topicSel.onchange = () => { filter.topic = topicSel.value; };

  const mode = (title, text, start) => {
    const b = el("button", { type:"button", className:"card mode", onclick:start },
      el("b", { textContent:title }), el("span", { className:"muted", textContent:text }));
    return b;
  };
  const wrong = ALL.filter(x => state.mistakes.includes(x.phrase));

  app.replaceChildren(
    el("h1", { textContent:"Говорите по-английски ярче" }),
    el("p", { className:"muted", textContent:`Ваше звание: ${rank}. Выучено выражений: ${learned} из ${ALL.length}.` + (bonus ? ` Бонус за вход: +${bonus} 🪙` : "") }),
    el("div", { className:"filters" }, deckSel, topicSel),
    el("div", { className:"grid" },
      mode("🎯 Угадай значение", "Выражение → перевод", () => quiz("meaning", pool())),
      mode("✍️ Заполни пропуск", "Как в олимпиадном задании", () => quiz("gap", pool())),
      mode("🧩 Найди пары", "Соедините 5 выражений с переводом", match),
      mode("🔁 Работа над ошибками", wrong.length ? `Накопилось: ${wrong.length}` : "Пока ошибок нет", () => wrong.length && quiz("meaning", wrong))
    )
  );
}

function quiz(type, items) {
  const questions = shuffle(items).slice(0, ROUND);
  let i = 0, score = 0, streak = 0, earned = 0;

  function show() {
    header();
    if (i >= questions.length) return finish(score, questions.length, earned, () => quiz(type, items));
    const q = questions[i];
    const gap = type === "gap";
    const label = x => gap ? x.phrase : x.ru;
    // неверные варианты: из того же раздела, для пропусков — из других тем
    const others = shuffle(ALL.filter(x => x.deck === q.deck && x !== q && (!gap || x.topic !== q.topic))).slice(0, 3);
    const options = shuffle([q, ...others]).map(x => {
      const b = button(label(x), "option", () => answer(x, b));
      b.item = x; return b;
    });
    const feedback = el("div");
    const hint = button("Подсказка 50/50 — 10 🪙", "ghost", () => {
      if (state.coins < 10) { hint.textContent = "Не хватает монет"; return; }
      state.coins -= 10; save(); header(); hint.disabled = true;
      shuffle(options.filter(b => b.item !== q)).slice(0, 2).forEach(b => b.classList.add("hidden"));
    });

    function answer(choice, btn) {
      const ok = choice === q;
      options.forEach(b => { b.disabled = true; if (b.item === q) b.classList.add("ok"); });
      hint.disabled = true;
      if (ok) {
        score++; streak++;
        const win = 5 + (streak >= 3 ? 3 : 0);
        earned += win; state.coins += win;
        state.right[q.phrase] = (state.right[q.phrase] || 0) + 1;
        state.mistakes = state.mistakes.filter(p => p !== q.phrase);
      } else {
        streak = 0; btn.classList.add("bad");
        state.right[q.phrase] = 0;
        if (!state.mistakes.includes(q.phrase)) state.mistakes.push(q.phrase);
      }
      save(); header();
      const next = button("Дальше →", "primary", () => { i++; show(); });
      feedback.append(
        el("p", {}, el("b", { textContent: ok ? "Верно! " : "Не совсем. " }), `${q.phrase} — ${q.ru} (${q.en}).`),
        el("p", { className:"muted", textContent:q.example.replace(/[{}]/g, "") }),
        next);
      next.focus();
    }

    const progress = el("div", { className:"bar" }, el("i"));
    progress.firstChild.style.width = `${i / questions.length * 100}%`;
    app.replaceChildren(
      el("div", { className:"row" }, button("← В меню", "ghost", () => home()),
        el("span", { className:"muted", textContent:`${i + 1} / ${questions.length} · серия: ${streak}` })),
      progress,
      el("div", { className:"card" },
        el("p", { className:"muted", textContent: gap ? "Что пропущено? (варианты даны в начальной форме)" : "Что это значит?" }),
        el("p", { className:"question", textContent: gap ? q.example.replace(/\{[^}]*\}/g, "_____") : q.phrase }),
        ...options, hint, feedback));
  }
  show();
}

function match() {
  const items = shuffle(pool()).slice(0, 5);
  let picked = null, left = items.length, errors = 0;
  const info = el("p", { className:"muted", textContent:"Нажмите на выражение, затем на перевод." });
  const tile = (item, side) => {
    const b = button(side ? item.ru : item.phrase, "option", () => {
      if (!picked || picked.side === side) {
        picked?.b.classList.remove("sel");
        picked = { item, side, b }; b.classList.add("sel"); return;
      }
      picked.b.classList.remove("sel");
      if (picked.item === item) {
        b.classList.add("done"); picked.b.classList.add("done");
        state.right[item.phrase] = (state.right[item.phrase] || 0) + 1;
        state.coins += 4; save(); header();
        info.textContent = `${item.phrase} — ${item.ru}`;
        if (--left === 0) finish(Math.max(items.length - errors, 0), items.length, items.length * 4, match);
      } else { errors++; info.textContent = "Это не пара, попробуйте ещё."; }
      picked = null;
    });
    return b;
  };
  const a = shuffle(items).map(x => tile(x, 0)), c = shuffle(items).map(x => tile(x, 1));
  app.replaceChildren(
    button("← В меню", "ghost", () => home()), info,
    el("div", { className:"pairs" }, ...a.flatMap((t, n) => [t, c[n]])));
}

function finish(score, total, earned, again) {
  header();
  app.replaceChildren(el("div", { className:"card" },
    el("h2", { textContent: score === total ? "Безупречно! 🏆" : "Раунд окончен" }),
    el("p", { textContent:`Результат: ${score} из ${total}. Заработано: ${earned} 🪙` }),
    el("div", { className:"row" }, button("Ещё раунд", "primary", again), button("В меню", "ghost", () => home()))));
}

function shop() {
  header();
  app.replaceChildren(
    button("← В меню", "ghost", () => home()),
    el("h2", { textContent:"Лавка оформления" }),
    el("div", { className:"grid" }, ...Object.entries(THEMES).map(([id, [name, price]]) => {
      const owned = state.owned.includes(id);
      const label = state.theme === id ? "Выбрано" : owned ? "Выбрать" : `Купить за ${price} 🪙`;
      const b = button(label, "primary", () => {
        if (!owned) {
          if (state.coins < price) { b.textContent = `Не хватает ${price - state.coins} 🪙`; return; }
          state.coins -= price; state.owned.push(id);
        }
        state.theme = id; save(); shop();
      });
      return el("div", { className:"card" }, el("h3", { textContent:name }), b);
    })));
}

$("#home").onclick = () => home();
$("#shopBtn").onclick = shop;
$("#schoolName").textContent = `${SCHOOL.name} — школа английского языка`;
$("#cta").textContent = SCHOOL.cta;
$("#cta").href = SCHOOL.link;
home(dailyBonus());
