let arr = [1, 2, 3, 4, 5];

console.log("Original Array:", arr);

// push() - Add element at the end
arr.push(6);
console.log("After push(6):", arr);

// pop() - Remove last element
arr.pop();
console.log("After pop():", arr);

// shift() - Remove first element
arr.shift();
console.log("After shift():", arr);

// unshift() - Add element at the beginning
arr.unshift(1);
console.log("After unshift(1):", arr);

// includes() - Check if an element exists
console.log("Includes 3:", arr.includes(3));
console.log("Includes 10:", arr.includes(10));

// indexOf() - Find index of an element
console.log("Index of 4:", arr.indexOf(4));
console.log("Index of 10:", arr.indexOf(10)); // -1 if not found

// reverse() - Reverse the array
arr.reverse();
console.log("After reverse():", arr);

// sort() - Sort in ascending order
let numbers = [50, 20, 100, 10, 5];
numbers.sort((a, b) => a - b);
console.log("Sorted Array:", numbers);

// concat() - Merge arrays
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let merged = arr1.concat(arr2);
console.log("Merged Array:", merged);

// join() - Convert array to string
console.log("Joined Array:", arr1.join("-"));


// --------------------
// Advanced Methods
// --------------------

let nums = [1, 2, 3, 4, 5];

// map() - Transform each element
let squares = nums.map(num => num * num);
console.log("Squares:", squares);

// filter() - Filter elements
let even = nums.filter(num => num % 2 === 0);
console.log("Even Numbers:", even);

// find() - Find first matching element
let firstEven = nums.find(num => num % 2 === 0);
console.log("First Even:", firstEven);

// reduce() - Reduce array to a single value
let sum = nums.reduce((total, num) => total + num, 0);
console.log("Sum:", sum);