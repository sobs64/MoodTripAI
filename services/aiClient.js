export async function generateTrip(data) {
  console.log("aiClient: Sending request to backend...", data);
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000); // 30s timeout

    const response = await fetch("http://192.168.0.105:5000/generate", {
      // replace with your computer's LAN IP
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    console.log("aiClient: Response status:", response.status);
    const text = await response.text();
    console.log("aiClient: Response text (truncated):", text.substring(0, 100));

    try {
      return JSON.parse(text);
    } catch (e) {
      console.error("aiClient: Failed to parse JSON", e);
      throw new Error("Invalid JSON response from server");
    }
  } catch (error) {
    console.error("aiClient: Network/Fetch Error:", error);
    throw error;
  }
}
