import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const chat = async (req, res) => {
  try {
    const { message, history = [] } = req.body;
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    const chat = model.startChat({
      history: history.map(h => ({ role: h.role, parts: [{ text: h.content }] })),
      generationConfig: { temperature: 0.7, maxOutputTokens: 1024 }
    });

    const result = await chat.sendMessage(message);
    const response = await result.response;
    const aiReply = response.text();

    // TODO: Save to ChatLog model

    res.json({ reply: aiReply, history: [...history, { role: 'user', content: message }, { role: 'ai', content: aiReply }] });
  } catch (error) {
    res.status(500).json({ message: 'AI service error', error: error.message });
  }
};

export const planner = async (req, res) => {
  try {
    const { goals, tasks } = req.body;
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });
    
    const prompt = `You are a productivity AI. Given user goals: ${JSON.stringify(goals)} and tasks: ${JSON.stringify(tasks)}, generate an optimized daily schedule.

Return JSON: {
  "schedule": [
    {"time": "09:00-10:30", "task": "Title", "type": "deep-work", "priority": "high"}
  ],
  "insights": ["Tip 1", "Tip 2"],
  "productivityScore": 85
}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const scheduleText = response.text();

    // Parse JSON from response.
    // Gemini may return extra text; extract the first JSON object safely.
    const match = scheduleText.match(/\{[\s\S]*\}/);
    if (!match) {
      return res.status(500).json({
        message: 'Planner error',
        error: 'Model returned no JSON payload',
        raw: scheduleText,
      });
    }

    let schedule;
    try {
      schedule = JSON.parse(match[0]);
    } catch (parseError) {
      return res.status(500).json({
        message: 'Planner error',
        error: parseError.message,
        raw: scheduleText,
      });
    }

    res.json(schedule);
  } catch (error) {
    res.status(500).json({ message: 'Planner error', error: error.message });
  }
};


