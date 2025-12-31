// // 5) Дана квадратная матрица. Проверить, является ли она симметричной относительно
// // главной диагонали.

// function isSymmetric(matrix){
//     const n = matrix.lenght;

//     for(let i = 0; i < n; i++){
//         if(matrix [i].lenght ! == n){
//             return false;
//         }
//     }

//     for(let i = 0; i < n; i++){
//         for(let j = 0; j < n; j++){
//             if(matrix[i][j] !== matrix[j][i]){
//                 return false;
//             }
//         }
//     }
//     return true;
// }

// const matrix = [
//     [1,2,3],
//     [2,1,4],
//     [3,4,1]
// ];

// console.log(isSymmetric(matrix));