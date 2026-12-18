// ClearFOSS demo :: check.js -- the self-check form: answers become traffic lights and a level.
import { byId, escapeHtml } from "./util.js";
import { t, onLanguageChange } from "./i18n.js";
import { questions, sample } from "../data/check.js";
import { criteriaIds, lightOf, labelOf, levelOf, nextStep } from "./check-level.js";

// Build one question as a fieldset, so screen readers hear the question
// together with each answer (WCAG 1.3.1). Texts are filled in by i18n.js.
function questionHtml(question) {
  const answers = question.answers ?? ["yes", "mostly", "no"];
  const tag = question.labelKey
    ? `<b data-i18n="${question.labelKey}"></b>` : `<b>${question.label}</b>`;
  const options = answers.map((answer) => {
    const id = `q-${question.id}-${answer}`;
    const checked = sample[question.id] === answer ? " checked" : "";
    return `<label>
      <input type="radio" name="q-${question.id}" id="${id}" value="${answer}"${checked}>
      <span data-i18n="a.${answer}"></span></label>`;
  }).join("");
  return `<fieldset class="q"><legend>${tag} <span data-i18n="q.${question.id}"></span></legend>
    <div>${options}</div></fieldset>`;
}

// Collect the current answers as { id: "yes" | "mostly" | "no" }.
function readAnswers() {
  const answers = {};
  for (const input of byId("check-form").querySelectorAll("input:checked")) {
    answers[input.name.slice(2)] = input.value;
  }
  return answers;
}

// Show lights, level, badge and next step.
// Each light also has a word, not only a colour (WCAG 1.4.1).
function render() {
  const answers = readAnswers();
  byId("check-lights").innerHTML = criteriaIds.map((id) => {
    const light = lightOf[answers[id]] ?? "";
    const word = t(light ? `light.${light}` : "light.none");
    return `<li><span class="dot ${light}"></span>${labelOf(id)}: ${escapeHtml(word)}</li>`;
  }).join("");
  const level = levelOf(answers);
  byId("check-level").textContent = level ? t("level.you", { level }) : t("level.none");
  const badge = byId("check-badge");
  badge.hidden = !level;
  if (level) {
    badge.src = `img/badge-${level}.svg`;
    badge.alt = `ClearFOSS: ${level}`;
  }
  const [key, values] = nextStep(level, answers);
  byId("check-next").textContent = t(key, values);
}

// Set answers from the automatic check. Answers it cannot judge stay as they are.
export function applyAnswers(answers) {
  for (const [id, answer] of Object.entries(answers)) {
    const input = byId(`q-${id}-${answer}`);
    if (input) input.checked = true;
  }
  render();
}

// Runs at once, not after loading files, so the questions exist before answers are restored.
export function initCheck() {
  byId("check-form").innerHTML = `<h3 class="sr-only" data-i18n="quiz.title"></h3>`
    + questions.map(questionHtml).join("");
  byId("check-form").addEventListener("change", render);
  onLanguageChange(render);
}
