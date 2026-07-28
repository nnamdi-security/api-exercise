// async function advice() { 
//     const response = await fetch('https://api.adviceslip.com/advice');
//     const data = await response.json();
//     console.log(data.slip.advice);
// }

// advice()
// advice()
// advice()

async function catFact() {
    const response = await fetch('https://catfact.ninja/fact');
    const data = await response.json();
    console.log(data.fact);
}

catFact();
catFact();
catFact();