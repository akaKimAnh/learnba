window.englishLessons = (() => {
  function records(text) {
    return new Map(text.trim().split("\n").map(line => {
      const [key, ...fields] = line.split("|");
      return [key, fields];
    }));
  }

  const vocabulary = records(
    `role|vai trò|My role is to collect requirements.
task|nhiệm vụ|My first task is to review the order form.
team|nhóm|I work with a small team.
project|dự án|Our project helps customers track orders.
skill|kỹ năng|Listening is an important skill for a BA.
customer|khách hàng|The customer wants to change the address.
user|người dùng|A user can reset their password.
need|nhu cầu; cần|We need a clear list of requirements.
goal|mục tiêu|Our goal is to reduce waiting time.
problem|vấn đề|The main problem is late delivery.
plan|kế hoạch; lên kế hoạch|We plan the work on Monday.
build|xây dựng|The developers build the feature.
test|kiểm tra; bài kiểm tra|We test the checkout before release.
release|phát hành|The team will release the update on Friday.
review|xem xét|Please review the requirements today.
meeting|cuộc họp|The meeting starts at nine.
sprint|chu kỳ làm việc ngắn|We have one goal for this sprint.
change|thay đổi|The customer requests a change.
feedback|phản hồi|We collect feedback after the demo.
value|giá trị|This feature gives users more value.
scope|phạm vi|Online payment is in scope.
target|mục tiêu cụ thể|Our target is 20 fewer calls per week.
result|kết quả|The result is shown on the dashboard.
issue|vấn đề cần xử lý|There is an issue with the order list.
success|thành công|We measure success by delivery time.
ask|hỏi|I ask the warehouse team about delays.
explain|giải thích|Can you explain this step?
confirm|xác nhận|Please confirm the new delivery date.
clarify|làm rõ|We need to clarify the refund rule.
answer|trả lời; câu trả lời|Can you answer the last question?
cause|nguyên nhân; gây ra|What is the cause of the delay?
reason|lý do|Please record the reason for cancellation.
delay|sự chậm trễ; trì hoãn|The delay lasted two hours.
solve|giải quyết|We can solve the problem together.
improve|cải thiện|The new screen will improve the workflow.
discuss|thảo luận|Let's discuss the order process.
agree|đồng ý|The team agrees on the next step.
note|ghi chú; ghi lại|Please note the delivery exception.
decision|quyết định|We wrote down the decision.
action|hành động|The next action is to check the data.
feature|tính năng|The new feature shows order status.
function|chức năng|This function calculates the total.
speed|tốc độ|We measure the speed of the system.
security|bảo mật|Security is important for customer data.
quality|chất lượng|QA checks the quality of the release.
priority|mức ưu tiên|Fixing checkout is our top priority.
urgent|khẩn cấp|The payment problem is urgent.
important|quan trọng|A clear error message is important.
optional|tùy chọn|The note field is optional.
deadline|hạn chót|The deadline is Friday afternoon.
start|bắt đầu|The process starts when a customer places an order.
end|kết thúc|The process ends after delivery.
step|bước|The next step is to confirm the address.
event|sự kiện|A payment event changes the order status.
flow|luồng|This diagram shows the checkout flow.
person|người|Only one person can approve the change.
department|phòng ban|The sales department receives the report.
process|quy trình|We mapped the current process.
handover|sự bàn giao|The handover takes place at four.
responsibility|trách nhiệm|Checking stock is the warehouse team's responsibility.
order|đơn hàng; đặt hàng|The customer places an order online.
product|sản phẩm|We show the product name and price.
cart|giỏ hàng|Add the product to your cart.
payment|thanh toán|The system confirms payment by email.
delivery|giao hàng|The customer can choose a delivery date.
cancel|hủy|You can cancel a pending order.
return|trả lại; việc trả hàng|The customer wants to return the product.
error|lỗi|The screen shows an error message.
option|lựa chọn|Cash on delivery is an option.
condition|điều kiện|Check this condition before you save the order.
compare|so sánh|We compare the old and new process.
check|kiểm tra|Please check the order number.
difference|sự khác biệt|What is the difference between these two screens?
benefit|lợi ích|A key benefit is shorter waiting time.
risk|rủi ro|Late feedback is a risk.`
  );

  const grammar = records(
    `Present simple|Dùng hiện tại đơn cho thói quen và sự thật. Với I/you/we/they dùng động từ nguyên mẫu. Với he/she/it, thường thêm -s hoặc -es.|I review orders every morning. She checks the reports on Fridays.|Điền: Our BA ___ (review) the requirements every week.|reviews. Chủ ngữ Our BA là ngôi thứ ba số ít.
Present simple: questions|Đặt Do trước I/you/we/they, đặt Does trước he/she/it, rồi dùng động từ nguyên mẫu. Mẫu WH: What/When/How + do/does + chủ ngữ + động từ?|Do you work with the sales team? When does the shop close?|Đổi thành câu hỏi với When: The team reviews orders on Friday.|When does the team review orders?
Past simple|Dùng quá khứ đơn cho việc đã kết thúc ở một thời điểm quá khứ. Động từ có quy tắc thêm -ed, động từ bất quy tắc có dạng riêng.|We tested the form yesterday. The team found two errors last week.|Điền: The team ___ (find) a payment issue yesterday.|found. Yesterday chỉ thời điểm đã kết thúc.
Past simple: negatives|Dùng did not hoặc didn't + động từ nguyên mẫu. Riêng be dùng was not hoặc were not.|The system didn't send an email. The reports weren't ready.|Đổi sang phủ định: We changed the delivery date yesterday.|We didn't change the delivery date yesterday.
Present continuous|Dùng am/is/are + động từ-ing cho hành động đang diễn ra hoặc tạm thời.|I am checking the order now. They are testing the new dashboard this week.|Điền: The developers ___ (fix) the issue right now.|are fixing.
Adverbs of frequency|Always, usually, often, sometimes, never thường đứng trước động từ thường và sau động từ be.|I usually check the backlog before the meeting. The report is often late.|Đặt often đúng chỗ: The team reviews requests after lunch.|The team often reviews requests after lunch.
Countable and uncountable nouns|Danh từ đếm được có số ít hoặc số nhiều. Danh từ không đếm được như information và feedback không dùng a/an trực tiếp. Dùng many với số nhiều, much với không đếm được.|We received three requests and some feedback.|Chọn: We need more information hay more informations?|We need more information.
Some and any|Dùng some trong câu khẳng định, any trong phần lớn câu hỏi và phủ định. Có thể dùng some khi mời hoặc xin lịch sự.|We have some new orders. Do you have any questions? Could you give me some feedback?|Điền: There aren't ___ changes to the plan today.|any.
Comparatives|So sánh hơn dùng tính từ ngắn + -er, hoặc more + tính từ dài, rồi dùng than. Good đổi thành better.|The new screen is faster than the old one. This report is more detailed than the first report.|Viết lại với than: The new process takes two days. The old process takes four days.|The new process is faster than the old process.
Superlatives|Dùng the + tính từ ngắn-est hoặc the most + tính từ dài để so sánh cao nhất trong nhóm. Good đổi thành best.|This is the fastest way to check an order. It is the most important task today.|Điền: This is the ___ (easy) way to collect feedback.|easiest.
Can and could|Can diễn tả khả năng hiện tại hoặc yêu cầu trực tiếp. Could dùng cho khả năng chung trong quá khứ hoặc lời yêu cầu lịch sự. Sau cả hai là động từ nguyên mẫu.|I can write SQL queries. Could you confirm the order number?|Hỏi lịch sự nhờ khách giải thích vấn đề bằng could.|Could you explain the issue, please?
Have to and must|Have to và must diễn tả nghĩa vụ. Don't have to nghĩa là không bắt buộc; mustn't nghĩa là không được phép.|You must enter an order number. You don't have to add a note.|Chọn cấu trúc cho chính sách cấm người dùng xem đơn của người khác.|Users mustn't view other customers' orders.
Going to|Dùng am/is/are going to + động từ nguyên mẫu cho kế hoạch đã hình thành hoặc dự đoán có dấu hiệu.|We are going to test the new form tomorrow.|Viết câu về kế hoạch review backlog vào thứ Sáu với going to.|We are going to review the backlog on Friday.
Will|Dùng will + động từ nguyên mẫu cho dự đoán, lời hứa hoặc quyết định ngay lúc nói.|I will send the notes after the meeting. I think the new flow will save time.|Viết lời hứa gửi báo cáo trước 5 giờ.|I will send the report before five.
Prepositions of time|Dùng at cho giờ, on cho ngày hoặc ngày tháng, in cho tháng, năm hoặc khoảng dài.|The meeting is at nine on Monday. We will release the update in March.|Điền: The demo starts ___ 10 a.m. ___ Friday ___ March.|at 10 a.m., on Friday, in March.
Present perfect|Dùng have/has + quá khứ phân từ cho kết quả liên quan hiện tại hoặc trải nghiệm không nêu thời điểm quá khứ đã kết thúc.|We have fixed the issue, so checkout works now. She has already reviewed the file.|Điền: The team ___ (complete) three tests so far.|has completed.
Past simple vs present perfect|Dùng quá khứ đơn khi nêu thời điểm đã kết thúc. Dùng hiện tại hoàn thành khi nói kết quả tính đến hiện tại mà không nêu mốc đã kết thúc.|I updated the story yesterday. I have updated the story, so you can review it now.|Chọn thì: We ___ (finish) the UAT last Friday. We ___ (finish) most tests so far.|finished, have finished.
First conditional|Dùng If + hiện tại đơn, will + động từ nguyên mẫu để diễn tả điều kiện tương lai có thể xảy ra.|If the payment fails, the system will show an error.|Hoàn thành: If the user enters a negative number, the form ___ (show) an error.|will show.`
  );

  const passages = records(
    `Giới thiệu bản thân|My name is Linh. I work with a small team that is building an online shop. My role is to talk to users and write clear requirements. This week, my main task is to learn how customers check their orders. I want to improve my English so I can explain my work in meetings.|What is Linh's role? What is her main task this week?|She talks to users and writes requirements. She is learning how customers check their orders.|Giới thiệu tên, nhóm, một nhiệm vụ và một kỹ năng bạn muốn cải thiện.|My name is Minh. I work with the sales team. I review order forms. I want to improve my speaking skills.
Mô tả công việc BA|Every Monday, our business analyst meets the support team. They explain recent customer issues. The analyst asks for examples, writes down the main needs and checks the notes with the team. Then the product owner uses the notes to decide what to work on next.|Who meets on Monday? What happens after the analyst writes the notes?|The analyst meets the support team. The analyst checks the notes, then the product owner uses them to decide priorities.|Mô tả ba việc một BA làm trong một buổi trao đổi.|I ask for an example, record the main need and confirm the next step.
Hỏi thông tin khách hàng|Hello, I'm reviewing the delivery process. Could you tell me when you placed your order? What did you see after payment? Did you receive a message from the shop? Thank you. I will check the order number and get back to you this afternoon.|What three points does the speaker ask about? When will they reply?|They ask when the order was placed, what appeared after payment and whether the shop sent a message. They will reply this afternoon.|Đóng vai BA, hỏi khách ba câu mở hoặc lịch sự về lần đặt hàng gần nhất.|When did you place your order? What did you see next? Could you explain what went wrong?
Mô tả quy trình|First, a customer adds a product to the cart. Then they check the address and choose a payment method. The system creates the order after the customer confirms. Finally, the warehouse packs the products and updates the delivery status. The customer can follow the order online.|When does the system create the order? Who packs the products?|After the customer confirms. The warehouse team packs them.|Mô tả bốn bước đặt hàng bằng first, then và finally.|First, open the cart. Then enter your address and choose a payment method. Finally, confirm the order.
Xác nhận yêu cầu|Could we confirm the cancellation rule? A customer can cancel an order before the warehouse packs it. After packing, the customer needs to contact support. The system should show the reason if the cancel button is not available. Please confirm that this matches your process.|When can a customer cancel? What should the system show after packing?|Before packing. It should show why cancellation is unavailable.|Viết tin nhắn xác nhận một quy tắc và hỏi người đọc có đồng ý không.|Could you confirm this rule? Customers can cancel pending orders only. Does that match your process?
Mô tả chức năng|The order page shows the order number, status and delivery address. Customers can filter their orders by date. The screen must show a clear message if no orders match the filter. It should keep the selected filter when the customer returns to the list.|What information is shown? What must happen when there are no matches?|Order number, status and delivery address. The screen must show a clear message.|Mô tả ba hành vi của màn hình chi tiết đơn với can, must và should.|Customers can see their order status. The page must hide other customers' orders. It should show the last update time.
Trao đổi trong sprint|Our sprint goal is to help users track deliveries. On Monday, the team will review the design. We plan to test the new screen on Wednesday. If the shipping data is not ready, we can test with sample orders. At the review, we will show the results and ask for feedback.|What is the sprint goal? What will the team do if the data is not ready?|Help users track deliveries. They will test with sample orders.|Nói về mục tiêu Sprint, kế hoạch và một phương án nếu bị chặn.|We will build the order list this sprint. If live data is late, we will use sample orders for testing.
Mô tả giao diện|There is a search box at the top of the page. There are two filters under it, one for date and one for status. The results are in a table. Each row has an order number and a link to the order details. On mobile, the filters appear above the cards.|Where is the search box? What two filters are available?|At the top. Date and status.|Mô tả giao diện bạn đang dùng bằng there is và there are.|There is a menu at the top. There are three tabs. There is a date filter on the checklist page.
Giải thích dữ liệu|The shop received 120 orders in April and 150 in May. May had 30 more orders than April. Late deliveries fell from 12 to 9. The delivery rate improved even though there were more orders. We will check if the same pattern continues next month.|How many more orders were there in May? What happened to late deliveries?|There were 30 more orders. Late deliveries fell from 12 to 9.|Tóm tắt hai số liệu rồi dùng một câu so sánh.|We handled 150 orders in May. We handled 120 in April. May had 30 more orders than April.
Giải thích lỗi hệ thống|Yesterday, a customer paid for an order, but the page showed the wrong status. We checked the order number and found the payment record. The page had not updated after the payment. The team fixed the problem and tested two new orders.|What went wrong? How did the team check the fix?|The page showed the wrong status after payment. The team tested two new orders.|Tường thuật một lỗi, bước kiểm tra và kết quả bằng quá khứ đơn.|The form failed after payment. We checked the log and found a missing status update. The team fixed it and ran two tests.
Thuyết trình shop online|Today I will present a project for an online shop. First, I will explain why customers asked support about delivery. Next, I will show the new order page and its requirements. Finally, I will explain how we would measure success after release.|What problem will the speaker explain? What comes after the new order page?|Customers asked support about delivery. The speaker will explain how success would be measured.|Thuyết trình ngắn về case shop theo thứ tự vấn đề, giải pháp và đo lường.|First, customers could not see their delivery status. Next, I designed a tracking page. Finally, I would track the number of support requests.
Phỏng vấn stakeholder trang trại|How do you record the eggs after collection? What happens when an egg is broken? Who checks the total at the end of the day? Could you show me a recent record? I want to understand the current process before we discuss a new screen.|What does the speaker want to see? Why do they ask these questions?|They want to see a recent record. They want to understand the current process.|Viết bốn câu hỏi mở cho người thu gom, có một câu hỏi về ngoại lệ.|How do you count eggs by shift? What happens if a record is missing? Who can correct a count? How do you record broken eggs?
Giải thích giải pháp|The new form helps workers record eggs by flock and shift. If a worker enters a negative number, the system will show an error. If the same record already exists, the system will ask the worker to check it. The daily report will show the totals after each successful save.|What happens when a number is negative? When does the report update?|The system shows an error. The report updates after a successful save.|Dùng hai câu If để giải thích điều kiện và phản hồi của form.|If the flock is inactive, the app will block a new record. If the entry is valid, it will show the updated total.
Thuyết trình portfolio|I chose the farm project because daily reports took too long to prepare. I mapped the current process and designed a form for recording production. As a result, the proposed workflow has fewer manual steps. In the next phase, I would test it with the farm team.|Why did the speaker choose the project? What would they do next?|Daily reports took too long. They would test the workflow with the farm team.|Trình bày case portfolio, dùng because và as a result cho nguyên nhân và kết quả.|I chose this project because the farm used paper records. I designed a digital form. As a result, the proposed process has one place to enter data.
Phỏng vấn xin việc|In my portfolio project, customers could not see their order status. My task was to clarify what the order page should show. I mapped the current process, discussed the rules and wrote acceptance criteria. The final case study included both successful and failed scenarios.|What was the candidate's task? What did the final case study include?|Clarify what the order page should show. It included successful and failed scenarios.|Trả lời “Tell me about a project” bằng bốn câu STAR, nêu rõ nếu là dự án mô phỏng.|In my practice project, users often asked about delivery. I needed to clarify tracking requirements. I mapped the process and wrote three acceptance criteria. The prototype showed the order status and update time.`
  );

  return { vocabulary, grammar, passages };
})();
