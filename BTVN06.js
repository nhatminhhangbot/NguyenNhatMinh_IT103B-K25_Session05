let readerCardIds = [];
let readerNames = [];
let borrowedBookCodes = [];
let overdueDays = [];
let quantity = parseInt(prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?"));
if(isNaN(quantity) || quantity <= 0) {
    alert("Vui lòng nhập một số nguyên dương hợp lệ.");
} else {
    for(let i = 1; i <= quantity; i++) {
        let id = "";
        while(true) {
            id = prompt(`Nhập mã thẻ bạn đọc thứ ${i}:`);
            if(id === null && id.trim() === "") {
                alert("Mã thẻ không được để trống!");
            } else if (readerCardIds.includes(id)) {
                alert("Mã thẻ này đã tồn tại! Vui lòng nhập mã khác.");
            } else {
                break;
            }
        }
        readerCardIds.push(id);
        let name = "";
        while(true) {
            name = prompt(`Nhập tên bạn đọc thứ ${i}:`);
            if(name !== null && name.trim() !== "") {
                break;
            }
            alert("Tên bạn đọc không được để trống!");
        }
        readerNames.push(name);
        let books = prompt(`Nhập các mã sách bạn đọc thứ ${i} đang mượn (cách nhau bởi dấu phẩy):`);
        borrowedBookCodes.push(books);
        let days = 0;
        while(true) {
            days = parseInt(prompt(`Nhập số ngày quá hạn của bạn đọc thứ ${i}:`));
            if(!isNaN(days) && days >= 0) {
                break;
            }
            alert("Số ngày quá hạn phải là số nguyên lớn hơn hoặc bằng 0!");
        }
        overdueDays.push(days);
    }
    let countOverdue10 = 0;
    for(let i = 0; i < overdueDays.length; i++) {
        if(overdueDays[i] >= 10) {
            countOverdue10++;
        }
    }
    console.log(`Tổng số bạn đọc quá hạn ≥ 10 ngày: ${countOverdue10} người`);
    let bothJSAndPYT = [];
    for(let i = 0; i < borrowedBookCodes.length; i++) {
        let booksString = borrowedBookCodes[i].toLowerCase();
        if(booksString.includes("js") && booksString.includes("pyt")) {
            bothJSAndPYT.push(readerCardIds[i]);
        }
    }
    console.log(`Các bạn đọc đang mượn cả sách JS* và PYT*: ${bothJSAndPYT.join(", ")}`);
    let maxNumOfDays = 0;
    for(let i = 1; i < overdueDays.length; i++) {
        if(overdueDays[i] > overdueDays[maxNumOfDays]) {
            maxNumOfDays = i;
        }
    }
    console.log(`Bạn đọc có số ngày quá hạn cao nhất: ${readerNames[maxNumOfDays]} (${overdueDays[maxNumOfDays]} ngày)`);
    let countOverdue7 = 0;
    for(let i = 0; i < overdueDays.length; i++) {
        if(overdueDays[i] >= 7) {
            countOverdue7++;
        }
    }
    if(countOverdue7 === 0) {
        console.log("Tình hình trả sách hôm nay khá tốt!");
    } else if (countOverdue7 >= 1 && countOverdue7 <= 4) {
        console.log("Cần gửi nhắc nhở cho một số bạn đọc!");
    } else {
        console.log("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
    }
}