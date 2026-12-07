// 100 matched Vietnamese work/office/ERP/Excel/SQL Q&A pairs for Gemini AI Mask mode
window.MASK_QA_PAIRS = [
  {
    q: "Kiểm tra lại dữ liệu giúp tôi, bổ sung dữ liệu tốt hơn.",
    a: {
      lead: "Tóm tắt:",
      body: "Mình đã rà soát cấu trúc tập dữ liệu bạn mô tả. Các trường cơ bản đã đủ, nhưng cần chuẩn hóa lại định dạng ngày tháng và bổ sung cột phân loại để lọc báo cáo chính xác hơn.",
      bullets: [
        ["Trường cần bổ sung:", "Mã nhóm chính, trạng thái xử lý và mốc giờ cập nhật gần nhất."],
        ["Rà soát lỗi nhập:", "Loại bỏ khoảng trắng thừa ở đầu/cuối chuỗi để tránh sai lệch khi ghép bảng."],
      ],
    },
  },
  {
    q: "Bạn có biết cấu trúc các mã hàng trên hệ thống ERP không?",
    a: {
      lead: "Tóm tắt:",
      body: "Mình nắm rõ quy ước phân nhóm ngành hàng và cấu trúc mã hóa chung trên ERP bán lẻ, nhưng mình không có quyền truy cập trực tiếp vào danh sách tồn kho hay mã SKU nội bộ tại đơn vị của bạn.",
      bullets: [
        ["Tiền tố mã hàng:", "Thường đại diện cho ngành hàng chính, thương hiệu và dòng sản phẩm."],
        ["Hậu tố phân biến thể:", "Phân biệt dung lượng, màu sắc hoặc mã lô nhập theo từng đợt."],
      ],
    },
  },
  {
    q: "Công thức VLOOKUP báo lỗi #N/A dù mình thấy mã hàng vẫn có trong bảng kia là sao?",
    a: {
      lead: "Nguyên nhân phổ biến:",
      body: "Lỗi #N/A khi mắt thường vẫn thấy dữ liệu khớp thường do sai khác kiểu dữ liệu (số và văn bản) hoặc có dấu cách ẩn ở cuối ô.",
      bullets: [
        ["Xử lý nhanh:", "Dùng TRIM() để cắt khoảng trắng thừa và kiểm tra lại định dạng Number/Text của cả 2 cột."],
        ["Khuyên dùng:", "Chuyển sang XLOOKUP hoặc thêm hàm IFERROR(..., \"Chưa có mã\") để bảng gọn hơn."],
      ],
    },
  },
  {
    q: "Chỉ mình cách gom tổng doanh thu theo từng ngày trong Excel nhanh nhất.",
    a: {
      lead: "Cách làm nhanh:",
      body: "Bạn nên dùng Pivot Table thay vì viết công thức thủ công, vừa nhanh vừa tránh sai sót khi số dòng dữ liệu tăng lên.",
      bullets: [
        ["Bước 1:", "Bôi đen bảng dữ liệu -> Insert -> PivotTable -> kéo cột Ngày vào Rows, Doanh thu vào Values."],
        ["Bước 2:", "Nếu muốn giữ công thức cố định, dùng hàm SUMIFS(cột_doanh_thu, cột_ngày, ô_ngày)."],
      ],
    },
  },
  {
    q: "Database báo lỗi timeout khi xuất báo cáo tháng, nên kiểm tra gì trước?",
    a: {
      lead: "Kết quả kiểm tra đề xuất:",
      body: "Lỗi timeout khi xuất báo cáo dài thường xảy ra do truy vấn quét toàn bộ bảng (full table scan) mà không có chỉ mục trên cột thời gian.",
      bullets: [
        ["Kiểm tra Index:", "Đảm bảo cột created_at hoặc order_date đã được đánh chỉ mục."],
        ["Chia nhỏ truy vấn:", "Thử xuất theo từng tuần hoặc giới hạn đúng các cột cần thiết thay vì SELECT *."],
      ],
    },
  },
  {
    q: "Viết giúp mình câu SQL lấy top 10 sản phẩm bán chạy nhất trong tháng này.",
    a: {
      lead: "Gợi ý truy vấn SQL:",
      body: "Bạn dùng GROUP BY theo mã sản phẩm kết hợp SUM(so_luong) và sắp xếp giảm dần theo tổng bán ra trong khoảng ngày của tháng hiện tại.",
      bullets: [
        ["Điều kiện lọc:", "WHERE order_date >= DATE_TRUNC('month', CURRENT_DATE) AND status = 'completed'."],
        ["Sắp xếp & giới hạn:", "GROUP BY product_code ORDER BY SUM(qty) DESC LIMIT 10."],
      ],
    },
  },
  {
    q: "Làm sao lọc bỏ các dòng bị trùng mã hóa đơn trong Google Sheets?",
    a: {
      lead: "Hướng dẫn nhanh:",
      body: "Google Sheets có sẵn công cụ xóa trùng trực tiếp mà không cần viết công thức phức tạp.",
      bullets: [
        ["Cách trực tiếp:", "Chọn toàn bộ bảng -> Dữ liệu (Data) -> Dọn dẹp dữ liệu -> Xóa bản sao trùng lặp -> chỉ tick cột Mã hóa đơn."],
        ["Giữ lại bảng gốc:", "Dùng hàm =UNIQUE(A2:E1000) sang một sheet mới để an toàn."],
      ],
    },
  },
  {
    q: "Cách tính tỷ lệ tăng trưởng doanh số so với tháng trước trong báo cáo?",
    a: {
      lead: "Công thức chuẩn:",
      body: "Tỷ lệ tăng trưởng được tính bằng (Doanh số tháng này - Doanh số tháng trước) / Doanh số tháng trước, sau đó định dạng ô sang kiểu Phần trăm (%).",
      bullets: [
        ["Chống lỗi chia 0:", "Bọc thêm =IFERROR((B2-A2)/A2, 0) phòng trường hợp tháng trước chưa phát sinh số liệu."],
        ["Trình bày:", "Nên ghi kèm số chênh lệch tuyệt đối để người đọc dễ hình dung quy mô."],
      ],
    },
  },
  {
    q: "Tồn kho thực tế và tồn kho trên phần mềm hay bị lệch, quy trình đối soát chuẩn là gì?",
    a: {
      lead: "Quy trình đối soát 3 bước:",
      body: "Lệch tồn kho thường xuất phát từ phiếu xuất/nhập chưa duyệt kịp thời hoặc quét nhầm biến thể màu/dung lượng khi kiểm kê.",
      bullets: [
        ["Chốt phiếu treo:", "Kiểm tra toàn bộ đơn hàng đang ở trạng thái chờ giao hoặc chờ nhập trả trước khi chốt sổ."],
        ["Kiểm chéo theo nhóm:", "Ưu tiên đếm lại các mã có vòng quay cao và mã giá trị lớn trước."],
      ],
    },
  },
  {
    q: "Viết giúp mình một email ngắn gửi đồng nghiệp xin cập nhật file báo cáo tồn kho chiều nay.",
    a: {
      lead: "Mẫu email ngắn gọn:",
      body: "Tiêu đề: [Cập nhật] Báo cáo tồn kho chiều nay. Chào bạn, bạn giúp mình cập nhật số liệu tồn kho mới nhất vào file chung trước 16h30 chiều nay để mình kịp tổng hợp báo cáo ngày nhé. Cảm ơn bạn nhiều!",
    },
  },
  {
    q: "So sánh XLOOKUP và VLOOKUP, cái nào ít lỗi hơn khi thêm cột mới?",
    a: {
      lead: "Đánh giá nhanh:",
      body: "XLOOKUP ổn định hơn rõ rệt vì không phụ thuộc vào chỉ số thứ tự cột (col_index_num) cố định như VLOOKUP.",
      bullets: [
        ["Ưu điểm XLOOKUP:", "Thêm/xóa cột ở giữa bảng không làm lệch kết quả và cho phép tra cứu ngược từ phải sang trái."],
        ["Lưu ý tương thích:", "Nếu đồng nghiệp còn dùng Excel 2016 cũ thì nên ưu tiên INDEX + MATCH."],
      ],
    },
  },
  {
    q: "File CSV xuất từ hệ thống mở bằng Excel bị lỗi font tiếng Việt, sửa sao cho nhanh?",
    a: {
      lead: "Cách xử lý chuẩn:",
      body: "Lỗi này do Excel mặc định mở file CSV không có BOM theo bảng mã ANSI thay vì UTF-8.",
      bullets: [
        ["Cách 1 (Excel):", "Mở file trống -> Data -> From Text/CSV -> chọn File Origin là '65001: Unicode (UTF-8)' -> Load."],
        ["Cách 2 (Nhanh):", "Mở file CSV bằng Notepad -> Save As -> đổi Encoding sang UTF-8 with BOM rồi mở lại."],
      ],
    },
  },
  {
    q: "Giúp mình tóm tắt các chỉ số KPI quan trọng cần có trong bảng theo dõi bán hàng tuần.",
    a: {
      lead: "Các chỉ số cốt lõi:",
      body: "Một bảng KPI tuần gọn gàng chỉ nên giữ 4–5 chỉ số chính để nhìn vào nắm được ngay tình hình mà không bị rối mắt.",
      bullets: [
        ["Nhóm doanh thu:", "Tổng doanh thu thuần, % đạt chỉ tiêu tuần và giá trị trung bình mỗi đơn (AOV)."],
        ["Nhóm vận hành:", "Tỷ lệ chuyển đổi khách vào mua, tỷ lệ hủy/đổi trả và số lượng tồn kho cận ngưỡng."],
      ],
    },
  },
  {
    q: "Làm sao tách họ và tên thành 2 cột riêng trong Excel mà không mất tên đệm?",
    a: {
      lead: "Cách tách chuẩn tiếng Việt:",
      body: "Bạn dùng công thức tìm vị trí dấu cách cuối cùng để tách đúng phần Tên riêng, phần còn lại giữ nguyên làm Họ & tên đệm.",
      bullets: [
        ["Mẹo nhanh không cần công thức:", "Gõ mẫu 2 dòng đầu ở cột mới rồi nhấn Ctrl + E (Flash Fill), Excel sẽ tự tách hết phần còn lại."],
        ["Kiểm tra lại:", "Nhớ chạy TRIM() trước để tránh lỗi dư dấu cách cuối tên."],
      ],
    },
  },
  {
    q: "Khi ghép dữ liệu từ 2 bảng báo cáo khác nhau, cần kiểm tra khóa chung gì?",
    a: {
      lead: "Lưu ý khi ghép bảng:",
      body: "Khóa chung (Join Key) bắt buộc phải có tính duy nhất ở ít nhất một bảng để tránh hiện tượng nhân bản dòng làm đội tổng doanh số.",
      bullets: [
        ["Kiểm tra định dạng:", "Đảm bảo mã đơn/mã SKU ở cả 2 bảng có cùng độ dài và không bị mất số 0 ở đầu."],
        ["Kiểm tra tổng đối chiếu:", "So sánh tổng tiền trước và sau khi ghép để chắc chắn không bị nhảy số."],
      ],
    },
  },
  {
    q: "Tại sao Excel tự bỏ số 0 ở đầu mã sản phẩm hoặc số điện thoại khi dán vào?",
    a: {
      lead: "Giải thích & cách khắc phục:",
      body: "Excel mặc định hiểu chuỗi toàn chữ số là kiểu Number nên tự động cắt bỏ các số 0 đứng đầu.",
      bullets: [
        ["Trước khi dán:", "Đổi định dạng cột sang Text (Văn bản) hoặc gõ dấu nháy đơn (') trước số."],
        ["Nếu lỡ mất số 0:", "Dùng hàm =TEXT(A2, \"0000000000\") để khôi phục đúng số chữ số mong muốn."],
      ],
    },
  },
  {
    q: "Viết giúp mình hàm COUNTIFS đếm số đơn hàng hoàn thành trong ngày hôm nay.",
    a: {
      lead: "Công thức gợi ý:",
      body: "Dùng =COUNTIFS(C:C, \"Hoàn thành\", B:B, TODAY()) trong đó cột C là trạng thái đơn và cột B là ngày tạo đơn.",
      bullets: [
        ["Lưu ý cột ngày:", "Nếu cột B chứa cả giờ phút (timestamp), đổi điều kiện thành \">=\"&TODAY() và \"<\"&(TODAY()+1)."],
      ],
    },
  },
  {
    q: "Cần chuẩn bị những gì trước buổi họp tổng kết số liệu cuối tuần?",
    a: {
      lead: "Checklist 3 điểm nhanh:",
      body: "Chuẩn bị ngắn gọn theo cấu trúc Kết quả đạt được -> Điểm nghẽn -> Hành động tuần tới sẽ giúp buổi họp đi thẳng vào trọng tâm.",
      bullets: [
        ["Số liệu chốt:", "Tổng doanh thu thực đạt so với mục tiêu và top 3 nhóm hàng tăng/giảm mạnh nhất."],
        ["Vấn đề tồn đọng:", "Liệt kê rõ lý do (thiếu hàng, chậm giao, lỗi hệ thống) kèm phương án xử lý đề xuất."],
      ],
    },
  },
  {
    q: "JSON báo lỗi Unexpected token ở dòng 14 thường do đâu?",
    a: {
      lead: "Lỗi cú pháp JSON hay gặp:",
      body: "Thường do thừa dấu phẩy cuối cùng (trailing comma) trước dấu đóng ngoặc } hoặc ], hoặc quên dấu ngoặc kép bao quanh tên key.",
      bullets: [
        ["Cách rà nhanh:", "Kiểm tra dòng 13 ngay phía trên dòng báo lỗi — 80% trường hợp lỗi thiếu dấu phẩy nằm ở dòng trước đó."],
        ["Lưu ý chuỗi:", "Trong JSON chuẩn không dùng dấu nháy đơn (') mà bắt buộc dùng nháy kép (\")."],
      ],
    },
  },
  {
    q: "Làm sao định dạng màu tự động cho các ô tồn kho dưới 5 sản phẩm trong Excel?",
    a: {
      lead: "Dùng Conditional Formatting:",
      body: "Bôi đen cột Tồn kho -> Home -> Conditional Formatting -> Highlight Cells Rules -> Less Than -> nhập số 5 -> chọn tô nền đỏ nhạt.",
      bullets: [
        ["Bỏ qua ô trống:", "Thêm quy tắc riêng cho ô rỗng (Blanks) không tô màu để tránh bôi đỏ nhầm các dòng chưa nhập."],
      ],
    },
  },
  {
    q: "Mình muốn khóa công thức ở vài cột trong Excel nhưng vẫn cho đồng nghiệp nhập liệu cột khác.",
    a: {
      lead: "Cách phân quyền ô nhập:",
      body: "Mặc định mọi ô trong Excel đều đang bật trạng thái Locked, nên bạn cần mở khóa riêng vùng cho phép nhập trước khi bật Protect Sheet.",
      bullets: [
        ["Bước 1:", "Chọn các cột cho phép nhập -> nhấn Ctrl + 1 -> tab Protection -> bỏ tick Locked."],
        ["Bước 2:", "Vào tab Review -> Protect Sheet -> đặt mật khẩu ngắn -> OK."],
      ],
    },
  },
  {
    q: "Cách tính tồn kho an toàn (Safety Stock) cơ bản cho cửa hàng bán lẻ?",
    a: {
      lead: "Công thức thực tế dễ áp dụng:",
      body: "Tồn kho an toàn cơ bản = (Lượng bán tối đa/ngày × Thời gian giao hàng tối đa) - (Lượng bán trung bình/ngày × Thời gian giao hàng trung bình).",
      bullets: [
        ["Mẹo áp dụng nhanh:", "Với hàng bán ổn định, có thể giữ mức đệm bằng 3–5 ngày bán trung bình để tránh đứt hàng cuối tuần."],
      ],
    },
  },
  {
    q: "Giúp mình viết câu SQL tìm các đơn hàng bị trùng mã khách và cùng số tiền trong 5 phút.",
    a: {
      lead: "Ý tưởng truy vấn:",
      body: "Dùng hàm cửa sổ LAG() sắp xếp theo thời gian đặt hàng của từng khách để tính khoảng cách giữa 2 đơn liên tiếp.",
      bullets: [
        ["Cấu trúc chính:", "LAG(created_at) OVER (PARTITION BY customer_id, total_amount ORDER BY created_at)."],
        ["Lọc kết quả:", "Giữ lại các dòng có hiệu thời gian <= 5 phút để kiểm tra nguy cơ bấm đặt đúp."],
      ],
    },
  },
  {
    q: "Tại sao file Excel có 5.000 dòng mà nặng tới 25MB, làm sao giảm dung lượng?",
    a: {
      lead: "Nguyên nhân phình dung lượng:",
      body: "Thường do định dạng màu/khung bị kéo dài tới tận dòng 1.048.576 hoặc có ảnh nền/Pivot Cache cũ không dùng tới.",
      bullets: [
        ["Cách giảm nhanh:", "Xóa toàn bộ các dòng/cột trống phía ngoài vùng dữ liệu thật rồi bấm Save."],
        ["Tối ưu thêm:", "Lưu lại sang định dạng .xlsb (Excel Binary) có thể giảm dung lượng xuống còn 1/3."],
      ],
    },
  },
  {
    q: "Cách dùng hàm SUMPRODUCT để tính tổng tiền mà không cần tạo thêm cột Thành tiền?",
    a: {
      lead: "Cú pháp siêu gọn:",
      body: "Gõ =SUMPRODUCT(B2:B100, C2:C100) với cột B là Số lượng và cột C là Đơn giá — Excel sẽ tự nhân từng dòng rồi cộng tổng lại.",
      bullets: [
        ["Lưu ý:", "Hai vùng dữ liệu phải có đúng số dòng bằng nhau và không chứa chữ trong ô số."],
      ],
    },
  },
  {
    q: "Nên đặt quy ước đặt tên file báo cáo thế nào để tìm lại sau vài tháng không bị loạn?",
    a: {
      lead: "Quy ước chuẩn dễ sắp xếp:",
      body: "Nên đặt ngày theo thứ tự Năm-Tháng-Ngày ở đầu tên file để thư mục luôn tự sắp xếp đúng trình tự thời gian.",
      bullets: [
        ["Mẫu đề xuất:", "2026-12-08_BaoCaoTonKho_CaChieu_v1.xlsx (không dấu, không khoảng trắng)."],
        ["Tránh dùng:", "Không đặt tên kiểu 'final_final_moi_nhat.xlsx' vì rất khó phân biệt bản chốt."],
      ],
    },
  },
  {
    q: "Viết giúp mình thông báo ngắn gửi nhóm nội bộ nhắc chốt số liệu trước 17h.",
    a: {
      lead: "Mẫu tin nhắn nhóm:",
      body: "Chào mọi người, nhờ các bộ phận kiểm tra và cập nhật xong số liệu trong ngày lên bảng tổng hợp trước 17h00 hôm nay để kịp khóa sổ cuối ca nhé. Nếu có mã nào phát sinh lệch nhờ ghi chú trực tiếp ở cột Ghi chú giúp mình. Cảm ơn mọi người!",
    },
  },
  {
    q: "Làm sao chuyển bảng dữ liệu hàng ngang sang cột dọc trong Excel?",
    a: {
      lead: "2 cách chuyển nhanh:",
      body: "Nếu chỉ cần chuyển cố định 1 lần thì dùng Paste Transpose; nếu muốn dữ liệu tự cập nhật theo bảng gốc thì dùng hàm TRANSPOSE().",
      bullets: [
        ["Dán nhanh:", "Copy vùng dữ liệu -> chuột phải ô đích -> Paste Special -> tick Transpose -> OK."],
        ["Dùng công thức:", "Gõ =TRANSPOSE(A1:F5) (hỗ trợ tự tràn mảng trên Excel 365 và Google Sheets)."],
      ],
    },
  },
  {
    q: "Cách kiểm tra nhanh xem 2 danh sách mã hàng có mã nào bên này có mà bên kia thiếu không?",
    a: {
      lead: "Dùng COUNTIF đối chiếu:",
      body: "Ở cột phụ cạnh danh sách A, gõ =IF(COUNTIF(B:B, A2)=0, \"Thiếu ở B\", \"Khớp\") rồi kéo xuống hết danh sách.",
      bullets: [
        ["Đọc kết quả:", "Bật bộ lọc (Filter) chọn riêng giá trị 'Thiếu ở B' là ra ngay danh sách mã chênh lệch."],
      ],
    },
  },
  {
    q: "Sự khác nhau giữa LEFT JOIN và INNER JOIN khi ghép bảng đơn hàng với bảng khách hàng?",
    a: {
      lead: "Phân biệt nhanh:",
      body: "INNER JOIN chỉ giữ lại các đơn hàng có mã khách khớp ở cả 2 bảng, còn LEFT JOIN giữ lại toàn bộ đơn hàng kể cả đơn khách vãng lai chưa có thông tin.",
      bullets: [
        ["Khuyên dùng cho báo cáo doanh số:", "Luôn dùng LEFT JOIN từ bảng Đơn hàng để không bị hụt doanh thu của khách lẻ."],
      ],
    },
  },
  {
    q: "Máy tính ở văn phòng mở Chrome nhiều tab hay bị chậm, có cách nào tối ưu nhanh không?",
    a: {
      lead: "Mẹo giảm RAM cho Chrome:",
      body: "Bật chế độ Memory Saver (Trình tiết kiệm bộ nhớ) trong Cài đặt -> Hiệu suất để Chrome tự giải phóng RAM của các tab ít dùng.",
      bullets: [
        ["Kiểm tra tab nặng:", "Nhấn Shift + Esc trong Chrome để xem tab hoặc tiện ích mở rộng nào đang ngốn CPU/RAM nhất."],
      ],
    },
  },
  {
    q: "Cách tính phần trăm đóng góp của từng nhóm sản phẩm trên tổng doanh thu?",
    a: {
      lead: "Công thức khóa ô tổng:",
      body: "Gõ =B2/$B$10 (nhớ bấm F4 để cố định dấu $ ở ô tổng cộng B10) rồi kéo công thức xuống cho các nhóm hàng bên dưới.",
      bullets: [
        ["Kiểm tra nhanh:", "Tổng các ô phần trăm ở cuối cột phải cộng lại đúng bằng 100%."],
      ],
    },
  },
  {
    q: "Trong Google Sheets làm sao tạo menu thả xuống (Dropdown) cho cột Trạng thái?",
    a: {
      lead: "Tạo Dropdown 10 giây:",
      body: "Bôi đen cột Trạng thái -> Chèn (Insert) -> Trình đơn thả xuống (Dropdown) -> nhập các mục như 'Đang xử lý', 'Hoàn thành', 'Chờ duyệt' kèm màu nhận diện.",
      bullets: [
        ["Lợi ích:", "Chống gõ sai chính tả khiến hàm COUNTIF/SUMIF đếm thiếu dòng."],
      ],
    },
  },
  {
    q: "Giúp mình chia mục tiêu doanh số tháng theo từng tuần hợp lý hơn.",
    a: {
      lead: "Gợi ý phân bổ theo nhịp mua sắm:",
      body: "Thay vì chia đều 25% cho 4 tuần, bạn nên phân bổ theo trọng số thực tế (cuối tuần và kỳ lương thường có sức mua cao hơn 15–20%).",
      bullets: [
        ["Tuần 1 & Tuần 4:", "Thường chiếm khoảng 27–28%/tuần nhờ dịp đầu tháng nhận lương và chốt chỉ tiêu cuối tháng."],
        ["Tuần 2 & Tuần 3:", "Giữ mức 22–23%/tuần, tập trung đẩy các chương trình kích cầu phụ kiện."],
      ],
    },
  },
  {
    q: "Làm sao in bảng Excel rộng nhiều cột gói gọn vừa khít 1 trang giấy ngang?",
    a: {
      lead: "Chỉnh nhanh trước khi in:",
      body: "Vào File -> Print -> đổi Orientation sang Landscape (Ngang) -> ở mục Scaling chọn 'Fit All Columns on One Page'.",
      bullets: [
        ["Lặp tiêu đề trang sau:", "Vào Page Layout -> Print Titles -> chọn dòng tiêu đề ở mục 'Rows to repeat at top'."],
      ],
    },
  },
  {
    q: "API trả về mã lỗi 429 Too Many Requests nghĩa là gì và xử lý thế nào?",
    a: {
      lead: "Giải thích mã 429:",
      body: "Hệ thống gửi quá nhiều yêu cầu vượt quá giới hạn tần suất (rate limit) mà máy chủ cho phép trong một khoảng thời gian ngắn.",
      bullets: [
        ["Cách khắc phục:", "Giãn cách thời gian gọi lại (exponential backoff) hoặc gom nhiều bản ghi thành 1 request hàng loạt (batch)."],
      ],
    },
  },
  {
    q: "Cách viết hàm IF lồng nhau phân loại mức đạt KPI: dưới 80% Chưa đạt, 80-100% Đạt, trên 100% Vượt?",
    a: {
      lead: "Công thức chuẩn:",
      body: "Dùng =IF(A2>=1, \"Vượt\", IF(A2>=0.8, \"Đạt\", \"Chưa đạt\")) nếu ô A2 đang lưu định dạng phần trăm.",
      bullets: [
        ["Cách viết gọn hơn:", "Trên Excel mới/Sheets dùng =IFS(A2>=1,\"Vượt\", A2>=0.8,\"Đạt\", TRUE,\"Chưa đạt\") rất dễ đọc."],
      ],
    },
  },
  {
    q: "Làm sao cố định dòng tiêu đề trên cùng khi cuộn bảng Excel dài hàng nghìn dòng?",
    a: {
      lead: "Bật Freeze Panes:",
      body: "Vào tab View -> Freeze Panes -> chọn 'Freeze Top Row' để khóa dòng 1 luôn hiển thị khi kéo xuống.",
      bullets: [
        ["Khóa nhiều dòng/cột:", "Đặt con trỏ ở ô ngay dưới dòng và bên phải cột muốn khóa -> chọn 'Freeze Panes'."],
      ],
    },
  },
  {
    q: "Dữ liệu ngày tháng nhập kiểu 08/12/2026 bị Excel hiểu nhầm thành tháng 8 ngày 12, sửa sao?",
    a: {
      lead: "Khắc phục lệch định dạng ngày:",
      body: "Nguyên nhân do vùng thiết lập hệ thống đang để chuẩn Mỹ (MM/DD/YYYY) trong khi dữ liệu nhập theo chuẩn Việt Nam (DD/MM/YYYY).",
      bullets: [
        ["Sửa hàng loạt:", "Chọn cột ngày -> Data -> Text to Columns -> Next -> Next -> mục Date chọn 'DMY' -> Finish."],
      ],
    },
  },
  {
    q: "Có cần sao lưu dữ liệu báo cáo hàng ngày không, hay để trên đám mây là đủ?",
    a: {
      lead: "Nguyên tắc an toàn 3-2-1:",
      body: "Để trên Google Drive/OneDrive đã có lịch sử phiên bản, nhưng với file chốt sổ tháng bạn vẫn nên xuất thêm 1 bản PDF/XLSX lưu thư mục riêng để tránh bị sửa nhầm.",
      bullets: [
        ["Mẹo quản lý:", "Tạo thư mục theo từng tháng (2026-11, 2026-12) và đặt quyền Chỉ xem (View-only) cho các bản đã chốt."],
      ],
    },
  },
  {
    q: "Làm sao gộp cột Mã sản phẩm và Tên sản phẩm thành 1 ô có dấu gạch ngang ở giữa?",
    a: {
      lead: "Công thức nối chuỗi:",
      body: "Gõ =A2 & \" - \" & B2 hoặc dùng =TEXTJOIN(\" - \", TRUE, A2, B2) để tự bỏ qua nếu có ô bị trống.",
    },
  },
  {
    q: "Cách tính số ngày tồn kho bình quân của một mã hàng?",
    a: {
      lead: "Công thức vòng quay & số ngày tồn:",
      body: "Số ngày tồn kho = (Tồn kho hiện tại / Lượng bán bình quân mỗi ngày). Con số này cho biết lượng hàng hiện có đủ bán trong bao nhiêu ngày nữa.",
      bullets: [
        ["Cảnh báo nhập hàng:", "Nếu số ngày tồn kho nhỏ hơn thời gian chờ giao hàng từ kho tổng, cần lên đơn bổ sung ngay."],
      ],
    },
  },
  {
    q: "Hàm QUERY trong Google Sheets có ưu điểm gì so với Pivot Table?",
    a: {
      lead: "Ưu điểm của QUERY:",
      body: "Hàm QUERY viết theo cú pháp gần giống SQL, tự động cập nhật kết quả theo thời gian thực khi bảng gốc thêm dòng mới mà không cần bấm Refresh.",
      bullets: [
        ["Ví dụ nhanh:", "=QUERY(A1:E, \"SELECT B, SUM(D) WHERE E='Hoàn thành' GROUP BY B\", 1)."],
      ],
    },
  },
  {
    q: "Cách lấy danh sách khách hàng chưa quay lại mua hàng trong 30 ngày gần nhất bằng SQL?",
    a: {
      lead: "Truy vấn theo lần mua cuối:",
      body: "Gom nhóm theo customer_id và lọc bằng mệnh đề HAVING MAX(order_date) < CURRENT_DATE - INTERVAL '30 days'.",
      bullets: [
        ["Lưu ý:", "Chỉ tính các đơn có trạng thái hoàn tất để tránh tính nhầm đơn đã hủy."],
      ],
    },
  },
  {
    q: "Làm sao ẩn các số 0 trong bảng báo cáo cho đỡ rối mắt mà không xóa công thức?",
    a: {
      lead: "Tùy chỉnh Custom Number Format:",
      body: "Chọn vùng số liệu -> nhấn Ctrl + 1 -> Custom -> nhập định dạng #,##0;-#,##0;\"-\" để mọi giá trị bằng 0 hiển thị thành dấu gạch ngang nhẹ.",
    },
  },
  {
    q: "Viết giúp mình kịch bản trả lời khách khi sản phẩm khách hỏi tạm hết hàng tại chi nhánh.",
    a: {
      lead: "Gợi ý câu trả lời khéo léo:",
      body: "Dạ mẫu này hiện chi nhánh bên em vừa hết hàng, nhưng kho khu vực vẫn còn sẵn. Em có thể đặt chuyển về trong khoảng 1–2 ngày và báo ngay khi hàng tới, hoặc anh/chị xem thử mẫu tương đương đang có sẵn tại cửa hàng nhé.",
    },
  },
  {
    q: "Lỗi #REF! trong Excel xuất hiện sau khi mình xóa bớt cột cũ, xử lý sao?",
    a: {
      lead: "Nguyên nhân lỗi #REF!:",
      body: "Công thức ở ô đó đang tham chiếu tới một cột/dòng đã bị xóa mất. Cách nhanh nhất là nhấn Ctrl + Z để hoàn tác rồi kiểm tra ô nào đang phụ thuộc trước khi xóa.",
      bullets: [
        ["Công cụ kiểm tra:", "Chọn ô gốc -> tab Formulas -> Trace Dependents để thấy các mũi tên chỉ tới công thức liên quan."],
      ],
    },
  },
  {
    q: "Làm sao tính tổng chỉ các dòng đang hiển thị sau khi lọc (Filter) trong Excel?",
    a: {
      lead: "Dùng hàm SUBTOTAL:",
      body: "Thay vì dùng SUM (vẫn cộng cả dòng đang ẩn), bạn dùng =SUBTOTAL(9, D2:D500) hoặc mã 109 để chỉ tính tổng các dòng đang hiện sau khi lọc.",
    },
  },
  {
    q: "Sự khác nhau giữa HTTP 401 và 403 khi gọi API hệ thống nội bộ?",
    a: {
      lead: "Phân biệt nhanh:",
      body: "401 Unauthorized nghĩa là bạn chưa đăng nhập hoặc token đã hết hạn; còn 403 Forbidden nghĩa là hệ thống biết bạn là ai nhưng tài khoản của bạn không được cấp quyền xem dữ liệu đó.",
      bullets: [
        ["Hướng xử lý:", "Gặp 401 thì đăng nhập lại/làm mới token; gặp 403 thì liên hệ quản trị viên mở quyền truy cập."],
      ],
    },
  },
  {
    q: "Giúp mình kiểm tra lại bố cục slide báo cáo tuần, nên giới hạn bao nhiêu trang là đẹp?",
    a: {
      lead: "Bố cục chuẩn gọn 5 slide:",
      body: "Báo cáo tuần chỉ nên gói gọn trong 4–5 trang, mỗi trang tập trung 1 biểu đồ hoặc 1 bảng số liệu chính kèm 2–3 dòng kết luận.",
      bullets: [
        ["Cấu trúc gợi ý:", "Trang 1: Tổng quan KPI -> Trang 2: Doanh số theo nhóm -> Trang 3: Tồn kho & vận hành -> Trang 4: Kế hoạch tuần tới."],
      ],
    },
  },
  {
    q: "Cách định dạng số tiền có dấu phẩy ngăn cách hàng nghìn mà không có số lẻ thập phân?",
    a: {
      lead: "Phím tắt nhanh:",
      body: "Bôi đen cột tiền -> nhấn tổ hợp Ctrl + Shift + 1 rồi bấm nút Decrease Decimal (giảm chữ số thập phân) 2 lần trên thanh Home.",
    },
  },
  {
    q: "Khi xuất báo cáo từ hệ thống ra file Excel bị gộp ô (Merged Cells) làm không lọc được, sửa sao?",
    a: {
      lead: "Xử lý nhanh ô gộp:",
      body: "Bôi đen toàn bảng -> bỏ Merge & Center -> nhấn F5 -> Special -> chọn Blanks -> gõ dấu = rồi bấm mũi tên lên (ô phía trên) -> nhấn Ctrl + Enter để tự điền đủ nhãn cho mọi dòng.",
    },
  },
  {
    q: "Làm sao đo thời gian xử lý trung bình của một yêu cầu hỗ trợ trong bảng log?",
    a: {
      lead: "Tính hiệu mốc giờ:",
      body: "Lấy (Cột giờ hoàn thành - Cột giờ tiếp nhận) * 1440 để quy đổi trực tiếp ra số phút, sau đó dùng AVERAGE() để lấy trung bình.",
      bullets: [
        ["Lọc ngoại lệ:", "Nên tính thêm MEDIAN (trung vị) để tránh một vài ca treo qua đêm kéo lệch số liệu chung."],
      ],
    },
  },
  {
    q: "Trong SQL muốn lấy duy nhất 1 dòng mới nhất của mỗi mã sản phẩm thì viết thế nào?",
    a: {
      lead: "Dùng ROW_NUMBER():",
      body: "Đánh số thứ tự theo thời gian giảm dần trong từng nhóm mã sản phẩm rồi lọc giữ lại dòng có số thứ tự bằng 1.",
      bullets: [
        ["Mẫu gọn:", "ROW_NUMBER() OVER (PARTITION BY sku ORDER BY updated_at DESC) AS rn -> WHERE rn = 1."],
      ],
    },
  },
  {
    q: "Làm sao gửi file PDF nhiều trang nhẹ hơn để gửi qua email công ty không bị quá dung lượng?",
    a: {
      lead: "Giảm dung lượng PDF:",
      body: "Khi xuất từ Excel/Word chọn Save As -> PDF -> tích chọn mục 'Minimum size (publishing online)' sẽ giảm dung lượng đi 50–70% mà chữ vẫn sắc nét.",
    },
  },
  {
    q: "Cách tạo nhanh biểu đồ so sánh doanh thu thực tế và mục tiêu theo từng tháng?",
    a: {
      lead: "Dùng biểu đồ kết hợp (Combo Chart):",
      body: "Chọn bảng gồm 3 cột (Tháng, Thực tế, Mục tiêu) -> Insert -> Combo Chart -> để Thực tế dạng Cột (Bar) và Mục tiêu dạng Đường kẻ ngang (Line) nhìn cực kỳ trực quan.",
    },
  },
  {
    q: "Nhân viên nhập liệu hay gõ sai chữ hoa chữ thường làm dữ liệu không đồng nhất, chuẩn hóa sao?",
    a: {
      lead: "Chuẩn hóa chữ nhanh:",
      body: "Dùng hàm UPPER() nếu muốn viết HOA toàn bộ (hợp với mã SKU), hoặc PROPER() để viết hoa chữ cái đầu mỗi từ (hợp với họ tên/địa chỉ).",
    },
  },
  {
    q: "Tại sao công thức Excel hiện nguyên văn chữ '=SUM(A1:A10)' mà không chịu tính ra số?",
    a: {
      lead: "2 nguyên nhân hay gặp:",
      body: "Ô đó đang bị định dạng là Text (Văn bản) hoặc bạn vô tình bật chế độ Show Formulas.",
      bullets: [
        ["Cách sửa:", "Đổi định dạng ô sang General -> nhấn F2 rồi Enter. Hoặc nhấn Ctrl + ` (phím cạnh số 1) để tắt chế độ hiện công thức."],
      ],
    },
  },
  {
    q: "Nên sắp xếp thứ tự các cột trong bảng theo dõi đơn hàng thế nào cho dễ đối chiếu?",
    a: {
      lead: "Thứ tự đọc tự nhiên từ trái sang phải:",
      body: "Mã đơn -> Ngày tạo -> Thông tin khách -> Mã & Tên sản phẩm -> Số lượng -> Đơn giá -> Thành tiền -> Trạng thái -> Ghi chú.",
      bullets: [
        ["Mẹo:", "Đặt các cột thường xuyên lọc (Ngày, Trạng thái) nằm gần đầu bảng để tiện thao tác trên màn hình nhỏ."],
      ],
    },
  },
  {
    q: "Viết giúp mình công thức kiểm tra xem 1 mã hàng có nằm trong danh sách khuyến mãi tháng này không.",
    a: {
      lead: "Công thức kiểm tra nhanh:",
      body: "Dùng =IF(ISNUMBER(MATCH(A2, KhuyenMai!$A$2:$A$200, 0)), \"Có KM\", \"Không\") để đánh dấu tự động từng dòng sản phẩm.",
    },
  },
  {
    q: "Khi đối soát tiền mặt cuối ca bị lệch nhẹ, nên kiểm tra các mục nào trước?",
    a: {
      lead: "Các điểm hay phát sinh lệch ca:",
      body: "Kiểm tra lại các đơn khách chuyển khoản nhưng nhân viên chọn nhầm phương thức Tiền mặt, đơn hoàn tiền hủy giao dịch và các khoản chi lẻ chưa lập phiếu.",
      bullets: [
        ["Đối chiếu nhanh:", "So tổng sao kê QR/chuyển khoản trong ca với cột Chuyển khoản trên phần mềm bán hàng trước tiên."],
      ],
    },
  },
  {
    q: "Làm sao đếm số lượng mã hàng khác nhau (không đếm lặp) trong một cột dài?",
    a: {
      lead: "Công thức đếm duy nhất:",
      body: "Trên Google Sheets dùng =COUNTUNIQUE(A2:A1000). Trên Excel 365 dùng =COUNTA(UNIQUE(A2:A1000)).",
      bullets: [
        ["Excel bản cũ:", "Dùng công thức =SUMPRODUCT(1/COUNTIF(A2:A1000, A2:A1000)) (đảm bảo không có ô rỗng trong vùng)."],
      ],
    },
  },
  {
    q: "Cách viết hàm lấy 4 ký tự đầu của mã sản phẩm để phân loại nhanh theo nhóm hàng?",
    a: {
      lead: "Dùng hàm LEFT:",
      body: "Gõ =LEFT(A2, 4) để trích đúng 4 ký tự đầu của mã SKU. Nếu cần lấy phần giữa chuỗi, dùng MID(A2, vị_trí_bắt_đầu, số_ký_tự).",
    },
  },
  {
    q: "Cần gửi bảng dữ liệu cho đối tác nhưng chỉ muốn họ xem kết quả số, không lộ công thức bên trong.",
    a: {
      lead: "Chuyển công thức sang giá trị cứng:",
      body: "Chọn toàn bảng (Ctrl + A) -> Copy (Ctrl + C) -> Paste Special -> chọn Values (Ctrl + Shift + V) trên bản sao trước khi gửi đi.",
    },
  },
  {
    q: "Mạng Wi-Fi công ty thỉnh thoảng bị chậm tải trang web nội bộ, làm sao kiểm tra nhanh nguyên nhân?",
    a: {
      lead: "Kiểm tra cơ bản 30 giây:",
      body: "Thử mở trang ở tab ẩn danh để loại trừ lỗi cache trình duyệt, sau đó kiểm tra xem các trang khác có chậm chung không để phân biệt lỗi mạng hay lỗi riêng server nội bộ.",
      bullets: [
        ["Mẹo nhanh:", "Nhấn Ctrl + Shift + R để tải lại trang bỏ qua bộ nhớ đệm cũ."],
      ],
    },
  },
  {
    q: "Viết giúp mình câu trả lời ngắn xác nhận đã nhận được email phân công công việc của sếp.",
    a: {
      lead: "Mẫu phản hồi chuyên nghiệp:",
      body: "Dạ em đã nhận được thông tin và yêu cầu công việc ạ. Em sẽ triển khai ngay và gửi lại bản cập nhật trước thời hạn anh/chị đã giao. Em cảm ơn ạ!",
    },
  },
  {
    q: "Làm sao tự động đánh số thứ tự (STT) trong Excel mà khi lọc vẫn đánh số liền 1, 2, 3?",
    a: {
      lead: "Công thức STT động theo bộ lọc:",
      body: "Ở ô A2 (cạnh cột dữ liệu B2), gõ =SUBTOTAL(3, $B$2:B2) rồi kéo xuống hết bảng — khi bạn Filter, số thứ tự sẽ tự đánh lại liên tục từ 1.",
    },
  },
  {
    q: "Cách tính chiết khấu lũy tiến theo giá trị đơn hàng trong bảng báo giá?",
    a: {
      lead: "Dùng bảng tra mức chiết khấu:",
      body: "Lập 1 bảng nhỏ gồm Mốc giá trị (0, 5tr, 10tr, 20tr) và % chiết khấu tương ứng, rồi dùng VLOOKUP với tham số cuối là TRUE (tìm gần đúng theo mốc tăng dần).",
      bullets: [
        ["Ưu điểm:", "Khi chính sách chiết khấu đổi, bạn chỉ cần sửa đúng bảng mốc nhỏ thay vì sửa lại toàn bộ công thức."],
      ],
    },
  },
  {
    q: "Trong Google Sheets làm sao kéo dữ liệu tự động từ một file Google Sheets khác sang?",
    a: {
      lead: "Dùng hàm IMPORTRANGE:",
      body: "Gõ =IMPORTRANGE(\"link_file_nguồn\", \"Sheet1!A1:F200\"), sau đó bấm vào ô công thức chọn 'Cho phép truy cập' (Allow access) 1 lần duy nhất.",
      bullets: [
        ["Lưu ý hiệu năng:", "Chỉ kéo đúng vùng dữ liệu cần dùng, tránh kéo nguyên cột A:Z để file không bị tải chậm."],
      ],
    },
  },
  {
    q: "Bảng dữ liệu có nhiều dòng bị lỗi #DIV/0!, làm sao dọn sạch để tính trung bình không bị lỗi theo?",
    a: {
      lead: "Bọc hàm IFERROR:",
      body: "Sửa công thức chia thành =IFERROR(B2/C2, \"\") để ô mẫu số bằng 0 hiển thị trống, khi đó hàm AVERAGE ở cuối cột sẽ tự bỏ qua ô trống và tính chính xác.",
    },
  },
  {
    q: "Cách so sánh hiệu suất làm việc giữa 2 ca sáng và ca chiều công bằng nhất?",
    a: {
      lead: "Quy đổi theo giờ công & lưu lượng:",
      body: "Nên tính doanh thu/giờ hoặc số đơn xử lý/nhân sự theo từng khung giờ, vì lượng khách ghé buổi chiều tối thường cao gấp 1.5–2 lần buổi sáng.",
      bullets: [
        ["Chỉ số công bằng:", "Tỷ lệ chốt đơn trên tổng lượt khách tư vấn phản ánh sát năng lực ca làm việc hơn tổng doanh thu thuần."],
      ],
    },
  },
  {
    q: "Giúp mình liệt kê các lỗi bảo mật cơ bản cần tránh khi chia sẻ file dữ liệu khách hàng.",
    a: {
      lead: "4 nguyên tắc bảo mật nội bộ:",
      body: "Dữ liệu khách hàng (SĐT, địa chỉ, lịch sử mua) cần hạn chế chia sẻ công khai và chỉ cấp quyền tối thiểu theo đúng vai trò công việc.",
      bullets: [
        ["Không mở link công khai:", "Tránh đặt chế độ 'Bất kỳ ai có đường liên kết đều xem được' trên Google Drive."],
        ["Ẩn thông tin nhạy cảm:", "Chỉ giữ 4 số cuối SĐT nếu file chỉ dùng để thống kê chung."],
      ],
    },
  },
  {
    q: "Làm sao tính tổng theo nhiều điều kiện cùng lúc (ví dụ vừa đúng Chi nhánh vừa đúng Tháng)?",
    a: {
      lead: "Dùng hàm SUMIFS:",
      body: "Cú pháp: =SUMIFS(vùng_tính_tổng, vùng_chi_nhánh, \"CN1\", vùng_tháng, 12). Bạn có thể ghép tới hàng chục cặp điều kiện khác nhau.",
    },
  },
  {
    q: "Cách kiểm tra nhanh dung lượng ổ C đang đầy vì thư mục nào trên Windows?",
    a: {
      lead: "Kiểm tra trực tiếp không cần cài app:",
      body: "Mở Settings -> System -> Storage -> vào mục Temporary files để dọn file tạm, Recycle Bin và thư mục Downloads cũ.",
      bullets: [
        ["Lưu ý:", "Không xóa các thư mục trong C:\\Windows hoặc AppData nếu chưa rõ công dụng."],
      ],
    },
  },
  {
    q: "Viết giúp mình đoạn mô tả ngắn cho đề xuất cải tiến quy trình nhập hàng tại kho.",
    a: {
      lead: "Gợi ý đoạn đề xuất ngắn:",
      body: "Đề xuất áp dụng kiểm tra mã vạch 2 bước (lúc xuống hàng và lúc xếp kệ) kết hợp cập nhật phiếu nhập trực tiếp trong ca để rút ngắn 30% thời gian đối soát cuối ngày và hạn chế nhầm lẫn biến thể sản phẩm.",
    },
  },
  {
    q: "Làm sao tìm nhanh giá trị lớn nhất có điều kiện trong Excel (ví dụ đơn hàng lớn nhất của nhóm Laptop)?",
    a: {
      lead: "Dùng hàm MAXIFS:",
      body: "Gõ =MAXIFS(C2:C500, B2:B500, \"Laptop\") với cột C là Giá trị đơn và cột B là Nhóm ngành hàng.",
    },
  },
  {
    q: "Tại sao cùng một công thức nhưng khi copy sang ô bên cạnh lại bị sai vùng tham chiếu?",
    a: {
      lead: "Do tham chiếu tương đối:",
      body: "Excel tự dịch chuyển cột/dòng khi bạn kéo công thức. Hãy thêm dấu $ (bấm phím F4) vào vùng bảng tra cứu cố định như $A$2:$D$100 trước khi copy.",
    },
  },
  {
    q: "Cách sắp xếp bảng dữ liệu theo 2 tiêu chí: ưu tiên Nhóm hàng trước, sau đó Doanh số giảm dần?",
    a: {
      lead: "Dùng Custom Sort:",
      body: "Chọn toàn bảng -> tab Data -> Sort -> Level 1 chọn Nhóm hàng (A to Z) -> bấm Add Level -> Level 2 chọn Doanh số (Largest to Smallest) -> OK.",
    },
  },
  {
    q: "Làm sao rút ngắn một báo cáo dài 2 trang thành 5 gạch đầu dòng cho quản lý đọc nhanh?",
    a: {
      lead: "Công thức tóm tắt 5 dòng:",
      body: "Chỉ giữ lại đúng 5 ý: (1) Con số tổng chốt, (2) So sánh với mục tiêu/kỳ trước, (3) Điểm sáng lớn nhất, (4) Điểm nghẽn cần hỗ trợ, (5) Hành động tiếp theo và hạn chót.",
    },
  },
  {
    q: "Hàm INDEX + MATCH viết cụ thể thế nào để thay thế VLOOKUP?",
    a: {
      lead: "Cú pháp chuẩn dễ nhớ:",
      body: "=INDEX(cột_cần_lấy_kết_quả, MATCH(giá_trị_tìm, cột_chứa_giá_trị_tìm, 0)). Số 0 ở cuối đảm bảo tìm khớp chính xác 100%.",
    },
  },
  {
    q: "Cách tính tỷ lệ hoàn thành kế hoạch khi mới đi được nửa tháng?",
    a: {
      lead: "Đánh giá theo tiến độ thời gian (Run-rate):",
      body: "So sánh % doanh số đã đạt với % số ngày đã trôi qua trong tháng (ví dụ ngày 15/30 là 50% thời gian — nếu đạt 55% kế hoạch nghĩa là đang vượt tiến độ 5%).",
    },
  },
  {
    q: "Trong SQL, mệnh đề WHERE khác gì với HAVING?",
    a: {
      lead: "Khác nhau ở thời điểm lọc:",
      body: "WHERE lọc từng dòng dữ liệu gốc trước khi gom nhóm (GROUP BY), còn HAVING lọc kết quả sau khi đã tính các hàm tổng hợp như SUM, COUNT, AVG.",
    },
  },
  {
    q: "Làm sao tô màu xen kẽ từng dòng trong Excel để đọc bảng nhiều cột không bị nhảy dòng?",
    a: {
      lead: "Cách làm nhanh 3 giây:",
      body: "Bôi đen bảng dữ liệu -> nhấn Ctrl + T để chuyển thành Excel Table — tự động có màu dòng xen kẽ (Banded Rows) và bộ lọc ở tiêu đề.",
    },
  },
  {
    q: "Có cách nào đếm số ngày làm việc trong tháng (trừ Chủ Nhật và ngày lễ) bằng Excel không?",
    a: {
      lead: "Dùng NETWORKDAYS.INTL:",
      body: "Gõ =NETWORKDAYS.INTL(ngày_bắt_đầu, ngày_kết_thúc, 11, vùng_ngày_lễ). Mã số 11 quy định chỉ nghỉ Chủ Nhật (làm việc từ Thứ 2 đến Thứ 7).",
    },
  },
  {
    q: "Làm sao chuyển nhanh toàn bộ số âm trong cột chênh lệch thành số dương để tính sai số tuyệt đối?",
    a: {
      lead: "Dùng hàm ABS:",
      body: "Gõ =ABS(D2) sẽ trả về giá trị tuyệt đối luôn dương, rất tiện khi tính tổng độ lệch kiểm kê giữa số sổ sách và thực tế.",
    },
  },
  {
    q: "Viết giúp mình checklist bàn giao công việc cuối ca để ca sau không bị sót đơn.",
    a: {
      lead: "Checklist bàn giao 4 mục:",
      body: "1. Số lượng đơn đang chờ khách ghé lấy hoặc chờ giao. 2. Các ca bảo hành/đổi trả đang xử lý dở. 3. Tình trạng quỹ tiền mặt đầu ca. 4. Các mã hàng vừa hết cần lưu ý tư vấn.",
    },
  },
  {
    q: "Cách kiểm tra một chuỗi mã đơn có chứa từ khóa 'ONLINE' hay không trong Excel?",
    a: {
      lead: "Kết hợp ISNUMBER và SEARCH:",
      body: "Gõ =IF(ISNUMBER(SEARCH(\"ONLINE\", A2)), \"Đơn Online\", \"Tại quầy\"). Hàm SEARCH không phân biệt chữ hoa hay chữ thường.",
    },
  },
  {
    q: "Khi xuất biểu đồ từ Excel dán sang PowerPoint nên dán kiểu nào để chữ không bị vỡ?",
    a: {
      lead: "2 kiểu dán nét nhất:",
      body: "Chọn 'Keep Source Formatting & Embed Workbook' nếu muốn giữ nguyên màu sắc và sửa được số liệu, hoặc dán dạng Picture (Enhanced Metafile / SVG) để cố định bố cục sắc nét.",
    },
  },
  {
    q: "Làm sao tạo cảnh báo ngày hết hạn bảo hành hoặc hết hạn chương trình khuyến mãi sắp tới?",
    a: {
      lead: "Tính số ngày còn lại:",
      body: "Dùng =C2-TODAY() để biết còn bao nhiêu ngày, kết hợp Conditional Formatting tô màu vàng khi kết quả <= 7 và tô đỏ khi < 0 (đã hết hạn).",
    },
  },
  {
    q: "Cách tách địa chỉ lấy riêng tên Tỉnh/Thành phố nằm sau dấu phẩy cuối cùng?",
    a: {
      lead: "Công thức tách phần cuối:",
      body: "Trên Excel 365 dùng =TRIM(TEXTAFTER(A2, \",\", -1)) cực ngắn. Nếu dùng Google Sheets, dùng =TRIM(INDEX(SPLIT(A2, \",\"), COUNTA(SPLIT(A2, \",\")))) là lấy chuẩn phần cuối.",
    },
  },
  {
    q: "Giúp mình phân biệt Doanh thu gộp và Doanh thu thuần trong báo cáo bán hàng.",
    a: {
      lead: "Phân biệt ngắn gọn:",
      body: "Doanh thu gộp là tổng giá niêm yết nhân số lượng bán ra; còn Doanh thu thuần đã trừ đi toàn bộ chiết khấu, mã giảm giá, hàng bị khách trả lại và thuế VAT.",
    },
  },
  {
    q: "Cách làm tròn giá bán lên hàng nghìn chẵn (ví dụ 124.300 thành 125.000) trong Excel?",
    a: {
      lead: "Dùng hàm ROUNDUP:",
      body: "Gõ =ROUNDUP(A2, -3) để luôn làm tròn lên bậc nghìn. Nếu muốn làm tròn theo quy tắc gần nhất (trên 500 lên, dưới 500 xuống), đổi sang =ROUND(A2, -3).",
    },
  },
  {
    q: "Trong Google Sheets làm sao xem lại ai vừa sửa nhầm số liệu ở một ô cụ thể?",
    a: {
      lead: "Xem lịch sử từng ô:",
      body: "Chuột phải trực tiếp vào ô bị sửa -> chọn 'Hiển thị lịch sử chỉnh sửa' (Show edit history) sẽ hiện rõ tên tài khoản, giờ sửa và giá trị trước đó.",
    },
  },
  {
    q: "Cách tối ưu bảng Pivot Table khi nguồn dữ liệu mỗi ngày đều thêm hàng trăm dòng mới?",
    a: {
      lead: "Dùng Excel Table làm nguồn:",
      body: "Chuyển bảng dữ liệu gốc thành Table (Ctrl + T) trước khi tạo Pivot Table. Mỗi ngày chỉ cần dán dòng mới vào cuối bảng rồi chuột phải Pivot -> Refresh là tự cập nhật đủ.",
    },
  },
  {
    q: "Viết giúp mình 3 gạch đầu dòng ngắn gọn báo cáo tình hình công việc cuối ngày.",
    a: {
      lead: "Mẫu báo cáo cuối ngày:",
      body: "1. Đã hoàn thành: cập nhật đủ số liệu đơn hàng & đối soát tồn kho trong ca. 2. Đang theo dõi: 2 đơn chờ kho xác nhận mã vận đơn sáng mai. 3. Đề xuất: bổ sung tồn nhóm phụ kiện bán chạy trước cuối tuần.",
    },
  },
  {
    q: "Làm sao kiểm tra nhanh xem bảng Excel có ô nào bị lỗi công thức trên toàn bộ sheet không?",
    a: {
      lead: "Tìm tất cả ô lỗi trong 2 giây:",
      body: "Nhấn F5 -> chọn Special -> chọn Formulas -> bỏ tick tất cả chỉ giữ lại mục Errors -> bấm OK. Excel sẽ bôi đen ngay mọi ô đang báo lỗi (#N/A, #REF!, #VALUE!).",
    },
  },
  {
    q: "Khi nhiều người cùng nhập liệu 1 file báo cáo, nên dùng Excel hay Google Sheets?",
    a: {
      lead: "Khuyến nghị theo thực tế:",
      body: "Nếu nhiều người nhập đồng thời trong ngày, Google Sheets tiện hơn vì lưu tức thì, không bị xung đột phiên bản và xem được lịch sử sửa từng ô; còn khi xử lý bảng nặng trên 100.000 dòng thì tải về Excel xử lý sẽ mượt hơn.",
    },
  },
  {
    q: "Cách tính trung bình có trọng số (Weighted Average) trong Excel?",
    a: {
      lead: "Dùng SUMPRODUCT chia SUM:",
      body: "Gõ =SUMPRODUCT(vùng_giá_trị, vùng_trọng_số) / SUM(vùng_trọng_số). Rất chuẩn khi tính giá vốn bình quân theo nhiều lô nhập có số lượng khác nhau.",
    },
  },
  {
    q: "Làm sao tạo link bấm nhảy thẳng sang một sheet khác trong cùng file Excel báo cáo?",
    a: {
      lead: "Chèn Hyperlink nội bộ:",
      body: "Chọn ô tiêu đề -> nhấn Ctrl + K -> bên trái chọn 'Place in This Document' -> chọn tên Sheet muốn nhảy tới -> OK. Rất gọn cho trang Mục lục báo cáo.",
    },
  },
  {
    q: "Rà soát lại giúp tôi xem quy trình tổng hợp dữ liệu cuối tháng còn bước nào dễ sót không.",
    a: {
      lead: "3 bước hay bị sót lúc chốt tháng:",
      body: "Phần lớn sai lệch báo cáo tháng rơi vào các đơn giao trễ vắt qua ngày mùng 1 và các phiếu đổi trả chưa cập nhật kịp.",
      bullets: [
        ["Khóa mốc thời gian:", "Chốt rõ giờ cắt sổ (ví dụ 23:59 ngày cuối tháng) thống nhất cho mọi bộ phận."],
        ["Kiểm tra đơn hoàn/hủy:", "Đối chiếu lại danh sách đơn phát sinh trả hàng trong 3 ngày cuối tháng trước khi xuất bản chốt."],
      ],
    },
  },
];
