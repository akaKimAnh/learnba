"use strict";

const lessonText = (() => {
  const { grammar, passages, vocabulary } = window.englishLessons;
  const { days, tasks, sourceDays } = window.learningPlan;
  const calendarDays = new Map(days.map(day => [day.date, day]));
  const grammarByLesson = new Map(tasks.filter(task => task.title === "Ngữ pháp")
    .map(task => [task.sourceDate, grammarTopic(task)]));

  function context(task) {
    const day = sourceDays.get(task.sourceDate) ?? calendarDays.get(task.date);
    return { day, previousStudy: day.previousStudy,
      englishTopic: day.englishTopic ?? day.previousStudy?.englishTopic };
  }

  const paragraph = (text, lang = "") => '<p' + (lang ? ' lang="' + lang + '"' : '') + '>' + escapeHtml(text) + '</p>';
  const section = (title, html) => '<section class="card lesson-section"><h2>' + escapeHtml(title) + '</h2>' + html + '</section>';
  const reveal = (label, html) => '<details class="lesson-answer"><summary>' + escapeHtml(label) + '</summary>' + html + '</details>';
  const speak = (text, label = "Nghe phát âm") => '<button type="button" class="button lesson-audio" data-speak="'
    + escapeHtml(text) + '">' + escapeHtml(label) + '</button>';
  const list = (items, tag, lang = "") => '<' + tag + (lang ? ' lang="' + lang + '"' : '') + '>'
    + items.map(item => '<li>' + escapeHtml(item) + '</li>').join("") + '</' + tag + '>';
  const steps = (...items) => list(items, "ol");


  function workedExample(scenario, method, result) {
    return section("Bài mẫu có hướng dẫn",
      '<h3>Tình huống mẫu</h3>' + scenario + '<h3>Cách làm từng bước</h3>' + list(method, "ol")
      + '<h3>Kết quả mẫu</h3>' + result);
  }

  function business(day) {
    const lesson = window.baLessons.get(day.theory);
    const detail = window.baDetails.get(day.theory);
    const code = window.lessonExamples.get(day.theory);
    const result = paragraph(detail.worked) + (code
      ? '<h4>' + escapeHtml(code[0]) + '</h4><pre><code>' + escapeHtml(code[2]) + '</code></pre>' + paragraph(code[1])
      : '');
    return [
      section("Kiến thức cần nắm", paragraph(lesson.concept)),
      workedExample(paragraph(lesson.example), detail.steps, result),
      section("Lỗi thường gặp và cách sửa", paragraph(detail.pitfall))
    ];
  }

  function vocabularyWords(task) {
    return /Học 5 từ: ([^;]+)/u.exec(task.content)[1].split(",").map(word => word.trim());
  }

  function grammarTopic(task) {
    return task.content.split(";")[0];
  }

  function english(task, topic) {
    const [passage, question, solution, prompt, model] = passages.get(topic);
    const skill = window.englishDetails.skills.get(topic);
    switch (task.title) {
      case "Từ vựng": {
        const words = vocabularyWords(task);
        const table = '<table><thead><tr><th scope="col">Từ</th><th scope="col">Nghĩa và ví dụ</th></tr></thead><tbody>'
          + words.map(word => {
            const [meaning, sentence] = vocabulary.get(word);
            return '<tr><th scope="row" lang="en">'
              + externalLink("https://dictionary.cambridge.org/dictionary/english/" + encodeURIComponent(word), word)
              + '</th><td>' + escapeHtml(meaning) + paragraph(sentence, "en") + '</td></tr>';
          }).join("") + '</tbody></table>';
        const [first, second] = words;
        const sentence = vocabulary.get(first)[1];
        const masked = sentence.replace(new RegExp("\\b" + first + "(?:s|es|ed|ing)?\\b", "i"), "_____");
        return [
          section("5 từ mới", table + speak(words.join(". "))),
          workedExample(paragraph("Chọn giữa “" + first + "” và “" + second + "” để hoàn thành câu mẫu.") + paragraph(masked, "en"), [
            "Đọc cả câu để xác định nghĩa cần diễn đạt.",
            "Xem chỗ trống cần danh từ hay động từ. Với động từ, đối chiếu chủ ngữ và dấu hiệu thời gian.",
            "Đọc lại câu hoàn chỉnh. Sau đó đặt một câu khác gắn với công việc của bạn."
          ], paragraph(sentence, "en")),
          section("Cụm từ theo chủ đề", list(skill.expressions, "ul"))
        ];
      }
      case "Ngữ pháp": {
        const key = grammarTopic(task);
        const [rule, example, instruction, correction] = grammar.get(key);
        const detail = window.englishDetails.grammar.get(key);
        return [
          section("Khi nào dùng " + key + "?", paragraph(rule) + paragraph(detail.structure)),
          workedExample(paragraph(instruction), [
            "Gạch dưới dấu hiệu thời gian hoặc ý nghĩa mà câu cần diễn đạt.",
            "Xác định chủ ngữ và dạng động từ hoặc từ hạn định cần dùng.",
            "Đọc lại rồi đối chiếu lựa chọn với cấu trúc ở trên."
          ], paragraph(correction)),
          section("Ví dụ trong công việc", paragraph(example, "en") + paragraph(detail.example, "en"))
        ];
      }
      case "Nghe / đọc": {
        const listening = task.content.startsWith("Chọn 1 bài nghe");
        const text = paragraph(passage, "en");
        const material = listening ? speak(passage, "Nghe đoạn mẫu") + reveal("Mở bản chép lời mẫu", text) : text;
        return [
          workedExample(material + paragraph(question, "en"), listening ? [
            "Đọc câu hỏi, đoán loại thông tin cần nghe như người, thời gian hoặc kết quả.",
            "Nghe lần một để nắm bối cảnh. Nghe lần hai và ghi lại từ khóa cho câu hỏi.",
            "Mở bản chép lời, tìm câu chứa bằng chứng rồi trả lời bằng câu hoàn chỉnh."
          ] : [
            "Đọc lướt để biết đoạn văn nói về ai và việc gì.",
            "Gạch từ khóa trong câu hỏi rồi tìm dòng chứa thông tin tương ứng.",
            "Trả lời bằng lời của bạn. Đối chiếu từng chi tiết như thời gian, người phụ trách và điều kiện."
          ], paragraph(solution, "en")),
          section("Từ khóa và diễn giải", list(skill.expressions, "ul") + reveal("Đọc diễn giải tiếng Việt", paragraph(skill.meaning)))
        ];
      }
      default:
        return [
          workedExample(paragraph(prompt), [
            "Chọn người nghe hoặc người đọc. Ghi mục đích chính bằng một câu.",
            "Dùng các mẫu câu dưới đây để nối bối cảnh, hành động và kết quả. Thay chi tiết mẫu bằng dữ kiện của bạn.",
            "Đọc thành tiếng một lần. Kiểm xem câu có chủ ngữ, động từ và đúng thời gian diễn ra sự việc."
          ], paragraph(model, "en") + speak(model, "Nghe bài mẫu")),
          section("Khung câu để tự triển khai", list(skill.frame, "ol", "en") + list(skill.expressions, "ul"))
        ];
    }
  }

  function optional(task, previousStudy, topic) {
    const dayLink = previousStudy
      ? '<p><a href="' + checklistUrl(previousStudy.scheduledDate) + '">Mở Checklist ngày '
        + escapeHtml(previousStudy.scheduledDate) + '</a></p>'
      : "";
    if (task.subject === "—") {
      return [section("Nghỉ theo lịch", paragraph(task.content) + paragraph("Bạn có thể mở lại bài gần nhất nếu muốn ôn. Ngày nghỉ không tính vào tiến độ bắt buộc.") + dayLink)];
    }
    if (task.subject === "BA") {
      return [
        ...business(previousStudy),
        section("Ôn lại bài gần nhất", dayLink)
      ];
    }
    const [passage, question, solution] = passages.get(topic);
    return [
      workedExample(speak(passage, "Nghe đoạn mẫu") + reveal("Mở bản chép lời mẫu", paragraph(passage, "en")) + paragraph(question, "en"), [
        "Nghe một lần để nắm ý chính.",
        "Nghe lại và ghi 3 từ khóa.",
        "Đối chiếu bản chép lời rồi nhắc lại một câu."
      ], paragraph(solution, "en")),
      section("Ôn lại bài gần nhất", dayLink)
    ];
  }

  function content(task) {
    const { day, englishTopic, previousStudy } = context(task);
    const sections = day.type !== "Học" ? optional(task, previousStudy, englishTopic)
      : task.subject === "BA" ? business(day) : english(task, englishTopic);
    return '<div class="lesson-grid">' + sections.join("") + '</div>';
  }

  function references(task) {
    const curated = window.lessonReferences.forTask(task, context(task).day);
    const source = task.source?.replace(/\/$/u, "");
    const originals = source && !curated.some(([, url]) => url.replace(/\/$/u, "") === source)
      ? [["Nguồn ghi trong Checklist", task.source, "Liên kết trong bảng tính gốc."]] : [];
    const links = [...curated, ...originals].map(([label, url, description]) =>
      '<li>' + externalLink(url, label) + paragraph(description) + '</li>').join("");
    return links ? section("Nguồn tham khảo", '<ul class="lesson-sources">' + links + '</ul>') : "";
  }

  const sampleExercise = [
    "Shop nhận phản ánh “Khách không biết đơn đang ở đâu, nên ngày nào cũng nhắn hỏi”.",
    "Viết một câu mô tả vấn đề, hai câu hỏi làm rõ và một yêu cầu có thể kiểm tra.",
    "Sau đó ghi 5 ý chính và giải thích 3 thuật ngữ bằng lời của bạn."
  ];

  function businessExercise(task, day) {
    const practice = window.baPractice.get(day.theory);
    const lesson = window.baLessons.get(day.theory);
    const detail = window.baDetails.get(day.theory);
    const situation = paragraph(practice.scenario);
    const check = '<h4>Điểm tự kiểm tra</h4>' + paragraph(practice.check);
    const code = /^SELECT /u.test(practice.answer) && practice.answer.includes(";");
    const model = code
      ? '<pre><code>' + escapeHtml(practice.answer.slice(0, practice.answer.indexOf(";") + 1)) + '</code></pre>'
        + paragraph(practice.answer.slice(practice.answer.indexOf(";") + 1).trim())
      : paragraph(practice.answer);
    switch (task.title) {
      case "Kiến thức":
        return {
          prompt: situation + steps(
            "Giải thích khái niệm chính của bài bằng lời của bạn.",
            "Chọn một chi tiết trong tình huống và nêu cách áp dụng khái niệm vào chi tiết đó.",
            "Ghi một dấu hiệu cho thấy cách làm của bạn đạt yêu cầu."
          ),
          answer: '<h4>Giải thích khái niệm</h4>' + paragraph(lesson.concept)
            + '<h4>Áp dụng vào tình huống</h4>' + model + check
        };
      case "Phân tích ví dụ":
        return {
          prompt: situation + steps(
            "Nêu dữ kiện có sẵn và kết quả cần đạt.",
            "Viết hai câu hỏi để làm rõ điều còn thiếu hoặc một trường hợp ngoại lệ.",
            "Đề xuất cách xử lý dựa trên giả định của bạn."
          ),
          answer: '<h4>Đầu vào</h4>' + situation
            + '<h4>Hai câu hỏi làm rõ</h4>' + list(practice.questions, "ol")
            + '<h4>Kết quả đề xuất</h4>' + model + check
        };
      case "Thực hành":
        return {
          prompt: situation + paragraph(practice.task),
          answer: model + check
        };
      default:
        return {
          prompt: situation + steps(
            lesson.question,
            "Vận dụng kiến thức vào tình huống trên. " + practice.task,
            "Nêu một lỗi có thể gặp khi làm bài và cách kiểm lại."
          ),
          answer: '<h4>Câu hỏi kiến thức</h4>' + paragraph(lesson.answer)
            + '<h4>Phần vận dụng</h4>' + model
            + '<h4>Lỗi cần tránh</h4>' + paragraph(detail.pitfall) + check
        };
    }
  }

  function listeningExercise(topic, listening) {
    const practice = window.englishPractice.skills.get(topic);
    const text = paragraph(practice.passage, "en");
    return {
      prompt: paragraph(listening ? "Nghe đoạn mới hai lần, rồi trả lời hai câu và tóm tắt ý chính bằng tiếng Anh."
        : "Đọc đoạn mới, trả lời hai câu và tóm tắt ý chính bằng tiếng Anh.")
        + (listening ? speak(practice.passage, "Nghe đoạn bài tập") + reveal("Mở bản chép lời bài tập", text) : text)
        + list(practice.questions, "ol", "en"),
      answer: '<h4>Hai câu trả lời</h4>' + list(practice.answers, "ol", "en")
        + '<h4>Tóm tắt mẫu</h4>' + paragraph(practice.summary, "en")
        + paragraph("Tóm tắt bằng lời của bạn. Giữ đúng người hoặc đối tượng, hành động chính và kết quả trong đoạn.")
    };
  }

  function englishExercise(task, topic) {
    switch (task.title) {
      case "Từ vựng": {
        const words = vocabularyWords(task);
        const sentences = words.map(word => window.englishPractice.vocabulary.get(word));
        return {
          prompt: paragraph("Điền một từ vào mỗi chỗ trống, rồi viết thêm một câu mới với mỗi từ.")
            + paragraph([...words].sort().join(" · "), "en") + list(sentences, "ol", "en"),
          answer: '<h4>Câu điền từ</h4>' + list(sentences.map((sentence, index) => sentence.replace("___", words[index])), "ol", "en")
            + '<h4>Tự đối chiếu câu mới</h4>' + paragraph("Kiểm tra nghĩa, loại từ và dạng động từ nếu có. Câu của bạn có thể dùng bối cảnh khác.")
        };
      }
      case "Ngữ pháp": {
        const key = grammarTopic(task);
        const detail = window.englishDetails.grammar.get(key);
        return {
          prompt: paragraph(detail.exercise) + paragraph("Viết thêm 3 câu dùng " + key + " trong công việc."),
          answer: '<h4>Câu sửa hoặc câu điền</h4>' + paragraph(detail.answer)
            + '<h4>Ba câu tự viết để đối chiếu</h4>' + paragraph(window.englishPractice.grammar.get(key), "en")
        };
      }
      case "Nghe / đọc":
        return listeningExercise(topic, task.content.startsWith("Chọn 1 bài nghe"));
      default: {
        const practice = window.englishPractice.skills.get(topic);
        const key = grammarByLesson.get(task.sourceDate);
        const target = task.content.split(" Chủ đề")[0].trim();
        const extended = target.includes("80–100") || target.includes("90–120");
        return {
          prompt: paragraph(practice.writingPrompt) + paragraph(target)
            + paragraph("Dùng ít nhất 3 từ mới và thử áp dụng cấu trúc " + key + ". Nếu luyện nói, bạn có thể nhập dàn ý hoặc bản chép lời."),
          answer: '<h4>Bài làm tham khảo</h4>' + paragraph(practice.writingSample + (extended ? " " + practice.extension : ""), "en")
            + '<h4>Ví dụ cấu trúc ' + escapeHtml(key) + '</h4>' + paragraph(window.englishPractice.grammar.get(key), "en")
            + paragraph("Đối chiếu nội dung và độ dài với đề. Thử thay một câu trong bài mẫu bằng cấu trúc hôm nay và tự sửa ba điểm về từ vựng, ngữ pháp hoặc cách diễn đạt.")
        };
      }
    }
  }

  function exercise(task) {
    if (task.id === 3) return { prompt: sampleExercise.map(line => paragraph(line)).join(""), answer: "" };
    const { day, englishTopic, previousStudy } = context(task);
    if (day.type !== "Học") {
      return task.subject === "BA" ? businessExercise({ ...task, title: "Tự kiểm tra" }, previousStudy) : listeningExercise(englishTopic, true);
    }
    return task.subject === "BA" ? businessExercise(task, day) : englishExercise(task, englishTopic);
  }

  function title(task) {
    const { day, englishTopic } = context(task);
    if (task.id === 3) return "Vai trò Business Analyst";
    if (day.type !== "Học") return task.subject === "—" ? "Nghỉ lễ" : "Ôn " + (task.subject === "BA" ? "BA" : "tiếng Anh") + " tùy chọn";
    if (task.subject === "BA") return day.theory;
    if (task.title === "Ngữ pháp") return task.content.split(";")[0];
    return englishTopic;
  }

  return { content, title, references, exercise };
})();
