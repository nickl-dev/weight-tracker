import "./types/express-session.js";
import "dotenv/config";
import app from "./app";
const PORT = process.env.port || 3000;

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});
