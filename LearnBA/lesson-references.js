window.lessonReferences = (() => {
  const british = "https://learnenglish.britishcouncil.org/free-resources/";
  const postgres = "https://www.postgresql.org/docs/current/";
  const iiba = "https://www.iiba.org/knowledgehub/the-business-analysis-standard/";
  const knowledge = iiba + "5-applying-business-analysis-tasks/5-3-business-analysis-knowledge-areas/";
  const refs = {
    standard: ["IIBA · The Business Analysis Standard", iiba, "Định nghĩa BA, nhu cầu, giá trị và các nhóm công việc."],
    requirements: ["IIBA · Understanding Requirements and Designs", iiba + "4-implementing-business-analysis/4-4-understanding-requirements-and-designs/", "Phân loại yêu cầu, mối liên hệ với thiết kế và truy vết."],
    elicitation: ["IIBA · Elicitation and Collaboration", knowledge + "elicitation-and-collaboration/", "Chuẩn bị, khai thác, xác nhận thông tin và phối hợp stakeholder."],
    sdlc: ["IBM · Software development life cycle", "https://www.ibm.com/think/topics/sdlc", "Đọc các giai đoạn và đầu ra trong vòng đời phát triển."],
    scrum: ["The Scrum Guide", "https://scrumguides.org/scrum-guide.html", "Xem trách nhiệm, sự kiện, Sprint Goal và Product Backlog."],
    whys: ["ASQ · Five Whys and Five Hows", "https://asq.org/quality-resources/five-whys", "Xem cách đào sâu từ triệu chứng đến nguyên nhân."],
    moscow: ["Agile Business Consortium · MoSCoW", "https://www.agilebusiness.org/resource/what-is-moscow-prioritization/", "Cách xác định bốn mức ưu tiên trong kỳ bàn giao."],
    bpmn: ["OMG · BPMN 2.0.2", "https://www.omg.org/spec/BPMN/2.0.2/About-BPMN", "Tiêu chuẩn BPMN cho event, task, gateway, pool và lane."],
    uml: ["OMG · UML 2.5.1", "https://www.omg.org/spec/UML/About-UML/", "Đặc tả UML cho actor, use case và activity diagram."],
    stories: ["Agile Alliance · User Stories", "https://agilealliance.org/glossary/user-stories/", "Cách mô tả nhu cầu người dùng và trao đổi về kết quả."],
    gherkin: ["Cucumber · Gherkin Reference", "https://cucumber.io/docs/gherkin/reference/", "Cú pháp Given, When, Then và cách tách các tình huống."],
    invest: ["Agile Alliance · INVEST", "https://agilealliance.org/glossary/invest/", "Sáu tiêu chí để rà chất lượng user story."],
    jira: ["Atlassian · Enable and create sprints", "https://support.atlassian.com/jira-software-cloud/docs/enable-sprints/", "Cách tạo Sprint và đưa công việc từ Backlog vào Sprint."],
    components: ["Figma · Guide to components", "https://help.figma.com/hc/en-us/articles/360038662654-Guide-to-components-in-Figma/", "Đọc về main component và cách dùng các instance."],
    prototype: ["Figma · Guide to prototyping", "https://help.figma.com/hc/en-us/articles/360040314193-Guide-to-prototyping-in-Figma", "Cách nối frame, tạo điểm bắt đầu và thử luồng."],
    wireframe: ["Digital.gov · Wireframes", "https://digital.gov/guides/research-collaboration/designing/wireframing", "Hướng dẫn tạo bản vẽ sơ bộ và rà theo tình huống sử dụng."],
    records: ["PostgreSQL · Constraints", postgres + "ddl-constraints.html", "Ví dụ về primary key, foreign key, unique và check."],
    select: ["PostgreSQL · Querying a Table", postgres + "tutorial-select.html", "Ví dụ cho SELECT, WHERE và ORDER BY."],
    join: ["PostgreSQL · Joins Between Tables", postgres + "tutorial-join.html", "Xem INNER JOIN, LEFT JOIN và dòng không có kết quả nối."],
    aggregate: ["PostgreSQL · Aggregate Functions", postgres + "tutorial-agg.html", "Xem cách dùng SUM, COUNT, GROUP BY, WHERE và HAVING."],
    nulls: ["PostgreSQL · Comparison Functions and Operators", postgres + "functions-comparison.html", "Tra cách so sánh với NULL và các điều kiện so sánh."],
    methods: ["MDN · HTTP request methods", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods", "Ý nghĩa của GET, POST, PUT, PATCH và DELETE."],
    status: ["MDN · HTTP response status codes", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status", "Tra ý nghĩa mã phản hồi và trường hợp sử dụng."],
    json: ["MDN · Working with JSON", "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON", "Cấu trúc JSON, object, array và kiểu dữ liệu."],
    postman: ["Postman · Quick start", "https://learning.postman.com/docs/getting-started/quick-start/", "Thực hành gửi request và đọc phản hồi trong Postman."],
    sandbox: ["JSONPlaceholder · REST API thử nghiệm", "https://jsonplaceholder.typicode.com/", "Endpoint với dữ liệu minh họa để luyện request."],
    uat: ["ISTQB · Acceptance Testing", "https://istqb.org/certifications/certified-tester-acceptance-testing/", "Tài liệu về tiêu chí chấp nhận và kiểm thử cùng nghiệp vụ."],
    cv: ["National Careers Service · How to write a CV", "https://nationalcareers.service.gov.uk/careers-advice/cv-sections", "Các phần của CV và cách chọn bằng chứng kinh nghiệm."],
    linkedin: ["LinkedIn Help · Create a good LinkedIn profile", "https://www.linkedin.com/help/linkedin/answer/a554351", "Hướng dẫn viết và cập nhật các phần hồ sơ."],
    star: ["National Careers Service · The STAR method", "https://nationalcareers.service.gov.uk/careers-advice/interview-advice/the-star-method", "Cách cấu trúc ví dụ thành Situation, Task, Action và Result."],
    dictionary: ["Cambridge Dictionary", "https://dictionary.cambridge.org/", "Tra nghĩa, phiên âm và phát âm Anh–Anh, Anh–Mỹ."],
    grammar: ["British Council · A1–A2 grammar", british + "grammar/a1-a2", "Ôn quy tắc và làm các bài luyện tương tác."],
    listening: ["British Council · A2 listening", british + "listening/a2", "Luyện nghe với bản ghi và bài kiểm tra hiểu."],
    reading: ["British Council · A2 reading", british + "reading/a2", "Luyện đọc với bài mẫu và hai bài kiểm tra hiểu."],
    speaking: ["British Council · A2 speaking", british + "speaking/a2", "Luyện nói với đoạn hội thoại mẫu và cụm từ thực tế."],
    writing: ["British Council · A2 writing", british + "writing/a2", "Tham khảo các bài viết mẫu và luyện theo nhiệm vụ."]
  };
  const subjects = {
    "Khai thác yêu cầu": ["elicitation", "requirements"],
    "Quy trình BPMN": ["bpmn"],
    "Tài liệu yêu cầu": ["requirements"],
    "Use case": ["uml"],
    "Agile backlog": ["stories", "scrum"],
    "Wireframe": ["wireframe", "prototype"],
    "Portfolio 1": ["requirements"],
    "Portfolio 2: trang trại": ["elicitation", "requirements"],
    "Portfolio 2: đặc tả": ["requirements"],
    "Portfolio 2: hoàn thiện": ["requirements"],
    "Ứng tuyển": ["cv", "star"]
  };
  const topics = {
    "Stakeholder: phân loại và quyền lợi": ["elicitation"],
    "SDLC: các giai đoạn phát triển": ["sdlc"],
    "Agile và Scrum: vai trò, sự kiện": ["scrum"],
    "5 Whys và 5W1H": ["whys", "elicitation"],
    "Ưu tiên MoSCoW": ["moscow", "requirements"],
    "Acceptance criteria Given When Then": ["gherkin", "stories"],
    "INVEST và chia nhỏ story": ["invest", "stories"],
    "Jira: issue và sprint": ["jira", "scrum"],
    "Figma: frame và component": ["components"],
    "Database, PK, FK, ERD": ["records"],
    "SELECT, WHERE, ORDER BY": ["select"],
    "JOIN": ["join"],
    "GROUP BY, HAVING": ["aggregate"],
    "NULL và kiểm tra dữ liệu": ["nulls", "aggregate"],
    "HTTP methods và status code": ["methods", "status"],
    "JSON request/response": ["json", "status"],
    "Postman gửi GET/POST mẫu": ["postman", "sandbox"],
    "UAT và test case": ["uat", "requirements"],
    "Traceability và defect": ["uat", "requirements"],
    "Chuẩn hóa BPMN và use case": ["bpmn", "uml"],
    "Rà soát story và AC": ["stories", "gherkin"],
    "Rà soát ERD, wireframe, UAT": ["records", "wireframe", "uat"],
    "AS-IS thu gom trứng": ["bpmn", "elicitation"],
    "TO-BE quản lý sản lượng": ["bpmn", "requirements"],
    "Use case quản lý đàn": ["uml"],
    "User story nhập sản lượng": ["stories", "gherkin"],
    "User story chi phí và bán hàng": ["stories", "gherkin"],
    "ERD đàn gà, trứng, chi phí": ["records"],
    "Wireframe dashboard": ["wireframe"],
    "Prototype nhập sản lượng": ["prototype"],
    "SQL báo cáo sản lượng": ["aggregate", "nulls"],
    "UAT nghiệp vụ trang trại": ["uat", "gherkin"],
    "CV BA theo mô tả công việc": ["cv"],
    "LinkedIn và portfolio": ["linkedin", "cv"],
    "Câu hỏi phỏng vấn BA nền tảng": ["star"],
    "Mock interview và kế hoạch ứng tuyển": ["star", "cv"]
  };
  const grammarTopic = {
    "Present simple": "present-simple",
    "Present simple: questions": "present-simple",
    "Past simple": "past-simple",
    "Past simple: negatives": "past-simple",
    "Comparatives": "comparative-superlative-adjectives",
    "Superlatives": "comparative-superlative-adjectives",
    "Present perfect": "present-perfect",
    "Past simple vs present perfect": "present-perfect"
  };

  function forTask(task, day) {
    if (task.subject === "BA") {
      const keys = topics[day.theory] ?? subjects[day.topic] ?? (day.type === "Học" ? ["standard"] : []);
      return keys.map(key => refs[key]);
    }
    if (task.subject !== "TA") return [];
    if (task.title === "Từ vựng") return [refs.dictionary];
    if (task.title === "Ngữ pháp") {
      const topic = task.content.split(";")[0];
      const article = grammarTopic[topic];
      if (article) return [["British Council · " + topic, british + "grammar/english-grammar-reference/" + article, "Đọc giải thích và đối chiếu các cấu trúc trong bài."], refs.grammar];
      if (topic === "Some and any" || topic === "Countable and uncountable nouns") {
        return [["British Council · Countable and uncountable nouns", british + "grammar/a1-a2/nouns-countable-uncountable", "Xem các ví dụ với danh từ và some/any."]];
      }
      return [refs.grammar];
    }
    if (task.title === "Nghe / đọc") {
      return [task.content.startsWith("Chọn 1 bài nghe") ? refs.listening : refs.reading];
    }
    return task.title === "Nói / viết" ? [refs.speaking, refs.writing] : [refs.listening];
  }

  return { forTask };
})();
