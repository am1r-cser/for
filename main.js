const writeNum = prompt('Введите число');

for(let i = 1; i <= writeNum;i++ ){
    if(i == 1) {
        console.log(i + ' banana');
        
    }else {
        console.log(i + ' bananas');
        
    }
    
}

const pr = prompt('Введите число');
let even = 0;
let summa = 0;

for(let i = 0; i <= pr;i++) {
    if (i %2 == 0) {
        even++;
        summa += i;
        console.log(i);
        
    }
}

console.log('Сумма четных чисел:', summa);



const num = prompt('Введите число');
const degree = prompt('Введите степень');

let result = 1;


for(let i = 0; i < degree;i++) {
    result *= num
}

alert('Ответ: ' + result)



