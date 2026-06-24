const mockSummarize = (transcript) => {
  const words = transcript.split(' ').length;
  return {
    shortSummary: `This meeting discussed key topics related to project progress and team alignment. The team covered ${Math.ceil(words / 50)} main discussion points and identified several action items for follow-up.`,
    keyPoints: [
      'Project timeline is on track for Q3 delivery',
      'Team collaboration has improved with new tools',
      'Budget allocation needs review in next sprint',
      'Customer feedback indicates high satisfaction',
    ],
    actionItems: [
      'Send updated project timeline to stakeholders by Friday',
      'Schedule architecture review meeting with lead engineers',
      'Prepare quarterly business review presentation',
      'Document API changes and share with team',
    ],
    decisions: [
      'Decided to adopt new CI/CD pipeline for faster deployments',
      'Approved budget increase for cloud infrastructure',
      'Selected TypeScript for all new backend services',
    ],
    followUpEmail: `Subject: Meeting Follow-up - Action Items & Decisions

Hi Team,

Thank you for attending today's meeting. Below is a summary of our discussion:

DECISIONS:
• Decided to adopt new CI/CD pipeline for faster deployments
• Approved budget increase for cloud infrastructure
• Selected TypeScript for all new backend services

ACTION ITEMS:
• Send updated project timeline to stakeholders by Friday
• Schedule architecture review meeting with lead engineers
• Prepare quarterly business review presentation
• Document API changes and share with team

KEY POINTS:
• Project timeline is on track for Q3 delivery
• Team collaboration has improved with new tools
• Budget allocation needs review in next sprint
• Customer feedback indicates high satisfaction

Please let me know if you have any questions or updates on your action items.

Best regards`,
  };
};

const summarizeWithOpenAI = async (transcript) => {
  const { Configuration, OpenAIApi } = require('openai');
  const configuration = new Configuration({
    apiKey: process.env.OPENAI_API_KEY,
  });
  const openai = new OpenAIApi(configuration);

  const prompt = `Please analyze the following meeting transcript and provide:
1. A short summary (2-3 sentences)
2. Key discussion points (4-5 bullet points)
3. Action items (list each item clearly)
4. Decisions made (list each decision)
5. A professional follow-up email

Format your response as JSON with keys: shortSummary, keyPoints (array), actionItems (array), decisions (array), followUpEmail (string)

Transcript:
${transcript}`;

  const response = await openai.createChatCompletion({
    model: 'gpt-3.5-turbo',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.7,
  });

  const content = response.data.choices[0].message.content;
  return JSON.parse(content);
};

const summarize = async (transcript) => {
  if (!transcript || transcript.trim().length === 0) {
    throw new Error('Transcript cannot be empty');
  }

  if (process.env.OPENAI_API_KEY) {
    try {
      return await summarizeWithOpenAI(transcript);
    } catch (error) {
      console.error('OpenAI API error:', error);
      console.log('Falling back to mock summarization');
      return mockSummarize(transcript);
    }
  }

  return mockSummarize(transcript);
};

module.exports = { summarize };
