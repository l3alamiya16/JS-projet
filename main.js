let str = "Travel";

let reversed = str.split("").reverse().join("");

console.log(reversed);


function count (word)  {
  
    console.log(word.length)
}

count('saha')

function Capitalize (sentence) {
    let arr = sentence.split(" ");
    for(i = 0; i < arr.length; i++) {
      arr[i] = arr[i][0].toUpperCase() + arr[i].slice(1)
    }
         return arr.join(' ');
         
}
console.log(Capitalize('hello world'))




function minMax(arr) {
    let min = Math.min(...arr);
    let max = Math.max(...arr);
    return [max, min];
}

function CalcSum(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}

function FilterArray(arr) {
    let result = [];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            result.push(arr[i]);
        }
    }

    return result;
}

function factorial(num) {
    let result = 1;

    for (let i = num; i > 0; i--) {
        result *= i;
    }

    return result;
}

console.log(minMax([3, 7, 1, 9, 5]));
console.log(CalcSum([3, 7, 1, 9, 5]));
console.log(FilterArray([3, 7, 1, 9, 5, 8, 10]));
console.log(factorial(5));

function fibonacci(n) {
    let sequence = [];

    let first = 0;
    let second = 1;

    for (let i = 0; i < n; i++) {
        sequence.push(first);

        let next = first + second;
        first = second;
        second = next;
    }

    return sequence;
}

console.log(fibonacci(10));


function isPrime(num) {
    if (num < 2) {
        return false;
    }
    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            return false;
        }
    }
    return true;
}

console.log(isPrime(2));
console.log(isPrime(7));
console.log(isPrime(10));
console.log(isPrime(17));
console.log(isPrime(1));