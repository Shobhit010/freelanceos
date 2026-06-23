import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// API health endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Smart Insights generator running server-side
app.post("/api/insights", async (req, res) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(200).json({
        success: false,
        error: "Missing GEMINI_API_KEY",
        insights: `### 🧠 Smart Insights Waitlist
It looks like the \`GEMINI_API_KEY\` is not set in your Secrets panel yet. To activate automatic AI Financial Forecasting and Smart Operational Audits, please set up your Gemini API key in **Settings > Secrets**.

Here are some default tips for your active workload:
- **Concentration Alert**: You've got high financial dependency on a single client. Try to diversify your pipeline to minimize risks.
- **Invoice Hygiene**: 2 invoices are past due. Automate email nudges to recover 15% faster!
- **Tax Planning**: Estimate your upcoming tax slabs based on your current quarterly projections to standardise your savings.`
      });
    }

    const { clients, projects, invoices, expenses, goals, timeLogs } = req.body;

    const queryPrompt = `
You are an expert Freelance CFO and Business Optimization AI. Analyze the following freelancer's dashboard state and synthesize 4 highly professional, actionable, and specific strategic recommendations (Smart Insights).
Keep the tone encouraging, calm, structured, and direct (like a CFO from Apple Finance or Stripe).

Dashboard Data Summary:
- Clients: Count = ${clients?.length || 0}. Details: ${JSON.stringify(clients || [])}
- Projects: Count = ${projects?.length || 0}. Details: ${JSON.stringify(projects || [])}
- Invoices: Count = ${invoices?.length || 0}. Details: ${JSON.stringify(invoices || [])}
- Expenses: Total records = ${expenses?.length || 0}. Details: ${JSON.stringify(expenses || [])}
- Goals: Details: ${JSON.stringify(goals || {})}
- Time Logs: Details: ${JSON.stringify(timeLogs || [])}

Perform calculations on revenue ratios, dependency ratios (is one client paying >50%?), invoice collection speeds, average hourly rates, profit margins, and goal progress.

Format your response in beautifully written Markdown with these exact four sections. Be specific with numbers, calculations, and recommendations based on the data:
1. **📊 Financial Concentration Alert**: Highlight client concentration (e.g., if one client dominates, warn them and suggest contract expansion/pipeline filling).
2. **⏱ Productivity & Billing Leakage**: Audit their logged time vs. projects. Identify if they are under-pricing consulting or spending too much non-billable time.
3. **🧾 Collection Velocity & Cashflow**: Track their outstanding invoices vs. paid ones. Give tactical tips to accelerate payments.
4. **📈 Strategic Growth Roadmap**: Provide one concrete recommendation for increasing their rates, hitting their revenue goals, or cutting soft-hardware subscriptions.

Write direct and punchy recommendations without repeating this prompt. Do not use generic filler words.
`;

    // Initialize Gemini SDK with telemetry and provided key
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        }
      }
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: queryPrompt,
    });

    res.json({
      success: true,
      insights: response.text || "No insights generated. Try logging more data!"
    });
  } catch (error: any) {
    console.error("Gemini API Error in insights route:", error);
    res.status(500).json({
      success: false,
      error: error.message || "Failed to generate business insights."
    });
  }
});

// Configure Vite middleware in development or express static files in production
async function setupApp() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`FreelanceOS server actively running on http://localhost:${PORT}`);
  });
}

setupApp();
