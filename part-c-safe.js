async function safeFetch(url) {
    try{
        const response = await fetch(url);
        
        if (!response.ok){
            throw new Error(`response ${response.status}`)
        }

        const data = await response.json(); 
        return {ok: true, data};
        
    }
    catch (error){
         return {ok: false, message: error.message};
    }
}

 const good = await safeFetch('https://restcountries.com/v3.1/name/nigeria');
 const badName = await safeFetch('https://restcountries.com/v3.1/name/zzzzz');
 const badSite = await safeFetch('https://not-a-real-site-xyz.com');
 
console.log('1. Good URL:') 
console.log(good);

console.log('2. Bad name:');
console.log(badSite);

console.log('3. Bad site:');
console.log(badName);
