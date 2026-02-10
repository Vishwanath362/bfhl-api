import express from "express";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const OFFICIAL_EMAIL = "vishwanath2402.be23@chitkara.edu.in";

// ---------- Utils ----------

function fibonacci(n) {
  if (!Number.isInteger(n) || n < 0) throw new Error("Invalid fibonacci input");
  const res = [];
  let a = 0, b = 1;
  for (let i = 0; i < n; i++) {
    res.push(a);
    [a, b] = [b, a + b];
  }
  return res;
}

function isPrime(x) {
  if (x < 2) return false;
  for (let i = 2; i * i <= x; i++) {
    if (x % i === 0) return false;
  }
  return true;
}

function gcd(a, b) {
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return Math.abs(a);
}

function hcf(arr) {
  return arr.reduce((acc, val) => gcd(acc, val));
}

function lcm(arr) {
  const lcmTwo = (a, b) => Math.abs(a * b) / gcd(a, b);
  return arr.reduce((acc, val) => lcmTwo(acc, val));
}

// ---------- Routes ----------

app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: OFFICIAL_EMAIL
  });
});

app.post("/bfhl", async (req, res) => {
  try {
    const body = req.body;
    const keys = Object.keys(body);

    if (keys.length !== 1) {
      return res.status(400).json({
        is_success: false,
        official_email: OFFICIAL_EMAIL,
        error: "Request must contain exactly one key"
      });
    }

    const key = keys[0];
    let data;

    if (key === "fibonacci") {
      data = fibonacci(body.fibonacci);
    } 
    else if (key === "prime") {
      if (!Array.isArray(body.prime)) throw new Error("prime must be array");
      data = body.prime.filter(isPrime);
    } 
    else if (key === "lcm") {
      if (!Array.isArray(body.lcm) || body.lcm.length === 0) throw new Error("lcm must be array");
      data = lcm(body.lcm);
    } 
    else if (key === "hcf") {
      if (!Array.isArray(body.hcf) || body.hcf.length === 0) throw new Error("hcf must be array");
      data = hcf(body.hcf);
    } 
    else if (key === "AI") {
      if (typeof body.AI !== "string") throw new Error("AI must be string");

      try {
        const geminiRes = await axios.post(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.AI_API_KEY}`,
          {
            contents: [{
              role: "user",
              parts: [{ text: `Answer in a single word. ${body.AI}` }]
            }]
          },
          {
            headers: {
              "Content-Type": "application/json"
            }
          }
        );

        
        const text = geminiRes.data.candidates?.[0]?.content?.parts?.[0]?.text || "";
        data = text.trim().replace(/[.,]$/, ''); 
      } catch (apiError) {
        console.error("Gemini API Error:", apiError.response?.data || apiError.message);
        return res.status(500).json({
          is_success: false,
          official_email: OFFICIAL_EMAIL,
          error: "Failed to get response from AI service.",
          details: apiError.response?.data?.error || apiError.message
        });
      }
    } 
    else {
      return res.status(400).json({
        is_success: false,
        official_email: OFFICIAL_EMAIL,
        error: "Invalid key"
      });
    }

    res.status(200).json({
      is_success: true,
      official_email: OFFICIAL_EMAIL,
      data
    });

  } catch (err) {
    res.status(500).json({
      is_success: false,
      official_email: OFFICIAL_EMAIL,
      error: err.message
    });
  }
});

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});
