let input = prompt(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);
let result1 = input.split(" ").map(Number);
let result2 = result1.filter(num => num % 2 !== 0);
alert(result2.join(", "));