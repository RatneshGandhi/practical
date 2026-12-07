# Q13 – Using MongoDB Atlas (Step-by-Step Guide)

Use this guide if your college practical requires **MongoDB Atlas** (cloud MongoDB) instead of a local MongoDB server. No code changes are needed in `inventory.js`.

---

## 1. Set Up MongoDB Atlas (One-Time Setup)

1. Sign in at **https://cloud.mongodb.com** and create a free **M0** cluster (if you don't already have one).
2. **Create a Database User:**
   - Go to **Security → Database Access → Add New Database User**.
   - Choose **Password** authentication.
   - Enter a username (e.g., `student`) and a **simple password using only letters and numbers** (avoid `@`, `#`, `:`, `/` so the connection string doesn't break).
   - Under Built-in Role, select **Read and write to any database** → click **Add User**.
3. **Allow Your Lab PC's IP Address:**
   - Go to **Security → Network Access → Add IP Address**.
   - Click **Allow Access from Anywhere** (`0.0.0.0/0`) → click **Confirm**.
4. **Get Your Connection String:**
   - Go to **Database → Connect → Drivers** (Node.js).
   - Copy the connection string. It looks like:
     ```text
     mongodb+srv://student:<db_password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
     ```

---

## 2. Create `.env` Inside `Q13/`

Inside the `Q13` folder, create a file named `.env` (or copy `.env.example` to `.env`) and add your Atlas URI (replace `<db_password>` with your actual password):

```env
MONGO_URI=mongodb+srv://student:YourPassword123@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
DB_NAME=electronics_store_db
```

> Never commit `.env` to GitHub (`.gitignore` already ignores `.env`).

---

## 3. Install Dependencies & Run `Q13`

```bash
cd Q13
npm install
node inventory.js
```

**Expected Terminal Output:**
- Connects to MongoDB Atlas, inserts 1 product (`insertOne`), inserts 5 products (`insertMany`), deletes 3 products from 2024 or earlier, and prints the 2 remaining Mobile Phones (`iPhone 16 Pro`, `Samsung Galaxy S25`).

---

## 4. How to Show the Database in MongoDB Atlas

1. Open **https://cloud.mongodb.com** → click **Database** → **Browse Collections**.
2. Open database **`electronics_store_db`** → collection **`products`**.
3. Click **Refresh** to show the 3 remaining documents (`iPhone 16 Pro`, `Samsung Galaxy S25`, `Dell XPS 15`).

*(Alternative: Paste the same `mongodb+srv://...` URI into **MongoDB Compass** and click **Connect**.)*

---

## 5. Common Atlas Errors & Solutions

- **`MongoServerSelectionError` / Connection timed out:**
  - Verify `0.0.0.0/0` is added under **Network Access** in Atlas.
- **`bad auth : authentication failed`:**
  - Check your username/password in `.env`, make sure `<db_password>` brackets `< >` were removed, and avoid special characters in the password.
- **`querySrv ETIMEOUT` or `ECONNREFUSED` on college network:**
  - The college firewall is blocking outbound Atlas DNS/port `27017`. Test on another network or ask lab staff if Atlas is whitelisted.
