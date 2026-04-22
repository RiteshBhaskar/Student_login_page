# Connect: Student Management System

A premium, full-stack MERN student login and registration system featuring a modern, dark-mode glassmorphic UI.

## Tech Stack
- **Frontend**: React (Vite), Pure CSS
- **Backend**: Node.js, Express, MongoDB
- **Security**: JWT Authentication, bcrypt

## 🚀 Setup & Local Execution

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd <project-folder>
   ```

2. **Backend Setup**:
   1. Open terminal and navigate:
      ```bash
      cd backend
      ```
   2. Install dependencies:
      ```bash
      npm install
      ```
   3. Configure `.env` file from `.env.example` placeholder:
      ```env
      PORT=5001
      MONGO_URI=mongodb://localhost:27017/studentAuthDB
      JWT_SECRET=your_secret_hash_key
      ```
   4. Start backend development server:
      ```bash
      npm start
      ```
      (Assuming you have nodemon in package.json or using `node server.js` directly)

3. **Frontend Setup**:
   1. Open a new terminal and navigate:
      ```bash
      cd frontend
      ```
   2. Install dependencies:
      ```bash
      npm install
      ```
   3. Start frontend React app:
      ```bash
      npm run dev
      ```

4. **Experience the app**:
   - The frontend normally runs on `http://localhost:5173`.
   - The backend runs on `http://localhost:5000`.

---

## 🌍 Deployment Strategy

### Deploying the Backend on Render
1. Ensure your code is pushed to GitHub.
2. Sign in to [Render](https://render.com/).
3. Create a **New Web Service** and connect your GitHub repository.
4. Set the Root Directory to `backend` (if Render supports it, or configure start commands appropriately).
   - Build Command: `npm install`
   - Start Command: `node server.js`
5. Ensure to configure your **Environment Variables** in Render's dashboard to mirror your `.env` file (e.g., `PORT`, `MONGO_URI`, `JWT_SECRET`). Use a live MongoDB Atlas URI.

### Deploying the Frontend on Vercel
1. Sign in to [Vercel](https://vercel.com/) and create a **New Project**.
2. Connect your GitHub repository.
3. Keep the Root Directory as `frontend`.
4. Vercel automatically detects Vite configurations for build (`npm run build`) and output directory (`dist`).
5. In your `frontend/src/services/api.js`, update the `baseURL` to point to the live Render backend URL before pushing your final commit (or use Vite `.env` variables `VITE_API_BASE_URL`!).
   
   Example `api.js` for production:
   ```javascript
   const api = axios.create({
     baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
   });
   ```

## License
MIT
