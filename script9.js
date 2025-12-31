// 9) Дан массив из 50 элементов и лежат в диапазоне от -50 до 49 включительно.  Требуется из одного массива скопировать в другой массив значения в диапазоне от -5 до 5 включительно и подсчитать их количество.

const arraySize = 50;
const originalArray = Array.from({ length: arraySize }, () => Math.floor(Math.random() * 100) - 50);

const filteredArray = originalArray.filter(num => num >= -5 && num <= 5);

const count = filteredArray.length;

console.log('isxodniy massiv:', originalArray);
console.log('otfiltrovat massiv', filteredArray);
console.log('kolichestvo element v diyapazone ot -5 do 5:', count);

