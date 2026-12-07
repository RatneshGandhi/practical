# Q15 – Commands After `npx --yes kirmada`

## 1. Download Commands (Run on Any PC)

```bash
# Download all 16 practicals
npx --yes kirmada

# OR download only Q15
npx --yes kirmada Q15
```

## 2. Prerequisites on the PC

- **Node.js** (v18+ recommended) and **npm**
- **MongoDB Server** running locally on `mongodb://127.0.0.1:27017`
- **Web Browser**

## 3. Install Dependencies & Run

Because `node_modules` is not included in `kirmada`, run `npm install` once first:

**Terminal 1 (Start Backend + Frontend Server):**
```bash
cd practical/Q15   # use "cd Q15" if you ran "npx --yes kirmada Q15"
npm install
npm start
```

**Browser:** Open `http://localhost:5002` to view doctors, book appointments, and cancel appointments.

**Terminal 2 (Optional API Test Script):**
```bash
cd practical/Q15   # or cd Q15
npm test
```

*(Installs `express`, `mongodb`, `cors`, and `dotenv`.)*
