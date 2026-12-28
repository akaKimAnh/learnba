"use strict";

const { url, days, tasks, links } = window.learningPlan;
const main = document.querySelector("main");
document.querySelector("#sheet-link").href = url;

const storageKey = "learnba:" + url;
const initial = tasks.filter(task => task.checked).map(task => task.id);
let completed = new Set(initial);
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(saved)) completed = new Set(saved);
} catch {}

const months = [...new Set(days.map(day => day.date.slice(3)))];
const types = [...new Set(days.map(day => day.type))];
const byDate = new Map(days.map(day => [day.date, []]));
tasks.forEach(task => byDate.get(task.date).push(task));
const dayByDate = new Map(days.map(day => [day.date, day]));
const taskById = new Map(tasks.map(task => [String(task.id), task]));
const studyDays = days.filter(day => day.type === "Học");
const required = studyDays.flatMap(day => byDate.get(day.date));
const today = new Intl.DateTimeFormat("vi-VN", {
  day: "2-digit", month: "2-digit", year: "numeric"
}).format(new Date());
const initialDay = days.find(day => day.date === today)
  ?? studyDays.find(day => byDate.get(day.date).some(task => !completed.has(task.id)))
  ?? days[0];
const filters = { month: initialDay.date.slice(3), type: "", search: "" };
let selectedDate = initialDay.date;
let selectedSubject = "";
const hourFormat = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 2 });
const subjectNames = { BA: "Business Analyst", TA: "Tiếng Anh", "—": "Nghỉ lễ" };

