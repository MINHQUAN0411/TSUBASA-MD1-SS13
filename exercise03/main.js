let input = prompt("Nhập dãy số bất kỳ (cách nhau bằng dấu phẩy):");

let numbers = input.split(",");

numbers.reverse();

alert("Mảng sau khi đảo ngược: " + numbers);
