let book = prompt("Nhập tên sách:");
let author = prompt("Nhập tên tác giả");
let year = 2026;
let publish = prompt("Nhập năm xuất bản");
let newPublish = Number(publish) - year;
if (newPublish == 0) {
  console.log("đây là sách mới");
} else if (newPublish <= 5 && newPublish > 0) {
  console.log("đây là sách khá mới");
} else {
  console.log("Đây là sách cũ");
}
