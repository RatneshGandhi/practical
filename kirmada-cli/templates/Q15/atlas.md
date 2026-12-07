# Q15 – Using MongoDB Atlas (Step-by-Step Guide)

Use this guide if your college practical requires **MongoDB Atlas** (cloud MongoDB) instead of a local MongoDB server. No code changes are needed in `backend/server.js`.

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

## 2. Create `.env` Inside `Q15/`

Inside the `Q15` folder, create a file named `.env` (or copy `.env.example` to `.env`) and add your Atlas URI:

```env
MONGO_URI=mongodb+srv://student:YourPassword123@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
DB_NAME=clinic_db
PORT=5002
```

> Never commit `.env` to GitHub (`.gitignore` already ignores `.env`).

---

## 3. Install Dependencies & Run `Q15`

```bash
cd Q15
npm install
npm start
```

You should see:
```text
Seeded sample doctor records into 'doctors' collection.
Connected to MongoDB successfully.
Clinic Appointment API running at http://localhost:5002
```

- **Open in Browser:** Go to `http://localhost:5002` to view doctors, book an appointment, and cancel appointments.
- **Optional API Test (Terminal 2):**
  ```bash
  cd Q15
  npm test
  ```

---

## 4. How to Show the Database in MongoDB Atlas

1. Book an appointment from the UI at `http://localhost:5002` (do not cancel it yet if you want to show it stored in Atlas).
2. Open **https://cloud.mongodb.com** → **Database → Browse Collections**.
3. Open database **`clinic_db`**:
   - Collection **`doctors`**: Shows the 4 seeded specialist doctors.
   - Collection **`appointments`**: Shows the booked appointment(s).

*(Alternative: Paste the `mongodb+srv://...` URI into **MongoDB Compass** and click **Connect**.)*

---

## 5. Common Atlas Errors & Solutions

- **`MongoServerSelectionError` / Connection timed out:**
  - Verify `0.0.0.0/0` is added under **Network Access** in Atlas.
- **`bad auth : authentication failed`:**
  - Check your username/password in `.env`, remove `< >` around the password, and use only letters/numbers in the password.
- **`querySrv ETIMEOUT` on college network:**
  - The college firewall is blocking outbound Atlas traffic/port `27017`.
