function reverseStr(str) {
   return  str.split("").reverse().join("")
}

function count(str) {
    return str.length
}

function capit(s) {
    return s.split(" ").map(el=>el[0].toUpperCase()+el.slice(1)).join(" ")
}

console.log(capit("hello world"));