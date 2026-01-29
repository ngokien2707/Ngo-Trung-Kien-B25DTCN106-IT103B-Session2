let book = prompt("Nhập tên sách:");
let publish = Number(prompt("Nhập năm xuất bản"));
let status = prompt("Tình trạng sách");
if (2026 - publish <= 5 && status == "có sẵn") {
  console.log("Sách này mới và có sẵn để mượn");
} else if (2026 - publish > 5 && status == "có sẵn") {
  console.log("Sách này có sẵn nhưng đã lâu năm");
}
if (2026 - publish <= 10 && status == "đã mượn") {
  console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
} else if (2026 - publish > 10 && status == "đã mượn") {
  console.log("Sách này đã mượn và khá cũ");
}
