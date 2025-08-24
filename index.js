const express = require("express");
const axios = require("axios");

const app = express();
const PORT = process.env.PORT || 3000;

// שימי את ה-API Key שלך כ-Environment Variable ב-Render (לא בקוד!)
const RENDER_API_KEY = process.env.RENDER_API_KEY;

app.get("/services", async (req, res) => {
  try {
    const response = await axios.get("https://api.render.com/v1/services", {
      headers: {
        Authorization: `Bearer ${RENDER_API_KEY}`,
      },
    });
    res.json(response.data);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Failed to fetch services" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
