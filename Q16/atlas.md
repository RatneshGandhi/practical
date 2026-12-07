# Q16 – Using MongoDB Atlas (Step-by-Step Guide)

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

## 2. Create `.env` Inside `Q16/`

Inside the `Q16` folder, create a file named `.env` (or copy `.env.example` to `.env`) and add your Atlas URI:

```env
MONGO_URI=mongodb+srv://student:YourPassword123@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
DB_NAME=university_db
PORT=5003
```

> Never commit `.env` to GitHub (`.gitignore` already ignores `.env`).

---

## 3. Install Dependencies & Run `Q16`

**Terminal 1 (Start Express Server):**
```bash
cd Q16
npm install
npm start
```

You should see:
```text
Connected to MongoDB and ensured unique indexes on studentId & email.
University Student API running at http://localhost:5003
```

**Terminal 2 (Run Automated CRUD Test):**
```bash
cd Q16
npm test
```

---

## 4. How to Show Saved Students in MongoDB Atlas

> **Important:** `npm test` (`testCrud.js`) deletes its test students at the end of the test. To keep a student record visible in Atlas for your examiner, insert one using PowerShell/Postman without deleting it:

```powershell
Invoke-RestMethod -Uri "http://localhost:5003/students" -Method Post -ContentType "application/json" -Body '{"studentId":"STU-101","name":"Aarav Joshi","email":"aarav.joshi@university.edu","course":"B.Tech CS","year":2,"isEnrolled":true}'
```

Then in **https://cloud.mongodb.com**:
1. Go to **Database → Browse Collections**.
2. Open database **`university_db`** → collection **`students`**.
3. Click **Refresh** to show the student record.

*(Alternative: Paste the `mongodb+srv://...` URI into **MongoDB Compass** and click **Connect**.)*

---

## 5. Common Atlas Errors & Solutions

- **`MongoServerSelectionError` / Connection timed out:**
  - Verify `0.0.0.0/0` is added under **Network Access** in Atlas.
- **`bad auth : authentication failed`:**
  - Check your username/password in `.env`, remove `< >` around the password, and use only letters/numbers in the password.
- **`querySrv ETIMEOUT` on college network:**
  - The college firewall is blocking outbound Atlas traffic/port `27017`.
