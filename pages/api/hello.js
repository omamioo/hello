// Example serverless API route for Vercel / Next.js
export default function handler(req, res) {
  res.status(200).json({ message: 'Hello from API', time: new Date().toISOString() })
}
