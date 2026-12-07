# Q16 – Commands After `npx --yes kirmada`

## 1. Download Commands (Run on Any PC)

```bash
# Download all 16 practicals
npx --yes kirmada

# OR download only Q16
npx --yes kirmada Q16
```

## 2. Prerequisites on the PC

- **Node.js** (v18+ recommended) and **npm**
- **MongoDB Server** running locally on `mongodb://127.0.0.1:27017`

## 3. Install Dependencies & Run

Because `node_modules` is not included in `kirmada`, run `npm install` once first:

**Terminal 1 (Start API Server):**
```bash
cd practical/Q16   # use "cd Q16" if you ran "npx --yes kirmada Q16"
npm install
npm start
```

**Terminal 2 (Run CRUD Test Script):**
```bash
cd practical/Q16   # or cd Q16
npm test
```

*(Installs `express`, `mongodb`, and `dotenv`. Server runs at `http://localhost:5003`.)*
