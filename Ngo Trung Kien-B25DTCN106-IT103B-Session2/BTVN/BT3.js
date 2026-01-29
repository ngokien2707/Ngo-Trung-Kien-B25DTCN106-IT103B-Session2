let book = prompt("Tên sách");
let category = prompt("Thể loại");
let status = prompt("Tình trạng sách");
if (category == "Khoa học" || category == "Lịch sử") {
  if (status == "Cho mượn") {
    console.log("Sách này đã cho mượn");
  } else {
    console.log("sách này có sẵn trong thư viện");
  }
} else if (category == "Văn học" || category == "Truyện") {
  console.log("sách này có thể đọc giải trí");
}
