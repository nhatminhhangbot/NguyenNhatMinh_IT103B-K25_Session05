let returnBooks = [];
let quantity = parseInt(prompt("Bạn muốn trả bao nhiêu cuốn sách?"));
if(isNaN(quantity) || quantity <= 0) {
    alert("Vui lòng nhập một số nguyên dương hợp lệ.");
} else {
    for(let i = 1; i <= quantity; i++) {
        let bookName = prompt(`Nhập tên cuốn sách thứ ${i}:`);
        returnBooks.push(bookName);
    }
    let count = 0;
    for(let i = 0; i < returnBooks.length; i++) {
        count++;
    }
    console.log("Tổng số sách đã được trả:", count);
    console.log("Danh sách sách đã trả:");
    for(let j = 0; j < returnBooks.length; j++) {
        console.log(`${j + 1}. ${returnBooks[j]}`);
    }
}