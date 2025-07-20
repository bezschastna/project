function sentence(a, b){
    if (a.length > b.length){
        return `${b} ${a} ${b}`
    } else if (a.length < b.length) {
        return `${a} ${b} ${a}`
    } else 
        {return 'Lengths of string are the same'}}

  console.log (sentence('I am developer', 'I am QA'))
  console.log (sentence('I am QA', 'I am developer'))
  console.log (sentence('I am QA', 'I am QA'))
  console.log (sentence('', 'I am QA'))