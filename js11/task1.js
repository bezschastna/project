function writeText1 (text, time) {
    function showText() {
        console.log(`${text}`)
    }
    setTimeout (showText, time)
} 
writeText1('Hello', 3000)



// other approaches



function writeText (text) {
    console.log(`${text}`)
}
setTimeout (writeText, 3000, 'Hello')



function writeText1 (text) {
    setTimeout (function () {
        console.log(`${text}`)
    }, 3000)
}
writeText1('Hello')
