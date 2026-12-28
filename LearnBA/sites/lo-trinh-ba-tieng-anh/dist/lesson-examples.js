window.lessonExamples = new Map([
  ["SELECT, WHERE, ORDER BY", ["SQL chạy thử", "Tạo 3 dòng dữ liệu ngay trong truy vấn. Kết quả giữ đơn 1 với tổng 120.000đ.",
`WITH orders(id, status, total) AS (
  VALUES (1, 'pending', 120000), (2, 'paid', 200000), (3, 'pending', 50000)
)
SELECT id, status, total
FROM orders
WHERE status = 'pending' AND total >= 100000
ORDER BY total DESC, id;`]],
  ["JOIN", ["SQL chạy thử", "Giữ cả ba dòng kết quả: đơn 1 có hai lần thanh toán và đơn 2 xuất hiện với payment_status NULL.",
`WITH orders(id) AS (VALUES (1), (2)),
payments(order_id, status) AS (VALUES (1, 'failed'), (1, 'paid'))
SELECT o.id, p.status AS payment_status
FROM orders AS o
LEFT JOIN payments AS p ON p.order_id = o.id
ORDER BY o.id, p.status;`]],
  ["GROUP BY, HAVING", ["SQL chạy thử", "WHERE giữ các đơn đã trả tiền. Sau khi nhóm theo khách, HAVING chỉ giữ A với 2 đơn.",
`WITH orders(customer_id, status) AS (
  VALUES ('A', 'paid'), ('A', 'paid'), ('A', 'pending'), ('B', 'paid')
)
SELECT customer_id, COUNT(*) AS paid_count
FROM orders
WHERE status = 'paid'
GROUP BY customer_id
HAVING COUNT(*) >= 2;`]],
  ["NULL và kiểm tra dữ liệu", ["SQL chạy thử", "Kết quả chỉ có đơn 1. Đơn 2 chưa thanh toán nên thiếu paid_at không vi phạm quy tắc này.",
`WITH orders(id, status, paid_at) AS (
  VALUES (1, 'paid', NULL::date),
         (2, 'pending', NULL::date),
         (3, 'paid', DATE '2027-01-28')
)
SELECT id
FROM orders
WHERE status = 'paid' AND paid_at IS NULL;`]],
  ["SQL báo cáo sản lượng", ["SQL chạy thử", "Hai ca cùng ngày cho ra 180 trứng đạt, 5 trứng vỡ và 2,7% trứng vỡ.",
`WITH egg_records(record_date, good_eggs, broken_eggs) AS (
  VALUES (DATE '2027-03-11', 100, 3), (DATE '2027-03-11', 80, 2)
)
SELECT record_date,
       SUM(good_eggs) AS good_total,
       SUM(broken_eggs) AS broken_total,
       ROUND(100.0 * SUM(broken_eggs)
         / NULLIF(SUM(good_eggs + broken_eggs), 0), 1) AS broken_pct
FROM egg_records
GROUP BY record_date
ORDER BY record_date;`]],
  ["JSON request/response", ["Body yêu cầu mẫu", "Thử thay quantity bằng 0, rồi mô tả mã lỗi và thông báo mà API nên trả theo hợp đồng dự án.",
`{
  "items": [
    { "productId": 15, "quantity": 2 }
  ],
  "shippingAddressId": 7
}`]],
  ["Acceptance criteria Given When Then", ["Kịch bản Gherkin mẫu", "Kiểm tra cả trạng thái hiển thị cho khách lẫn tín hiệu kho nhận được. Viết thêm kịch bản từ chối khi đơn đã Đang giao.",
`Scenario: Customer cancels a pending order
  Given customer A owns order 42
  And order 42 is pending confirmation
  When customer A confirms the cancellation
  Then order 42 is shown as cancelled
  And the warehouse sees the order as cancelled`]]
]);
