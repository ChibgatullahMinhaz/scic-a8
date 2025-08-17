
//Problem 1: Reverse a String
const reverseString = (str) => {
    const reverse = str.split('').reverse().join('')
    return reverse;
}

const reverseOutput = reverseString('hello');
console.log(reverseOutput)

// Problem 2: Count Vowels in a String
const vowels = ["a", "e", "i", "o", "u"]
const vowelCount = (str) => {
    let totalVowel = 0;
    for (let latter of str.toLowerCase()) {
        if (vowels.includes(latter)) {
            totalVowel++;
        }
    }
    return totalVowel;
}

const count = vowelCount('programming');
console.log(count)

//Problem 3: Check for Palindrome
const checkPalindrome = (str) => {
    const rev = str.split('').reverse().join('');
    if (rev == str) {
        return true;
    }
    return false
}

const checkPalindromeOutput = checkPalindrome('madam');
console.log(checkPalindromeOutput)

//Problem 4: Find the Maximum Number

const findBiggestNumber = (arr) => {
    const bigNumber = Math.max(...arr);
    return bigNumber
}
const biggestNumberOutput = findBiggestNumber([5, 1, 9, 3, 10]);
console.log(biggestNumberOutput)

// Problem 5: Remove Duplicates from an Array
const removeDuplicates = (arr) => {
    const uniqArray = [];

    for (const element of arr) {
        if (!uniqArray.includes(element)) {
            uniqArray.push(element)
        }
    }
    return uniqArray;
}
const uniq = removeDuplicates([1, 2, 2, 3, 4, 4])
console.log(uniq)
// another way  for remove duplicates

const removeDuplicatesAnotherWay = (arr) => {
    const uniq = [...new Set(arr)]
    return uniq;
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4]))

//Problem 6: Sum of All Numbers in an Array
const sumOfNumbers = (arr) => {
    let sum = 0
    for (const number of arr) {
        sum += number
    }
    return sum
}
console.log(sumOfNumbers([1, 2, 3, 4]))
//Problem 7: Find Even Numbers in an Array
const findEvenNumber = (arr) => {
    const even = [];
    for (const number of arr) {
        if (number % 2 == 0) {
            even.push(number)
        }
    }
    return even
}
console.log(findEvenNumber([1, 2, 3, 4, 5, 6]))

// Problem 8: Capitalize First Letter of Each Word
const capitalizeFirstLatter = (sentence) => {
    const world = sentence.split(' ');
    let capitalizeSentence = [];
    for (const sen of world) {
        const fistChar = sen.charAt(0).toUpperCase();
        const remainingChar = sen.slice(1)
        capitalizeSentence.push(fistChar + remainingChar)
    }
    const stringSentence = capitalizeSentence.join(' ')
    return stringSentence;
}
console.log(capitalizeFirstLatter("hello world"))
// Problem 9: Find the Factorial of a Number
const factorial = (number) => {
    if (number < 0) {
        return "it's a negative number"
    }
    if (number === 0 || number === 1) {
        return 1
    }

    let result = 1;

    for (let index = 2; index <= number; index++) {
        result = result * index;

    }
    return result;
}
console.log(factorial(5))
//Problem 10: PingPong Challenge
const pingPong = () => {
    for (let i = 1; i <= 20; i++) {
        if (i % 5 == 0 && i % 3 == 0) {
            console.log('PingPong')
        } else if (i % 5 == 0) {
            console.log('Pong')
        } else if (i % 3 == 0) {
            console.log('Ping')
        } else {
            console.log(i)
        }
    }
}
pingPong()