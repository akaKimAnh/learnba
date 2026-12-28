"use strict";

const lessonWork = (() => {
  const pending = new Map();
  const limit = 6000;

  function readDraft(key) {
    if (pending.has(key)) return pending.get(key);
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (saved && typeof saved === "object") return saved;
    } catch {}
    return {};
  }

  function connect(panel, task) {
    const key = storageKey + ":work:" + task.id;
    const draft = panel.querySelector("#work-answer");
    const notes = panel.querySelector("#work-notes");
    const saved = panel.querySelector("#work-saved");
    const record = readDraft(key);

    draft.value = typeof record.answer === "string" ? record.answer.slice(0, limit) : "";
    notes.value = typeof record.notes === "string" ? record.notes.slice(0, limit) : "";
    saved.textContent = draft.value || notes.value ? "Đã khôi phục bản lưu trên trình duyệt này." : "Tự lưu trên trình duyệt này.";

    for (const [field, input] of [["answer", draft], ["notes", notes]]) {
      input.addEventListener("input", () => {
        const next = { ...readDraft(key), [field]: input.value };
        try {
          localStorage.setItem(key, JSON.stringify(next));
          pending.delete(key);
          saved.textContent = "Đã lưu trên trình duyệt này.";
        } catch {
          pending.set(key, next);
          saved.textContent = "Trình duyệt chưa lưu được. Bản nháp vẫn có trong phiên hiện tại.";
        }
      });
    }

    if (task.id === 3) {
      panel.querySelector("#work-sample-answer")
        .append(document.getElementById("sample-exercise-answer").content.cloneNode(true));
    }
  }

  function markup(task) {
    const { prompt, answer } = lessonText.exercise(task);
    const checklist = task.id === 3 ? "" : '<details class="lesson-answer work-checklist">'
      + '<summary>Yêu cầu trong Checklist</summary><p>' + escapeHtml(task.content) + '</p>'
      + (task.outcome ? '<p><strong>Kết quả cần đạt</strong> · ' + escapeHtml(task.outcome) + '</p>' : '')
      + '</details>';
    return '<aside class="card lesson-work" id="lesson-work" aria-labelledby="work-title">'
      + '<h2 id="work-title" tabindex="-1">Làm bài và ghi chú</h2><p id="work-saved" class="subtle" role="status"></p>'
      + '<section class="work-prompt" id="work-prompt" aria-labelledby="work-prompt-title">'
      + '<h3 id="work-prompt-title">Đề bài</h3>' + prompt + '</section>'
      + '<label for="work-answer">Bài làm</label><textarea id="work-answer" aria-describedby="work-prompt-title" rows="5" maxlength="' + limit
      + '" placeholder="Viết bài làm của bạn…"></textarea>'
      + '<details class="lesson-answer work-model" id="work-sample-answer"><summary>Xem đáp án mẫu</summary>'
      + answer + '</details>'
      + '<label for="work-notes">Ghi chú riêng</label><textarea id="work-notes" rows="3" maxlength="' + limit
      + '" placeholder="Điểm cần nhớ hoặc câu hỏi còn vướng…"></textarea>'
      + checklist + '</aside>';
  }

  return { markup, connect };
})();
