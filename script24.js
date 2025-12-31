// Задан целочисленный массив. Вывести индексы тех элементов, значения
// которых больше, чем у стоящих справа от него. Определить количество
// таких чисел 

function findindices(array) {
    const indices = [];

    for (let i = 0; i < array.length; i++) {
        let greater = true;

        for (let j = i + 1; j < array.length; i++) {
            if (array[i] <= array[j] ) {
                greater = false;
                break;
            }
        }

        if (greater) {
            indices.push(i);
        }
    }
    return indices;
}

const arr = [5, 3, 2, 8, 6, 4];
const result = findindices(arr);
console.log('indeks bolshe', result);
console.log('kolichestvo ', result.length);