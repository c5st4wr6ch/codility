/*
This is a demo task.

Write a function:

function solution(A);
content_copy

that, given an array A of N integers, returns the smallest positive integer (greater than 0) that does not occur in A.

For example, given A = [1, 3, 6, 4, 1, 2], the function should return 5.

Given A = [1, 2, 3], the function should return 4.

Given A = [−1, −3], the function should return 1.

Write an efficient algorithm for the following assumptions:

N is an integer within the range [1..100,000];
each element of array A is an integer within the range [−1,000,000..1,000,000].
*/

// you can write to stdout for debugging purposes, e.g.
// console.log('this is a debug message');

function solution(A) {
    // Implement your solution here

    // check for array size
    if (A.length < 1 || A.length > 100000) {
        return 1;
    }

    // sort the array
    const sortedA = A.sort();
    
    let smallestMissing = 1;
    // ideal array: 1,2,3,4,5,...
    for (let i = 0; i < sortedA.length; i++) {
        // console.log('checking ', sortedA[i]);

        // check for max value of integer in the array
        if (sortedA[i] > Math.abs(1000000)) {
            return 1;
        }

        if (sortedA[i] === smallestMissing) {
            // handle duplicate array values
            // console.log('found ', smallestMissing);
            smallestMissing++;
        }
    }
    
    return smallestMissing;
}

console.log(solution([1, 3, 6, 4, 1, 2])); // expect 5
console.log(solution([3, 2, 1])); // expect 4
console.log(solution([-1, -3])); // expect 1

// to run, type "node missing-integer.js"
