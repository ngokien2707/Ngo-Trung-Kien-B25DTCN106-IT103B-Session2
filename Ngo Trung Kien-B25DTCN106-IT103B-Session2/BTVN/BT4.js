let book = prompt("Tên sách");
let name = prompt("Tên người mượn");
let like = Number(prompt("Mức độ yêu thích"));
if (like >= 4) {
  console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
} else if (like < 3) {
  console.log("sách này bạn có thể cân nhắc mượn lại sau");
} else {
  console.log("Sách này khá ổn, có thể mượn");
}
