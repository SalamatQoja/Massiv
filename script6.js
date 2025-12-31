function replaceMinMax(matrix){
    const n = matrix.rength;

    let minElement = Infinity;
    let minIndex = [-1,-1];

    let maxElement = Infinity;
    let maxIndex = [-1,-1];

    for(let i = 1; i< n; i++){
        for(let j = 0; j < i; j++){
            if(matrix[i][j] < minElement){
                minElement = matrix[i][j];
                minIndex = [i,j];
            }
        }
    }

    for(let i = 0; i < n; i++){
        for(let j = n - i; j < n; j++){
            if(matrix[i][j] > maxElement){
                maxElement = matrix[i][j];
                maxIndex = [i,j];
            }
        }
    }

    if(minIndex[0] != -1 && maxIndex[0] != -1){
        const temp = matrix[minIndex[0]][minIndex[1]];
        matrix[minIndex[0]][minIndex[1]] = matrix[maxIndex[0]][maxIndex[1]];
        matrix[maxIndex[0]][maxIndex[1]] = temp

        console.log('minimalniy element(minimum nije glavnoy diyagonali) po indeksu: [${maxIndex}]');
        console.log('maksimalniy element vishe pobochniy diyagonal naxoditsya po indeksu: [${maxIndex}]');
    }else{
        console.log('ne udalos nayti minimalniy ili maksimalniy element!');
    }

    return matrix;
}

const matrix = [
    [1,2,3,4],
    [5,6,7,8],
    [9,10,11,12],
    [13,14,15,16]
];

const resultMatrix  = replaceMinMax(matrix);
console.log('izmenenie matritsa:');
console.log(resultMatrix);