function escapeHtml(value) {
  const chars = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(value ?? "").replace(/[&<>"']/g, char => chars[char]);
}

function externalLink(href, label) {
  if (!/^https?:\/\//i.test(href ?? "")) return "";
  return '<a href="' + escapeHtml(href) + '" target="_blank" rel="noopener">' + escapeHtml(label) + ' ↗</a>';
}

function percent(done, total) {
  return total ? Math.round(100 * done / total) : 0;
}

function progress(label, items) {
  const done = items.filter(task => completed.has(task.id)).length;
  const value = percent(done, items.length);
  return '<div class="track"><div class="track-label"><strong>' + escapeHtml(label)
    + '</strong><span>' + done + ' / ' + items.length + ' · ' + value
    + '%</span></div><progress aria-label="' + escapeHtml(label) + '" value="' + value + '" max="100"></progress></div>';
}

function stat(label, value, total = "") {
  return '<div class="card"><div class="stat-label">' + label
    + '</div><div class="stat-value">' + value + ' <span>' + total + '</span></div></div>';
}

function dashboard() {
  const checked = required.filter(task => completed.has(task.id));
  const fullyDone = studyDays.filter(day => byDate.get(day.date).every(task => completed.has(task.id)));
  const hours = items => hourFormat.format(items.reduce((sum, task) => sum + task.minutes, 0) / 60);
  const next = studyDays.find(day => byDate.get(day.date).some(task => !completed.has(task.id)));
  main.innerHTML = [
    '<section class="hero"><div><p class="period">' + days[0].date + ' – ' + days.at(-1).date
      + '</p><h1>BA &amp; Tiếng Anh</h1><p>Business Analyst · Tiếng Anh A2 → B1</p></div>'
      + '<a class="button" href="#checklist' + (next ? '/' + next.date.replaceAll("/", "-") : '')
      + '">' + (next ? 'Tiếp tục học' : 'Xem checklist') + ' →</a></section>',
    '<section class="stats" aria-label="Thống kê tiến độ">',
    stat("Ngày hoàn thành", fullyDone.length, "/ " + studyDays.length),
    stat("Giờ đã học", hours(checked), "/ " + hours(required) + " giờ"),
    stat("Nhiệm vụ", checked.length, "/ " + required.length),
    stat("Tiến độ tổng", percent(checked.length, required.length) + "%"),
    '</section><div class="panels">',
    '<section class="card"><h2>Tiến độ theo môn</h2>',
    progress(subjectNames.BA, required.filter(task => task.subject === "BA")),
    progress(subjectNames.TA, required.filter(task => task.subject === "TA")),
    '</section><section class="card"><h2>Tiến độ theo tháng</h2>',
    ...months.map(month => progress(month, required.filter(task => task.date.endsWith(month)))),
    '</section><section class="card"><h2>Phân loại ngày</h2><div class="summary-list">',
    ...types.map(type => '<span><strong>' + days.filter(day => day.type === type).length + '</strong> ' + type.toLocaleLowerCase("vi") + '</span>'),
    '</div><p class="subtle calendar-note">Thứ Bảy và Chủ Nhật dành cho học linh hoạt. Các ngày nghỉ theo lịch gốc được giữ nguyên.</p>',
    '</section><section class="card"><h2>Truy cập nhanh</h2><div class="summary-list">',
    ...links.map(link => externalLink(link.url, link.label)),
    '</div></section></div>'
  ].join("");
}

function option(value, label, current) {
  return '<option value="' + escapeHtml(value) + '"' + (value === current ? " selected" : "")
    + '>' + escapeHtml(label) + '</option>';
}

function pill(day) {
  const style = day.type === "Học" ? "study" : day.type === "Nghỉ lễ" ? "holiday" : "";
  return '<span class="pill ' + style + '">' + escapeHtml(day.type) + '</span>';
}

function normalize(value) {
  return value.toLocaleLowerCase("vi").normalize("NFD").replace(/\p{M}/gu, "").replaceAll("đ", "d");
}

function schedule() {
  main.innerHTML = '<h1>Lịch học</h1><p class="subtle">Xem nội dung BA, Tiếng Anh và tài liệu của từng ngày.</p>'
    + '<div class="toolbar"><label>Tháng<select id="month">' + option("", "Tất cả", filters.month)
    + months.map(month => option(month, month, filters.month)).join("") + '</select></label>'
    + '<label>Loại ngày<select id="day-type">' + option("", "Tất cả", filters.type)
    + types.map(type => option(type, type, filters.type)).join("") + '</select></label>'
    + '<label class="search">Tìm trong lịch<input type="search" id="search" placeholder="Ngày, chủ đề hoặc nội dung học" value="'
    + escapeHtml(filters.search) + '"></label></div><p class="subtle" id="result-count" role="status"></p><div class="schedule" id="days"></div>';
  for (const [id, key] of [["month", "month"], ["day-type", "type"], ["search", "search"]]) {
    document.getElementById(id).addEventListener("input", event => {
      filters[key] = event.target.value;
      renderDays();
    });
  }
  renderDays();
}

function renderDays() {
  const search = normalize(filters.search.trim());
  const visible = days.filter(day => (!filters.month || day.date.endsWith(filters.month))
    && (!filters.type || day.type === filters.type)
    && normalize([day.date, day.topic, day.theory, day.practice, day.english, day.notes,
      ...day.sessions.flatMap(item => [item.theory, item.practice, item.englishTopic, item.english])].join(" ")).includes(search));
  document.querySelector("#result-count").textContent = visible.length ? visible.length + " ngày" : "Không tìm thấy ngày phù hợp.";
  document.querySelector("#days").innerHTML = visible.map(day => {
    const dayTasks = byDate.get(day.date);
    const done = dayTasks.filter(task => completed.has(task.id)).length;
    const status = day.type === "Học" ? done + ' / ' + dayTasks.length + ' nhiệm vụ' : escapeHtml(day.status);
    const content = day.sessions.length ? day.sessions.map((session, index) =>
      scheduleSession(session, dayTasks, day.sessions.length > 1 ? index + 1 : 0)).join("")
      : scheduleSession(day, dayTasks);
    return '<details class="card day"><summary><strong>' + day.weekday + ' · ' + day.date.slice(0, 5)
      + '</strong>' + pill(day) + '<span class="day-topic">' + escapeHtml(day.topic) + '</span><span class="subtle day-status">'
      + status + '</span></summary><div class="day-content">'
      + (day.minutes ? '<p><strong>Thời lượng</strong> · ' + day.minutes + ' phút</p>' : '') + content
      + '<a href="' + checklistUrl(day.date) + '">Mở checklist →</a></div></details>';
  }).join("");
}

function scheduleSession(session, tasksForDay, groupNumber = 0) {
  const planned = tasksForDay.filter(task => (task.sourceDate ?? task.date) === session.date);
  const ba = planned.filter(task => task.subject === "BA");
  const ta = planned.filter(task => task.subject === "TA");
  const detail = (label, value) => value ? '<p><strong>' + label + '</strong> · ' + escapeHtml(value) + '</p>' : "";
  const labels = items => items.map(taskName).join(", ");
  if (!session.subjects) {
    return detail("Học BA", session.theory) + detail("Thực hành BA", session.practice)
      + detail("Tiếng Anh", session.english) + detail("Ghi chú", session.notes)
      + '<p>' + externalLink(session.ta, "Nguồn tiếng Anh") + '</p>';
  }
  return '<div class="scheduled-block">'
    + (groupNumber ? '<h3>Nhóm ' + groupNumber + ' · ' + session.minutes + ' phút</h3>' : '')
    + (ba.length ? detail("BA", session.theory + ' · ' + labels(ba)) : '')
    + (ba.some(task => task.title === "Thực hành") ? detail("Thực hành BA", session.practice) : '')
    + (ta.length ? detail("Tiếng Anh", session.englishTopic + ' · ' + labels(ta)) + detail("Nội dung", session.english) : '')
    + detail("Ghi chú", session.notes)
    + '<div class="summary-list">' + (ba.length ? externalLink(session.ba, "Nguồn BA") : '')
    + (ta.length ? externalLink(session.ta, "Nguồn tiếng Anh") : '') + '</div></div>';
}

function checklist() {
  main.innerHTML = '<h1>Checklist</h1><div class="toolbar"><label>Ngày<select id="task-date">'
    + months.map(month => '<optgroup label="' + month + '">' + days.filter(day => day.date.endsWith(month))
      .map(day => option(day.date, day.date + ' · ' + day.type, selectedDate)).join("") + '</optgroup>').join("")
    + '</select></label><label>Môn<select id="subject">'
    + option("", "Tất cả", selectedSubject) + option("BA", subjectNames.BA, selectedSubject)
    + option("TA", subjectNames.TA, selectedSubject)
    + '</select></label></div><div id="task-progress" class="card" role="status"></div><div id="task-list"></div>';
  document.querySelector("#task-date").addEventListener("change", event => {
    location.hash = "checklist/" + event.target.value.replaceAll("/", "-");
  });
  document.querySelector("#subject").addEventListener("change", event => {
    selectedSubject = event.target.value;
    renderTasks();
  });
  document.querySelector("#task-list").addEventListener("change", event => {
    const checkbox = event.target;
    const id = Number(checkbox.dataset.task);
    renderChecklistProgress(saveCompletion(id, checkbox.checked));
  });
  renderTasks();
}

function saveCompletion(id, checked) {
  if (checked) completed.add(id);
  else completed.delete(id);
  try {
    localStorage.setItem(storageKey, JSON.stringify([...completed]));
    return "";
  } catch {
    return "Chrome chưa lưu được thay đổi. Dấu tích hiện có trong phiên này.";
  }
}

function checklistUrl(date) {
  return "#checklist/" + date.replaceAll("/", "-");
}

function taskName(task) {
  return task.title || "Ôn tập tùy chọn";
}

function lessonUrl(task) {
  return checklistUrl(task.date) + "/" + task.id;
}

function adjacentLesson(task, label) {
  return task ? '<a href="' + lessonUrl(task) + '">' + label + ' · '
    + escapeHtml(taskName(task)) + '</a>' : "";
}

function lesson(task) {
  const template = task.id === 3 ? document.getElementById("lesson-3") : null;
  const dayTasks = byDate.get(task.date);
  const index = dayTasks.indexOf(task);
  const duration = task.minutes ? ' · ' + task.minutes + ' phút' : '';
  const hasWork = task.subject !== "—";
  const checkboxMarkup = task.subject === "—" ? ""
    : '<label><input type="checkbox" id="lesson-done"' + (completed.has(task.id) ? " checked" : "")
      + '> Đánh dấu đã học</label><p class="subtle" id="lesson-status" role="status"></p>';
  const completion = hasWork
    ? '<div class="lesson-completion lesson-completion-inline">' + checkboxMarkup + '</div>'
    : '<section class="card lesson-section lesson-completion"><h2>Ghi chú</h2><p>' + escapeHtml(task.outcome) + '</p></section>';
  main.innerHTML = '<div class="lesson-page' + (hasWork ? ' has-work' : '') + '"><a class="back-link" href="' + checklistUrl(task.date)
    + '">← Quay lại checklist</a><header class="hero lesson-hero"><div><p class="period">'
    + escapeHtml(subjectNames[task.subject]) + ' · ' + escapeHtml(task.date) + duration
    + '</p><h1 tabindex="-1">' + escapeHtml(lessonText.title(task)) + '</h1><p>'
    + escapeHtml(taskName(task)) + ' · ' + (index + 1) + ' / ' + dayTasks.length + ' trong ngày</p></div></header>'
    + (hasWork ? '<button type="button" class="button work-jump" id="work-jump">Đi tới bài làm và ghi chú</button>' : '')
    + '<div class="lesson-layout"><div class="lesson-reading">'
    + '<div id="lesson-content">' + (template ? "" : lessonText.content(task)) + '</div>'
    + '<div class="lesson-extra">' + lessonText.references(task) + '</div>'
    + completion + '<nav class="lesson-pagination" aria-label="Bài học trong ngày">'
    + adjacentLesson(dayTasks[index - 1], "Bài trước") + adjacentLesson(dayTasks[index + 1], "Bài tiếp theo")
    + '</nav></div>' + (hasWork ? lessonWork.markup(task) : '') + '</div></div>';
  if (template) document.querySelector("#lesson-content").append(template.content.cloneNode(true));
  if (hasWork) {
    lessonWork.connect(document.querySelector("#lesson-work"), task);
    document.querySelector("#work-jump").addEventListener("click", () => {
      document.querySelector("#lesson-work").scrollIntoView({ block: "start" });
      document.querySelector("#work-title").focus({ preventScroll: true });
    });
  }
  const checkbox = document.querySelector("#lesson-done");
  checkbox?.addEventListener("change", () => {
    const error = saveCompletion(task.id, checkbox.checked);
    document.querySelector("#lesson-status").textContent = error || (checkbox.checked
      ? "Đã lưu vào tiến độ của bạn." : "Đã bỏ dấu hoàn thành.");
  });
  main.querySelectorAll("[data-speak]").forEach(button => {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      button.replaceWith(document.createTextNode("Thiết bị này chưa hỗ trợ nghe tự động. Bạn vẫn có thể đọc văn bản mẫu."));
      return;
    }
    button.addEventListener("click", () => {
      window.speechSynthesis.cancel();
      const speech = new window.SpeechSynthesisUtterance(button.dataset.speak);
      speech.lang = "en-GB";
      speech.rate = 0.84;
      window.speechSynthesis.speak(speech);
    });
  });
  main.querySelector("h1").focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function renderChecklistProgress(message = "") {
  const day = dayByDate.get(selectedDate);
  const items = byDate.get(selectedDate).filter(task => task.subject !== "—");
  document.querySelector("#task-progress").innerHTML = pill(day) + ' <strong>' + escapeHtml(day.topic) + '</strong>'
    + (day.minutes ? ' <span class="subtle">· ' + day.minutes + ' phút</span>' : '')
    + (items.length ? progress("Hoàn thành trong ngày", items) : '<p>Hôm nay không có nhiệm vụ cần đánh dấu.</p>')
    + (message ? '<p>' + escapeHtml(message) + '</p>' : "");
}

function renderTasks() {
  renderChecklistProgress();
  const day = dayByDate.get(selectedDate);
  const items = byDate.get(selectedDate).filter(task => !selectedSubject || task.subject === selectedSubject);
  const markup = day.sessions.length > 1
    ? day.sessions.map((session, index) => {
      const group = items.filter(task => task.sourceDate === session.date);
      if (!group.length) return "";
      const heading = group.some(task => task.subject === "BA") ? session.theory : session.englishTopic;
      return '<section class="checklist-lesson"><h2>Nhóm ' + (index + 1) + ' · ' + escapeHtml(heading) + '</h2>'
        + renderSubjectTasks(group, "h3") + '</section>';
    }).join("")
    : renderSubjectTasks(items, "h2");
  document.querySelector("#task-list").innerHTML = markup || '<p class="subtle">Ngày này không có nhiệm vụ phù hợp với bộ lọc.</p>';
}

function renderSubjectTasks(items, headingTag) {
  const subjects = [...new Set(items.map(task => task.subject))];
  return subjects.map(subject =>
    '<section class="task-group"><' + headingTag + '>' + subjectNames[subject] + '</' + headingTag + '><div class="tasks">'
    + items.filter(task => task.subject === subject).map(task => {
      const title = taskName(task);
      const meta = [task.minutes ? task.minutes + ' phút' : '', task.tool].filter(Boolean).join(' · ');
      const taskTag = headingTag === "h3" ? "h4" : "h3";
      const heading = '<' + taskTag + '><a href="' + lessonUrl(task) + '">' + escapeHtml(title)
        + (task.id === 3 ? ' · Vai trò BA' : '') + '</a></' + taskTag + '>';
      return '<article class="card task">' + (subject === "—" ? "" : '<input type="checkbox" id="task-' + task.id
        + '" data-task="' + task.id + '" aria-label="' + escapeHtml("Đánh dấu hoàn thành " + subjectNames[subject] + " · " + title) + '"'
        + (completed.has(task.id) ? " checked" : "") + '>')
        + '<div>' + heading
        + '<div class="task-meta">' + escapeHtml(meta) + '</div><p>' + escapeHtml(task.content) + '</p>'
        + (task.outcome ? '<p><strong>Kết quả</strong> · ' + escapeHtml(task.outcome) + '</p>' : '')
        + externalLink(task.source, "Tài liệu") + '</div></article>';
    }).join("") + '</div></section>').join("");
}

function route() {
  window.speechSynthesis?.cancel();
  const [page, date, taskId] = location.hash.slice(1).split("/");
  const tab = ["lich-hoc", "checklist"].includes(page) ? page : "tong-quan";
  document.querySelectorAll("nav a").forEach(anchor => {
    if (anchor.hash === "#" + tab) anchor.setAttribute("aria-current", "page");
    else anchor.removeAttribute("aria-current");
  });
  if (tab === "checklist") {
    const day = date?.replaceAll("-", "/");
    if (byDate.has(day)) selectedDate = day;
    const task = taskById.get(taskId);
    if (task) {
      selectedDate = task.date;
      if (location.hash !== lessonUrl(task)) window.history.replaceState(null, "", lessonUrl(task));
      lesson(task);
    } else {
      checklist();
    }
  } else if (tab === "lich-hoc") {
    schedule();
  } else {
    dashboard();
  }
}

window.addEventListener("hashchange", route);
route();
