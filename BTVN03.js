let booksId = [];
let booksName = [];
let inventoryQuantity = [];
let quantity = parseInt(prompt("Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay?"));
if(isNaN(quantity) || quantity <= 0) {
    alert("Vui lòng nhập một số nguyên dương hợp lệ.");
} else {
    for(let i = 1; i <= quantity; i++) {
        let id = "";
        while(true) {
            id = prompt(`Nhập mã sách thứ ${i}:`);
            if(id !== null && id.trim() !== "") {
                break;
            }    
            alert("Mã sách không được để trống!");
        }
        let name = "";
        while(true) {
            name = prompt(`Nhập tên sách thứ ${i}:`);
            if(name !== null && name.trim() !== "") {
                break;
            }    
            alert("Tên sách không được để trống!");
        }
        let stock = -1;
        while(true) {
            let stockQuantity = prompt(`Nhập số lượng tồn kho của sách "${name}":`);
            stock = parseInt(stockQuantity);
            if(!isNaN(stock) && stock >= 0) {
                break;
            } 
            alert("Số lượng tồn kho phải là số nguyên lớn hơn hoặc bằng 0!");
        }
        booksId.push(id);
        booksName.push(name);
        inventoryQuantity.push(stock);
    }
    console.log(`Danh sách sách cần xem xét bổ sung (${booksId.length} loại):`);
    for(let j = 0; j < booksId.length; j++) {
        console.log(`${j + 1}. Mã: ${booksId[j]} - Tên: ${booksName[j]} - Còn: ${inventoryQuantity[j]} bản`);
    }
    let stockCount = 0;
    for(let k = 0; k < inventoryQuantity.length; k++) {
        if(inventoryQuantity[k] <= 5) {
            stockCount++;
        }
    }
    console.log(`Số sách có tồn kho ≤ 5 bản: ${stockCount} loại`);
    let outOfStock = "";
    for(let m = 0; m < inventoryQuantity.length; m++) {
        if(inventoryQuantity[m] === 0) {
            if(outOfStock === "") {
                outOfStock = `${booksId[m]}`;
            } else {
                outOfStock = `${outOfStock}, ${booksId[m]}`;
            }
        }
    }
    console.log("Các mã sách đã hết hàng (0 bản):", outOfStock);
}