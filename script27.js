// 6) Задан целочисленный массив. Определить, образуют ли значения его
// элементов арифметическую прогрессию. Если «да» – вывести разность
// прогрессии, если «нет» – ответ «не образуют».

const deside = [4, 7, 10, 13, 16];
const add = [4, 7, 10, 13, 17];
const important = arr => {
    let d = arr[1] - arr[0];
    for(let i = 2; i < arr.length; i++)
        if ((arr[i] - arr[i - 1]) != d)
            return 0;
        return d;
}
console.log(important(deside) );
console.log(important(add) );
