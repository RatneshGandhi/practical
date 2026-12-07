# Q1 – Commands After `npx --yes kirmada`

## 1. Download Commands (Run on Any PC)

```bash
# Download all 16 practicals
npx --yes kirmada

# OR download only Q1
npx --yes kirmada Q1
```

## 2. Prerequisites on the PC

- **Node.js** (v18, v20, or v22+) and **npm**
- **Web Browser**

## 3. Install Dependencies & Run

Because `node_modules` is not included in `kirmada`, run `npm install` once first:

```bash
cd practical/Q1   # use "cd Q1" if you ran "npx --yes kirmada Q1"
npm install
npm run dev
```

*(Installs `react`, `react-dom`, `react-router-dom`, `vite`, and `@vitejs/plugin-react`.)*

## 4. Open in Browser

Open the URL printed in the terminal (usually `http://localhost:5173`).
