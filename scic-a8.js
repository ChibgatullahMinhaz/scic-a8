
//Problem 1: Reverse a String
const reverseString = (str) => {
    const reverse = str.split('').reverse().join('')
    return reverse;
}

// const reverseOutput = reverseString('hello');
// console.log(reverseOutput)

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

// const count = vowelCount('programming');
// console.log(count)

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
const biggestNumberOutput = findBiggestNumber([5, 1, 9, 3]);
console.log(biggestNumberOutput)

// Problem 5: Remove Duplicates from an Array


//Problem 6: Sum of All Numbers in an Array

//Problem 7: Find Even Numbers in an Array



// Problem 8: Capitalize First Letter of Each Word


// Problem 9: Find the Factorial of a Number


//Problem 10: PingPong Challenge