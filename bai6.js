let bookName = prompt("Nhập tên sách:");
let borrowerName = prompt("Nhập tên người mượn:");
let bookStatus = prompt("Nhập tình trạng sách (có sẵn / đã mượn / không có sẵn):");
let borrowDays = Number(prompt("Nhập số ngày mượn:"));
let hasCardInput = prompt("Bạn có thẻ thư viện không? (true / false):");

let statusLower = bookStatus ? bookStatus.trim().toLowerCase() : "";
let hasCard = hasCardInput === "true";

let result = "";

if (statusLower === "có sẵn" && hasCard) {
  result = "Chúc mừng, bạn có thể mượn sách này";
} else if (statusLower === "đã mượn" && borrowDays < 30) {
  if (hasCard) {
    result = "Sách đang được mượn, vui lòng đợi đến khi trả lại";
  } else {
    result = "Bạn không thể mượn sách nếu không có thẻ thư viện";
  }
} else if (statusLower === "không có sẵn") {
  result = "Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau";
} else {
  result = "Thông tin không hợp lệ, vui lòng nhập lại";
}

console.log(result);

console.log("Chương trình đã kiểm tra đúng tình trạng sách và điều kiện người mượn.");
