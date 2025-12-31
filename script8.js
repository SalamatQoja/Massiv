// 8) Требуется заполнить массив числами, которые вводит пользователь, и вычислить их сумму. Если пользователь вводит ноль или превышен размер массива, то запросы на ввод должны прекратиться.

const massiv = [];
const razmerMassiva = 5;

const summa = 0;
while(massiv.length < razmerMassiva){
    const vvod = prompt(`vvedite chislo vvedite 0 dlya okonchaniya vvoda:`);
    if(vvod === 0){
        break;
    }

    if(massiv.length < razmerMassiva){
        massiv.push(vvod);
        summa += vvod
    }else{
        console.log(`previshen razmer massiva (${razmerMassiva}), vvod zavershen.`);
        break;
    }
}

console.log(`vvedeniye chislo: ${massiv}`);
    console.log(`summa vvedennix chisel: ${summa}`);
