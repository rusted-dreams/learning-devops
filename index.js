import express from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.json({ message: "Hello! learning devops this time..." });
})

app.get("/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString(), uptime: process.uptime(), memoryUsage: process.memoryUsage(), cpuUsage: process.cpuUsage(),  message: "server up and healthy!" });
}
)

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});