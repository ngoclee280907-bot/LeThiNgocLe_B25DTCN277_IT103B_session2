// Sự khác nhau giưuax 2 toán tư so sánh: == và === trong JavaScript
// Toán tử == sẽ so sánh tương đối: Chỉ so sánh giái trị không quan tâm đến kiểu dữ liệu
// Toán tử === sẽ so sánh tuyệt đối: So sánh cả giá trị và kiểu dữ liệu( nên dùng)
const variable_1 = 10;
const variable_2 = "10";

console.log("Sự khác nhau khi dùng ==", variable_1 == variable_2);
console.log("Sự khác nhau khi dùng ===", variable_1 === variable_2);

// Sự khác nhau giữa toán tửu so sánh != và !== trong JavaScript

console.log("Sự khác nhau khi dùng !=", variable_1 != variable_2); //false
// Logic kiểm tra với !=
//1. So sánh giá của 2 biến (không quan tâm kiểu dữ liệu) => lúc này kết quả true
//2. Phủ định lại kết quả trên !true => false

console.log("Sự khác nhau khi dùng !==", variable_1 !== variable_2); // false
// Logic kiểm tra với !==
//1. So sánh giá trị và kiểu dữ liệu của 2 biến => lúc này kết quả false
//2. Phủ định lại kết quả trên !false => true

// Toán tử logic (&& - AND và || - OR)
//1. Toán tử && - AND: Trả về giá trị cuối cùng nếu tất cả các biểu thức đều đúng, ngược lại trả về giá trị sai đầu tiên
// duyệt đến lúc nào kết thúc thì trả về khối cuối cùng

const statement_1 = 5 > 2 && 10 > 5 && 10;
console.log("Result: ", statement_1);

//2. Toán tử || - OR: Logic xử lý duyện từ trái qua phải, nếu chỉ cần 1 điều kiện đúng thì sẽ lấy chính khối đó
const statement_2 = 5 > 2 || 4 > 3 || 10;
console.log("Result: ", statement_2);

// Câu lệnh rẽ nhánh 
//1. Nếu có 1 điều kiện 
const myAge1 = 18;
if (myAge1 >= 18) {
    console.log("Bạn đủ tuổi để tham gia chương trình");
}

//2. Nếu có 2 điều kiện 
const myAge2 = 18;
if (myAge2 >= 18) {
    console.log("Bạn đủ tuổi để tham gia chương trình");
} else {
    console.log("Bạn chưa đủ tuổi để tham gia chương trình");
}

//3. Nếu có từ 2 điều kiện trở lên và điều kiện phải nằm trong khoảng 
// if (){

// } else if (){

// } else{}

//4. Switch case
const day = 3;
switch (day) {
    case 2:
        console.log("Hôm nay là thứ 2");
        break;
    case 3:
        console.log("Hôm nay là thứ 3");
        break;
    case 4:
        console.log("Hôm nay là thứ 4");
        break;
    case 5:
        console.log("Hôm nay là thứ 5");
        break;
    case 6:
        console.log("Hôm nay là thứ 6");
        break;
    case 7:
        console.log("Hôm nay là thứ 7");
        break;
    case 8:
        console.log("Hôm nay là chủ nhật");
        break;
    default:
        console.log("Ngày không hợp lệ");
        break;
}
// In ra tên quyền: Cho các quyền sau: admin (quản trị viên), user (người dùng), customer (khách hàng), employee (nhân viên)
const role = "user";
switch (role) {
    case "admin":
        console.log("Quyền quản trị viên");
        break;
    case "user":
        console.log("Quyền người dùng");
        break;
    case "customer":
        console.log("Quyền khách hàng");
        break;
    case "employee":
        console.log("Quyền nhân viên");
        break;
    default:
        console.log("Quyền không hợp lệ");
        break;
}

