const numbers = [10, 20, 30, 40, 50];

let userNumber = Number(prompt("Nhập một số bất kỳ:"));

let isFound = false;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === userNumber) {
        isFound = true;
        break;
    }
}

if (isFound) {
    alert("Bingo");
} else {
    alert("Chúc bạn may mắn lần sau");
}
