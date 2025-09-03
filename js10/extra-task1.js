// Given 2 strings, a and b, return a string of the form short+long+short,
// with the shorter string on the outside and the longer string on the inside.
// The strings will not be the same length, but they may be empty ( zero length ).

// function solution(a,b) {
//     if (a.length === b.length) {
//         return "lengths of strings are the same"
//     } else
//     if (a.length > b.length) {
//         return `${b}${a}${b}` }
//         else return `${a}${b}${a}`

//     }

function solution(a, b) {
  if (a.length < b.length) {
    return a + b + a;
  } else {
    return b + a + b;
  }
}
console.log(solution("me", "i"));
console.log(solution("me", ""));
