// 10) В одномерном массиве (заполнение массива случайными числами от -50 до 49) найти сумму отрицательных элементов. Если эта сумма меньше -100, то необходимо прибавить к ней минимальный положительный элемент.
const arraySize = 50;
const randomArray = Array.from({ length: arraySize },() => Math.floor(Math.random() * 100) -50);

const negativSum = randomArray.reduce((sum, num) => num < 0 ? sum + num : sum, 0);

console.log('isxodniy massiv:', randomArray);
console.log('umma otritsatelniy element', negativSum);

if(negativSum < -100){
    const positivSum = randomArray.reduce((sum, num) => num > 0 ? sum + num: sum, 0);
    const finalSum = negativSum + positivSum;

    console.log('summa polojitelniy element:', positivSum);
    console.log('finalniy summa otsitsatelniy + polojitelniy:', finalSum);
}else{
    console.log('summa otsitsatelniy element bolshee ili ravna -100, izmenenie ne trebyuetsya');
}