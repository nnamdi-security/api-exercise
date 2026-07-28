async function getCountryInfo(name) {
    const response = await fetch('https://restcountries.com/v3.1/name/' + name);
    const data = await response.json();
    const country = data[0];
    consolelog(country.name.common);
}
getCountryInfo(Nigeria)

//Unable to complete this assignment because API is now deprecated and now requires a Key
