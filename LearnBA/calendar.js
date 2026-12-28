"use strict";

(() => {
  const plan = window.learningPlan;
  const start = "2026-12-21";
  const end = "2027-03-31";
  const dateKey = date => date.split("/").reverse().join("-");

  let englishTopic = "";
  const sourceDays = new Map(plan.days.filter(day => day.type === "Học").map(day => {
    const newTopic = /^10 từ về ([^;]+)/u.exec(day.english ?? "");
    if (newTopic) englishTopic = newTopic[1];
    return [day.date, { ...day, englishTopic }];
  }));

  const calendarDays = plan.days.filter(day => {
    const date = dateKey(day.date);
    return date >= start && date <= end;
  });
  const isWeekend = day => ["T7", "CN"].includes(day.weekday);
  const studyCount = calendarDays.filter(day => day.type !== "Nghỉ lễ" && !isWeekend(day)).length;
  const lessonDays = [...sourceDays.values()];
  const extraGroups = lessonDays.length - studyCount;
  // Spread the days with two complete groups over the calendar.
  const doubleDays = new Set(Array.from({ length: extraGroups }, (_, index) =>
    Math.floor((index + 1) * studyCount / (extraGroups + 1))));
  const tasksBySourceDay = new Map();
  for (const task of plan.tasks) {
    if (!tasksBySourceDay.has(task.date)) tasksBySourceDay.set(task.date, []);
    tasksBySourceDay.get(task.date).push(task);
  }

  const tasks = [];
  let studyIndex = 0;
  let lessonIndex = 0;
  let previousStudy;
  const days = calendarDays.map(day => {
    if (day.type === "Nghỉ lễ" || isWeekend(day)) {
      tasks.push(...(tasksBySourceDay.get(day.date) ?? []));
      return { ...day, sessions: [], previousStudy };
    }

    const count = doubleDays.has(studyIndex++) ? 2 : 1;
    const sessions = lessonDays.slice(lessonIndex, lessonIndex + count).map(lesson => {
      const group = tasksBySourceDay.get(lesson.date);
      tasks.push(...group.map(task => ({ ...task, sourceDate: task.date, date: day.date })));
      return { ...lesson, subjects: [...new Set(group.map(task => task.subject))] };
    });
    lessonIndex += count;
    previousStudy = { ...sessions.at(-1), scheduledDate: day.date };
    const topic = [...new Set(sessions.map(lesson => lesson.topic))].join(" · ");
    const minutes = sessions.reduce((sum, lesson) => sum + lesson.minutes, 0);
    return { date: day.date, weekday: day.weekday, type: "Học", topic, minutes, sessions };
  });

  window.learningPlan = { ...plan, days, tasks, sourceDays };
})();
