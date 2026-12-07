# Q14 – Using MongoDB Atlas (Step-by-Step Guide)

Use this guide if your college practical requires **MongoDB Atlas** (cloud MongoDB) instead of a local MongoDB server. No code changes are needed in `server.js`.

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
   - Copy the connection string:
     ```text
     mongodb+srv://student:<db_password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
     ```

---

## 2. Create `.env` Inside `Q14/`

Inside the `Q14` folder, create a file named `.env` (or copy `.env.example` to `.env`) and add your Atlas URI:

```env
MONGO_URI=mongodb+srv://student:YourPassword123@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
DB_NAME=bookstore_db
PORT=5001
```

> Never commit `.env` to GitHub (`.gitignore` already ignores `.env`).

---

## 3. Install Dependencies & Run `Q14`

**Terminal 1 (Start Express Server):**
```bash
cd Q14
npm install
npm start
```

You should see:
```text
Connected to MongoDB and ensured unique index on isbn.
Bookstore server running at http://localhost:5001
```

**Terminal 2 (Run Automated CRUD Test):**
```bash
cd Q14
npm test
```

---

## 4. How to Show Saved Books in MongoDB Atlas

> **Important:** `npm test` (`testCrud.js`) deletes its sample book at the end of the test. To keep a book visible in Atlas for your examiner, insert one using PowerShell/Postman without deleting it:

```powershell
Invoke-RestMethod -Uri "http://localhost:5001/books" -Method Post -ContentType "application/json" -Body '{"title":"Clean Code","author":"Robert C. Martin","isbn":"978-0132350884","publishedYear":2008,"genre":"Software Engineering","price":42.5}'
```

Then in **https://cloud.mongodb.com**:
1. Go to **Database → Browse Collections**.
2. Open database **`bookstore_db`** → collection **`books`**.
3. Click **Refresh** to show the inserted book document.

*(Alternative: Paste the `mongodb+srv://...` URI into **MongoDB Compass** and click **Connect**.)*

---

## 5. Common Atlas Errors & Solutions

- **`MongoServerSelectionError` / Connection timed out:**
  - Verify `0.0.0.0/0` is added under **Network Access** in Atlas.
- **`bad auth : authentication failed`:**
  - Check your username/password in `.env`, make sure `<db_password>` brackets `< >` were removed, and avoid special characters in the password.
- **`querySrv ETIMEOUT` on college network:**
  - The college firewall is blocking outbound Atlas traffic/port `27017`.
