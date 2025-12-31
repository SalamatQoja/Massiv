// 11) Дан массив из N элементов в диапазоне [100;300]. Сжать массив, оставив в нем только те элементы, сумма цифр которых четная.

function compressArray(arr) {
    let compressedArr = [];
    for (let i = 0; i < arr.length; i++) {
      if (isSumOfDigitsEven(arr[i])) {
        compressedArr.push(arr[i]);
      }
    }
    return compressedArr;
  }
  
  function isSumOfDigitsEven(num) {
    let sum = 0;
    while (num > 0) {
      sum += num % 10;
      num = Math.floor(num / 10);
    }
    return sum % 2 === 0;
  }
  
  // Пример использования
  let arr = [100, 101, 102, 103, 200, 201, 202, 203, 300];
  let compressedArr = compressArray(arr);
  console.log(compressedArr); 

