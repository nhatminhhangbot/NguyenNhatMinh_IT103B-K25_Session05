let booksId = [];
let booksName = [];
let booksCategory = [];
let inventoryQuantity = [];
let quantity = parseInt(prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay?"));
if(isNaN(quantity) || quantity <= 0) {
    alert("Vui lòng nhập một số nguyên dương hợp lệ.");
} else {
    for(let i = 1; i <= quantity; i++) {
        let id = "";
        while(true) {
            id = prompt(`Nhập mã sách thứ ${i}:`);
            if(id === null && id.trim() === "") {
                alert("Mã sách không được để trống!");
            } else if (booksId.includes(id)) {
                alert("Mã sách này đã tồn tại! Vui lòng nhập mã khác.");
            } else {
                break;
            }
        }
        booksId.push(id);
        let name = "";
        while(true) {
            name = prompt(`Nhập tên sách thứ ${i}:`);
            if(name !== null && name.trim() !== "") {
                break;
            }
            alert("Tên sách không được để trống!");
        }
        booksName.push(name);
        let category = prompt(`Nhập các thể loại của sách thứ ${i} (các thể loại cách nhau bởi dấu phẩy):`);
        booksCategory.push(category);
        let stock = 0;
        while(true) {
            stock = parseInt(prompt(`Nhập số lượng tồn kho của sách thứ ${i}:`));
            if(!isNaN(stock) && stock >= 0) {
                break;
            }
            alert("Số lượng tồn kho phải là số nguyên lớn hơn hoặc bằng 0!");
        }
        inventoryQuantity.push(stock);
    }
    let countProgramming = 0;
    for(let i = 0; i < booksCategory.length; i++) {
        if(booksCategory[i].toLowerCase().includes("lập trình")) {
            countProgramming++;
        }
    }
    console.log(`Tổng số sách thuộc thể loại 'Lập trình': ${countProgramming}`);
    let category = 0;
    for(let i = 0; i < booksCategory.length; i++) {
        let categoryString = booksCategory[i].toLowerCase();
        if(categoryString.includes("javascript") && categoryString.includes("web")) {
            category++;
        }
    }
    console.log(`Danh sách mã sách thuộc cả hai thể loại 'JavaScript' và 'Web': ${category}`);
    let minStockQuantity = 0;
    for(let i = 1; i < inventoryQuantity.length; i++) {
        if(inventoryQuantity[i] < inventoryQuantity[minStockQuantity]) {
            minStockQuantity = i;
        }
    }
    console.log("Loại sách có số lượng tồn kho thấp nhất:");
    console.log(`Mã sách: ${booksId[minStockQuantity]}, Tên sách: ${booksName[minStockQuantity]}, Tồn kho: ${inventoryQuantity[minStockQuantity]}`);
}