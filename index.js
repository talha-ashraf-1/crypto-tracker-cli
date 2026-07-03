// import readline from "readline";

// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout
// });

async function getCryptoReport(coin) {
    try{
        const crypto_api = `https://api.coingecko.com/api/v3/simple/price?ids=${coin}&vs_currencies=usd&include_24hr_change=true&include_market_cap=true`
        const api_response = await fetch(crypto_api);
        const api_data = await api_response.json();

        if(api_response.status === 429){
            throw new Error("Rate limit hit — wait 60 seconds and try again");
        }
        if(!api_data[coin]){
            throw new Error(`Coin ${coin} Not Found`);
        }

        console.log("\n  ---   Coin  Report   ---  \n");
        console.log(coin, " Price  : ", api_data[coin].usd);
        console.log(coin, " 24h  change : ", api_data[coin].usd_24h_change, "%");
        console.log(coin, " Market  Cap : ", api_data[coin].usd_market_cap);

        if(api_data[coin].usd_24h_change > 5){
            console.warn("  Coin  Is  Pumping ");
        } else if(api_data[coin].usd_24h_change < -5){
            console.warn("  Coin  Is  Dumping ");
        } else {
            console.log("  No  Major  Movement  !~!  \n");
        }
        return {
            coin,
            price: api_data[coin].usd,
            change_24h: api_data[coin].usd_24h_change,
            market_cap: api_data[coin].usd_market_cap
        };
    } catch(err) {
        console.error("Error Message:  ", err.message);
        return null;
    }
}
// rl.question("\n    --->   Enter Coin Name:  ", async(coin) => {
//     await getCryptoReport(coin);
//     rl.close();
// })

const coins = ["pax-gold", "ethereum", "solana", "bitcoin"];  
const results = (await Promise.all(
    coins.map( c => getCryptoReport(c) )
)).filter(Boolean);

console.log(results);