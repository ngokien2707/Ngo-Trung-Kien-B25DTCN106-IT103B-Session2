let book = prompt("Tên sách");
let name = prompt("Tên người mượn");
let status = prompt("Tình trạng sách");
let loanPeriod = Number(prompt("Số ngày mượn"));
let check = prompt("Bạn có thể thư viện không");
if (check == "có") {
  if (status == "có sẵn") {
    console.log("Chúc mừng, bạn có thể mượn sách này");
  } else if (status == "đã mượn" && loanPeriod <= 30) {
    console.log("Sách đang được mượn, vui lòng đợi đến khi trả lại");
  } else if (status == "không có sẵn") {
    console.log(
      "Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau",
    );
  }
} else if (check == "không") {
  console.log("Bạn không có thẻ thư viện vui lòng đăng ký thẻ thư viện");
}
