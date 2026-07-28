async function test() { const response = await fetch('https://api.adviceslip.com/advice'); const data = await response.json(); console.log('It works! Advice:', data.slip.advice); } test();

async function advice() { 
    const response = await fetch('https://api.adviceslip.com/advice');
    const data = await response.json();
    console.log(data.slip.advice);
}

advice()
advice()
advice()