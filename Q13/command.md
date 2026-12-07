# Q13 – Commands After `npx --yes kirmada`

## 1. Download Commands (Run on Any PC)

```bash
# Download all 16 practicals
npx --yes kirmada

# OR download only Q13
npx --yes kirmada Q13
```

## 2. Prerequisites on the PC

- **Node.js** (v16.20.1+ or v18+ recommended) and **npm**
- **MongoDB Server** running locally on `mongodb://127.0.0.1:27017`

## 3. Install Dependencies & Run

Because `node_modules` is not included in `kirmada`, run `npm install` once first:

```bash
cd practical/Q13   # use "cd Q13" if you ran "npx --yes kirmada Q13"
npm install
node inventory.js
```

*(Installs `mongodb` and `dotenv`. Optional: copy `.env.example` to `.env` if using a custom `MONGO_URI`.)*
