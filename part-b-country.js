async function getCountryInfo(name) {
    const response = await fetch('https://restcountries.com/v3.1/name/' + name);
    const data = await response.json();
    const country = data[0];
    consolelog(country.name.common);
}
getCountryInfo(Nigeria)

//Unable to complete this part because when I tried accessing the API specified in the assignment (https://restcountries.com/v3.1/name/Nigeria), it returns a deprecation message indicating that v3.1 has been retired." The new API requires a key
