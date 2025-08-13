function sendAutoEmail(e) {
  var email = e.values[1]; // Cột B → index 1 (cột chứa email người tham gia)
  var subject = "️//";  // Tiêu đề của email
  var message = "//"; //nội dung emai;
  
  MailApp.sendEmail(email, subject, message);  // Gửi email
}

function setUpTrigger() {
  // Lấy Sheet hiện tại
  var sheet = SpreadsheetApp.getActiveSpreadsheet();
  
  // Tạo trigger để gọi hàm sendAutoEmail mỗi khi người tham gia submit form
  ScriptApp.newTrigger('sendAutoEmail')
    .forSpreadsheet(sheet)        // Đặt trigger cho bảng tính này
    .onFormSubmit()               // Kích hoạt trigger khi form được submit
    .create();                    // Tạo trigger
}
