import connectDB from "@/lib/db";
import Product from "@/models/Product";
import OpenAI from "openai";

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const safeParseJSON = (text) => {
  try {
    return JSON.parse(text);
  } catch (error) {
    const trimmed = text.trim();
    const jsonMatch = trimmed.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[0]);
      } catch (e) {
        return null;
      }
    }
    return null;
  }
};

export async function POST(request) {
  const apiKey = process.env.OPENROUTER_API_KEY;

  const payload = await request.json();
  const query = typeof payload?.query === "string" ? payload.query.trim() : "";

  await connectDB();

  if (!query) {
    const products = await Product.find().limit(100);
    return Response.json(products);
  }

  const client = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey,
  });
  let searchTerms = [query];

  try {
    const aiRes = await client.chat.completions.create({
      model: "openai/gpt-oss-120b:free",
      temperature: 0.2,
      max_tokens: 120,
      messages: [
        {
          role: "system",
          content:
            "You are a search assistant for an e-commerce marketplace. Extract the most relevant keywords and category from a user search query. Output only valid JSON and nothing else.",
        },
        {
          role: "user",
          content: `Search query: "${query}"\n\nReturn JSON in this shape:\n{\n  "keywords": ["...", "..."],\n  "category": "optional category string"\n}`,
        },
      ],
    });

    const text = aiRes.choices?.[0]?.message?.content?.trim() || "";
    const parsed = safeParseJSON(text);

    if (parsed && Array.isArray(parsed.keywords) && parsed.keywords.length > 0) {
      const keywords = parsed.keywords.map((item) => (typeof item === "string" ? item.trim() : "")).filter(Boolean);
      searchTerms = [...new Set([...keywords, parsed.category, query].filter(Boolean))];
    }
  } catch (error) {
    console.error("AI search extraction failed:", error);
  }

  await connectDB();

  const regexes = searchTerms.slice(0, 6).map((term) => new RegExp(escapeRegex(term), "i"));

  let products = await Product.find({
    $or: regexes.flatMap((regex) => [{ title: regex }, { description: regex }, { category: regex }]),
  }).limit(100);

  if (products.length === 0) {
    const directRegex = new RegExp(escapeRegex(query), "i");
    products = await Product.find({
      $or: [{ title: directRegex }, { description: directRegex }, { category: directRegex }],
    }).limit(100);
  }

  return Response.json(products);
}
