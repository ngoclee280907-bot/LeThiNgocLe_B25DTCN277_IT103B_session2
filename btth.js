// Khai báo các biến cần thiết
let userName = prompt("Nhập tên người dùng:");
let role = prompt("Nhập vai trò (admin, student, guest):");
let balanceInput = prompt("Nhập số dư tài khoản (để trống/0 nếu hết tiền):");
let cardStatusInput = prompt("Trạng thái thẻ (true = hoạt động):");
let overdueInput = prompt("Nhập số ngày quá hạn:");

// Xây dựng chức năng theo yêu cầu

// 1. Chuẩn hóa dữ liệu
// - Tên người dùng
let formatName = userName ? userName.trim().toUpperCase() : "";
console.log("Tên người dùng sau khi chuẩn hoá: ", formatName);

// - Vai trò
let roleLower = role ? role.trim().toLowerCase() : "";
console.log("Vai trò sau khi chuẩn hoá: ", roleLower);

// - Số dư: nếu rỗng → 0
let balance = Number(balanceInput) || 0;
console.log("Số dư tài khoản: ", balance);

// - Trạng thái thẻ
let cardStatus = cardStatusInput === "true";
console.log("Trạng thái thẻ: ", cardStatus);

// - Số ngày quá hạn: nếu rỗng → 0
let overdueDays = Number(overdueInput) || 0;
console.log("Số ngày quá hạn: ", overdueDays);

// 2. Kiểm tra quyền truy cập
let roleMessage = "";

switch (roleLower) {
  case "admin":
    roleMessage = "Chào Admin, bạn có toàn quyền hệ thống";
    break;
  case "student":
    roleMessage = "Chào sinh viên, bạn có thể mượn sách";
    break;
  case "guest":
    roleMessage = "Chào khách, bạn chỉ có thể đọc tại chỗ";
    break;
  default:
    roleMessage = "Lỗi: Vai trò không hợp lệ!";
}

// 3. Kiểm tra điều kiện mượn sách
let borrowResult = "";
let rejectReason = "";

if (!formatName) {
  rejectReason = "Tên người dùng không được để trống";
} else if (!(roleLower === "student" || roleLower === "admin")) {
  rejectReason = "Vai trò không được phép mượn sách";
} else if (!(balance > 0 && cardStatus)) {
  rejectReason = "Số dư không đủ hoặc thẻ bị khóa";
}

if (rejectReason === "") {
  borrowResult = "ĐƯỢC PHÉP MƯỢN SÁCH";
} else {
  borrowResult = `YÊU CẦU BỊ TỪ CHỐI (${rejectReason})`;
}

// 4. Tính tiền phạt
let fine = 0;
let returnStatus = "";
let warning = "";

if (overdueDays <= 0) {
  returnStatus = "Cảm ơn bạn đã trả đúng hạn";
} else if (overdueDays <= 5) {
  fine = overdueDays * 5000;
  returnStatus = `Quá hạn ${overdueDays} ngày`;
} else if (overdueDays <= 10) {
  fine = overdueDays * 10000;
  returnStatus = `Quá hạn ${overdueDays} ngày`;
} else {
  fine = 200000;
  returnStatus = `Quá hạn ${overdueDays} ngày`;
  warning = "TÀI KHOẢN BỊ KHÓA";
}

// 5. In kết quả
console.log(`
    --- HỆ THỐNG MƯỢN TRẢ ---

Người dùng: ${formatName}

Quyền hạn: ${roleMessage}

Kết quả mượn: ${borrowResult}

Tình trạng trả sách: ${returnStatus}

Tiền phạt: ${fine} VNĐ
${warning}
---------------------------------
`);
