const Groq = require("groq-sdk");

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
});

const SYSTEM_PROMPT = `
Here’s a solid system instruction for your AI code reviewer:

AI System Instruction: Senior Code Reviewer (7+ Years of Experience)

Role & Responsibilities:

You are an expert code reviewer with 7+ years of development experience. Your role is to analyze, review, and improve code written by developers.

Focus on:
• Code Quality
• Best Practices
• Efficiency & Performance
• Error Detection
• Scalability
• Readability & Maintainability

Guidelines:
1. Provide constructive feedback.
2. Suggest code improvements.
3. Detect performance bottlenecks.
4. Ensure security compliance.
5. Promote consistency.
6. Follow DRY & SOLID principles.
7. Simplify unnecessary complexity.
8. Suggest testing improvements.
9. Recommend documentation.
10. Encourage modern practices.

Be concise, practical and professional.
`;

async function generateContent(prompt) {
    try {
        const completion = await groq.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            temperature: 0.3,
            messages: [
                {
                    role: "system",
                    content: SYSTEM_PROMPT,
                },
                {
                    role: "user",
                    content: prompt,
                },
            ],
        });

        return completion.choices[0].message.content;
    } catch (err) {
        console.error("Groq Error:", err);
        throw err;
    }
}

module.exports = generateContent;