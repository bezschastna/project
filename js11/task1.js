function writeText1 (text, time) {
    function showText() {
        console.log(`${text}`)
    }
    setTimeout (showText, time)
} 
writeText1('Hello', 3000)



// another approach



function writeText (text) {
    console.log(`${text}`)
}
setTimeout (writeText, 3000, 'Hello')
