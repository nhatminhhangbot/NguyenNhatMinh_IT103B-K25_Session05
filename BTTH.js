let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];
let choice;
do {
    choice = +prompt(`=== QUẢN LÝ THƯ VIỆN 4.0 ===
    1. Xem danh sách
    2. Thêm sách
    3. Mượn sách (Xóa)
    4. Cập nhật tên sách
    5. Sắp xếp A-Z
    0. Thoát
    Nhập lựa chọn của bạn:
    `);
    switch (choice) {
        case 1:
            console.log(`=> Danh sách hiện tại (${books.length} cuốn):`);
            for(let i = 0; i < books.length; i++) {
                console.log(`${i + 1}. ${books[i]}`);
            }
            break;
        case 2:
            let newBook = prompt("Nhập tên cuốn sách mới:");
            if(newBook) {
                books.push(newBook);
                console.log("=> Đã thêm thành công!");
            }
            break;
        case 3:
            let bookBorrow = prompt("Nhập tên cuốn sách muốn mượn:");
            let checkIndex = books.indexOf(bookBorrow);
            if(checkIndex === -1) {
                console.log(`=> Lỗi: Không tìm thấy sách ${bookBorrow}!`);
            } else {
                books.splice(checkIndex, 1);
                console.log(`=> Đã cho mượn cuốn '${bookBorrow}'.`);
            }
            break;
        case 4:
            let oldName = prompt("Nhập tên sách cũ cần cập nhật:");
            let updateIndex = books.indexOf(oldName);
            if(updateIndex === -1) {
                console.log(`=> Lỗi: Không tìm thấy sách ${oldName} để cập nhật!`);
            } else {
                let newName = prompt("Nhập tên mới cho cuốn sách:");
                books[updateIndex] = newName;
                console.log("=> Cập nhật tên sách thành công!");
            }
            break;
        case 5:
            for(let i = 0; i < books.length - 1; i++) {
                for(let j = 0; j < books.length - 1 - i; j++) {
                    if(books[j] > books[j + 1]) {
                        let temp = books[j];
                        books[j] = books[j + 1];
                        books[j + 1] = temp;
                    }
                }
            }
            console.log("=> Đã sắp xếp kệ sách theo thứ tự A-Z.");
            for(let i = 0; i < books.length; i++) {
                console.log(`${i + 1}. ${books[i]}`);
            }
            break;
        case 0:
            console.log("=> Đã thoát chương trình.");
            break;
        default:
            alert("Lựa chọn không hợp lệ, vui lòng nhập lại!");
            break;
    }
} while (choice != 0);