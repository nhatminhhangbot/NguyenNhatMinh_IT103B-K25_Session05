let booksId = [];
let booksName = [];
let bookStatus = [];
let quantity = parseInt(prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay?"));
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
        while(true) {
            let choice = +prompt(`Chọn tình trạng ban đầu cho "${name}":
                1. Hỏng nhẹ
                2. Hỏng nặng
                3. Cần sửa gấp
            `);
            switch (choice) {
                case 1:
                    bookStatus.push("Hỏng nhẹ");
                    break;
                case 2:
                    bookStatus.push("Hỏng nặng");
                    break;
                case 3:
                    bookStatus.push("Cần sửa gấp");
                    break;
                default:
                    alert("Lựa chọn không hợp lệ, vui lòng nhập lại!");
                    continue;
            }
            break;
        }
    }
    console.log(`Danh sách hiện tại (${booksId.length} cuốn):`);
    for(let j = 0; j < booksId.length; j++) {
        console.log(`${j + 1}. ${booksId[j]} - ${booksName[j]} - ${bookStatus[j]}`);
    }
    while (true) {
        let action = +prompt(`Bạn muốn làm gì?
            1: Sửa tình trạng một cuốn sách
            2: Loại bỏ (xóa) một cuốn sách khỏi danh sách
            0: Kết thúc và in báo cáo cuối
        `);
        switch (action) {
            case 1:
                let searchId = prompt("Nhập mã sách cần sửa:");
                let foundIndex = -1;
                for(let k = 0; k < booksId.length; k++) {
                    if(booksId[k] === searchId) {
                        foundIndex = k;
                        break;
                    }
                }
                if(foundIndex !== -1) {
                    while(true) {
                        let newChoice = +prompt(`Chọn tình trạng mới:
                            1: Hỏng nhẹ
                            2: Hỏng nặng
                            3: Cần sửa gấp
                            4: Đã sửa xong
                            5: Loại bỏ
                        `);
                        switch (newChoice) {
                            case 1: 
                                bookStatus[foundIndex] = "Hỏng nhẹ"; 
                                break;
                            case 2: 
                                bookStatus[foundIndex] = "Hỏng nặng"; 
                                break;
                            case 3: 
                                bookStatus[foundIndex] = "Cần sửa gấp"; 
                                break;
                            case 4: 
                                bookStatus[foundIndex] = "Đã sửa xong"; 
                                break;
                            case 5: 
                                bookStatus[foundIndex] = "Loại bỏ"; 
                                break;
                            default:
                                alert("Lựa chọn không hợp lệ, vui lòng nhập lại!");
                                continue;
                        }
                        break;
                    }
                } else {
                    alert("Không tìm thấy mã sách này!");
                }
                break;
            case 2:
                let deleteId = prompt("Nhập mã sách cần xóa:");
                let deleteIndex = -1;
                for(let m = 0; m < booksId.length; m++) {
                    if(booksId[m] === deleteId) {
                        deleteIndex = m;
                        break;
                    }
                }
                if(deleteIndex !== -1) {
                    booksId.splice(deleteIndex, 1);
                    booksName.splice(deleteIndex, 1);
                    bookStatus.splice(deleteIndex, 1);
                } else {
                    alert("Không tìm thấy mã sách để xóa!");
                }
                break;
            case 0:
                break;
            default:
                alert("Lựa chọn không hợp lệ, vui lòng nhập lại!");
                continue;
        }
        console.log(`Danh sách cập nhật (${booksId.length} cuốn):`);
        for(let j = 0; j < booksId.length; j++) {
            console.log(`${j + 1}. ${booksId[j]} - ${booksName[j]} - ${bookStatus[j]}`);
        }
        break;
    }
}