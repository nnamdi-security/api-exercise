async function loadDashboard(){
    try{
        const [adviceResponse, catResponse, countryResponse] = promise.all([
        fetch('https://api.adviceslip.com/advice'),
        fetch('https://catfact.ninja/fact'),
        fetch('https://restcountries.com/v3.1/name/nigeria')
    ]);
    

    if (!adviceResponse.ok) throw new Error(`Advice API failed: ${adviceResponse.status}`);
    if (!catResponse.ok) throw new Error(`cat API failed: ${catResponse.status}`);
    if (!countryResponse.ok) throw new Error(`country API failed: ${countryResponse.status}`);

    const [adviceData, catData, countryData] = await promise.all([
        adviceResponse.json(),
        catResponse.json(),
        countryResponse.json()
    ]);

    const advice = adviceData.slip.advice;
    const fact = catData.fact;
    const country = countryData[0].name.common;
    const capital = countryData[0].capital[0];

    return {ok: true, data: {advice, fact, country, capital}};
    
    } catch(error){
        return {ok: false, message: error.message};
    }
}
const dashboard = await loadDashboard();

console.log('=============== Your Daily Dashboard ===============');
console.log(`Advice: ${dashboard.advice}`);
console.log(`Fact: ${dashboard.fact}`);
console.log(`Country: ${dashboard.country} (${dashboard.capital})`);


//Bonus step

async function loadSequential() {
  const adviceRes = await fetch('https://api.adviceslip.com/advice');
  const adviceData = await adviceRes.json();

  const catRes = await fetch('https://catfact.ninja/fact');
  const catData = await catRes.json();

  const countryRes = await fetch('https://restcountries.com/v3.1/name/nigeria');
  const countryData = await countryRes.json();

  return {
    advice: adviceData.slip.advice,
    fact: catData.fact,
    country: countryData[0].name.common
  };
}

async function timeComparison() {
    const t0 = Date.now();
    await loadDashboard();
    const t1 = Date.now();
    console.log(`Promise all time: ${t1 - t0}`);

    const t2 = Date.now();
    await loadSequential();
    const t3 = Date.now();
    console.log(`Sequential loading: ${t2 - t3}`);
}
timeComparison();

