let lateReturnedBooks = [];
let quantity = parseInt(prompt("Hôm nay có bao nhiêu cuốn sách bị trả muộn?"));
if(isNaN(quantity) || quantity <= 0) {
    alert("Vui lòng nhập một số nguyên dương hợp lệ.");
} else {
    for(let i = 1; i <= quantity; i++) {
        let bookName = prompt(`Nhập tên cuốn sách bị trả muộn thứ ${i}:`);
        lateReturnedBooks.push(bookName);
    }
    let count = 0;
    for(let i = 0; i < lateReturnedBooks.length; i++) {
        count++;
    }
    console.log("Tổng số sách bị trả muộn:", count);
    console.log("Danh sách sách bị trả muộn:");
    for(let j = 0; j < lateReturnedBooks.length; j++) {
        console.log(`${j + 1}. ${lateReturnedBooks[j]}`);
    }
    let longBookName = 0;
    for(let k = 0; k < lateReturnedBooks.length; k++) {
        if(lateReturnedBooks[k].length > 20) {
            longBookName++;
        }
    }
    console.log("Số lượng sách có tên dài hơn 20 ký tự:", longBookName);
}