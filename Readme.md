# 💰 Crypto Tracker CLI

A Node.js command-line tool that fetches real-time price, 24-hour change, and market cap for multiple cryptocurrencies **in parallel** — powered by the free [CoinGecko API](https://www.coingecko.com/en/api).

Built as part of a Node.js learning journey to practice `Promise.all`, parallel async execution, and API rate-limit handling.

## Features

- 📊 Fetches price, 24h % change, and market cap for multiple coins at once
- ⚡ Runs all requests in parallel using `Promise.all` — no sequential waiting
- 📈 Flags coins as **Pumping** (up more than 5% in 24h) or **Dumping** (down more than 5%)
- ⚠️ Handles CoinGecko rate limits (HTTP 429) and invalid coin names gracefully
- 🆓 No API key or sign-up required

## Demo

```
  ---   Coin  Report   ---

pax-gold  Price  :  2415.32
pax-gold  24h  change :  0.42 %
pax-gold  Market  Cap :  892345123
  No  Major  Movement  !~!

  ---   Coin  Report   ---

ethereum  Price  :  3210.87
ethereum  24h  change :  6.12 %
ethereum  Market  Cap :  386201938201
  Coin  Is  Pumping
```

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher (uses the built-in `fetch` API)

## Installation

```bash
git clone https://github.com/talha-ashraf-1/crypto-tracker-cli.git
cd crypto-tracker-cli
```

No dependencies to install — this project uses only built-in Node.js features.

## Usage

Edit the `coins` array in `index.js` with any coin IDs you want to track (must match [CoinGecko's coin ID format](https://api.coingecko.com/api/v3/coins/list), e.g. `"bitcoin"`, `"ethereum"`, `"solana"`):

```javascript
const coins = ["pax-gold", "ethereum", "solana", "bitcoin"];
```

Then run:

```bash
node index.js
```

The app will fetch and print a report for each coin.

## How It Works

1. Takes a list of coin IDs
2. Sends all requests to the CoinGecko API **in parallel** via `coins.map()` + `Promise.all`, instead of awaiting each one sequentially
3. For each coin, prints current price (USD), 24-hour percentage change, and market cap
4. Flags significant price movement (>5% up or down) with a warning label
5. Handles errors per-coin — one failed or rate-limited request doesn't stop the others from reporting

## Project Structure

```
crypto-tracker-cli/
├── index.js       # Main application logic
└── README.md
```

## Error Handling

- Invalid or misspelled coin IDs return a clear `Coin Not Found` message instead of crashing
- CoinGecko rate limiting (HTTP 429) is detected and reported with guidance to wait and retry
- Each coin's request is wrapped in its own `try/catch`, so one failure doesn't break the batch

## Built With

- Node.js
- [CoinGecko API](https://www.coingecko.com/en/api)
- Native `fetch` — no external packages

## Author

**Muhammad Talha**
[GitHub](https://github.com/talha-ashraf-1)

## License

This project is open source and available under the [MIT License](LICENSE).