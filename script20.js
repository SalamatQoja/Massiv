// 23) Дан одномерный массив. Найти среднее арифметическое его элементов. Вывести на экран только те элементы массива, которые больше найденно  среднего арифметического.

const arr = [1, 2, 3, 4, 5, 6, 7];
let frank = arr.reduce((a,b) => a + b )/Math.max(...arr);

let found = frank + Math.max(...arr);

console.log(found, 'massiv element bolshe');
console.log(frank, 'sredniy arifmeticheskiy element');

