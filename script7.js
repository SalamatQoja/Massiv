// 7) Найти максимальный элемент массива и его индекс (max_num   и   max_index).

function findMaxElement(arr){
    let max_num = arr[0];
    let max_index = 0;

    for(let i = 1; i < arr.length; i++){
        if(arr[i] > max_num){
            max_num = arr[i];
            max_index = i;
        }
    } 

    return{max_num, max_index}
}

const array = [3,5,7,2,8,1];
const result = findMaxElement(array);
console.log(`maksimalniy element: ${result.max_num}, indeks: ${result }`);
