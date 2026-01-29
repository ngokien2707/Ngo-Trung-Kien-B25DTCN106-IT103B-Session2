let name = prompt("Tên người dùng ");
let role = prompt("Nhập vai trò").toLowerCase();
let toRole;
let balance = Number(prompt("Số dư"));
let status = Boolean(prompt("Nhập trạng thái"));
let loanPeriod = prompt("số ngày hạn trả sách");
if (status == undefined) {
  status == null;
}
console.log("-------HỆ THống Trả Mượn----------");
console.log(` Tên người dùng: ${name}`);
Boolean(name);
switch (role) {
  case "admin":
    toRole = "Chào Admin, bạn có toàn quyền hệ thống";
    break;
  case "student":
    toRole = "Chào sinh viên, bạn có thể mượn sách";
    break;
  case "guest":
    toRole = "Chào khách, bạn chỉ có thể đọc tại chỗ";
    break;
  default:
    toRole = "Lỗi: Vai trò không hợp lệ!";
    break;
}
console.log(` Quyền hạn: ${toRole}`);
let checked =
  name == true &&
  (role == "admin" || role == "student") &&
  balance >= 0 &&
  status == "true";
if (checked) {
  console.log("kết quả mượn: Được phép mượn");
} else {
  console.log("Kết quả mượn: YÊU CẦU BỊ TỪ CHỐI\n");
}
let fee;
if (loanPeriod <= 0) {
  fee = 0;
  console.log(`Tình trạng trả sách: Đúng thời hạn`);
} else if (loanPeriod < 6) {
  fee = loanPeriod * 5000;
  console.log(`Tình trạng trả sách: Chậm ${loanPeriod} ngày`);
  console.log(` Số tiền phạt là: ${fee}`);
} else if (loanPeriod <= 10) {
  fee = loanPeriod * 10000;
  console.log(`Tình trạng trả sách: Chậm ${loanPeriod} ngày`);
  console.log(` Số tiền phạt là: ${fee}`);
} else {
  fee = 200000;
  console.log(`Tình trạng trả sách: Chậm ${loanPeriod} ngày`);
  console.log(` Số tiền phạt là: ${fee}`);
  console.log("Tài khoản bị khóa");
  status = "false";
}
