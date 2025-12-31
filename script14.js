// 15) Заполнить массив из 12 элементов случайными числами в интервале [-12..12] и выполнить циклический сдвиг ВПРАВО на 4 элемента.

const firstname = [1,3,4,5,8,12];

// while( firstname > 12){
//     firstname++;
//     continue;
//     if( firstname % 2 == 0){   
//     }
// }

console.log(firstname.splice(2,4) );