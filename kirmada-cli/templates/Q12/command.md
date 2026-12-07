# Q12 – Commands After `npx --yes kirmada`

## 1. Download Commands (Run on Any PC)

```bash
# Download all 16 practicals
npx --yes kirmada

# OR download only Q12
npx --yes kirmada Q12
```

## 2. Prerequisites on the PC

- **Node.js** (any version, e.g., v14+)

> **No `npm install` needed** — uses Node.js's global `Buffer` class.

## 3. Run the Program

```bash
cd practical/Q12   # use "cd Q12" if you ran "npx --yes kirmada Q12"
node bufferExample.js
```

## 4. Expected Output

```text
<Buffer 48 65 6c 6c 6f>
Hello
{ type: 'Buffer', data: [ 72, 101, 108, 108, 111 ] }
AAAAAAAAAA
BAAAAAAAAA
Hello World
```
