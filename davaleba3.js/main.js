function number(a,b ){
    return a > b ? a:b;
}
console.log(number(5,8));


function square(a){
    return a * a;
}
console.log(square(4));


function fullName(name,lname){
    return name + " " + lname;
}
console.log(fullName("საბა","შირინოვი"));


function findMax (numbers) {
    let max = numbers[0];
    for (let i = 1; i <numbers.length; i++){
        if (numbers[i] >max){
            max = numbers[i];
        }
    }
    return max
}
const numbers = [10,20,30,40,50,60];
console.log(findMax(numbers));






function countPositive(num){
    let positive = 0;
    for (let i = 0 ;i < num.length; i++){
        if(num[i]>0)
        positive++;
    }
    return positive;
}

console.log(countPositive([-1,-2,4,-5,7,8,9,-10,5]));







