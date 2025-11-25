// you can write to stdout for debugging purposes, e.g.
// console.log('this is a debug message');

function checkUniqueNums(stringNum) {
    // console.log(stringNum);
    var arrNum = stringNum.match(/.{1,1}/g);
    // console.log(arrNum);
    let tmp = [];
    // got unique str number

    for (var aa = 0; aa < arrNum.length; aa++) {
        if (tmp.indexOf(arrNum[aa]) === -1) {
            tmp.push(arrNum[aa]);
        }
    }
    // console.log(tmp.length);

    return tmp.length;
}

function solution(A) {
    // Implement your solution here
    let counter = 0;

    for (var i=0; i<A.length; i++) {
        let strEx = A[i].toString();
        let res = checkUniqueNums(strEx);
        if (res < 2) {
            counter++;
        }
    }
    return counter;
}

console.log(solution([123, 456, 789, 112, 223, 334, 445, 556, 667, 778, 889, 990, 111, 222])); // expect 4
console.log(solution([1, 2, 3, 4, 5])); // expect 5
console.log(solution([11, 22, 33, 44, 55])); // expect 5
console.log(solution([10, 20, 30, 40, 50])); // expect 0
console.log(solution([121, 131, 141, 151])); // expect 4
