function processArray(arr) {
    return {
        firstElement: arr[0],
        lastElement: arr[arr.length - 1],
        length: arr.length
    };
}

let result1 = processArray([4, 8, 12, 5, 20]);
console.log("Test 1 - Array of numbers:");
console.log(result1);

let result2 = processArray(["a", 2, "Hello", 6, [4, 5], "bye", {name: "Alice", score: 98}]);
console.log("\nTest 2 - Array with mixed types:");
console.log(result2);