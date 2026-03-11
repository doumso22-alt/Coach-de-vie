import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { url } = await req.json();

    const apiKey = process.env.ANTHROPIC_API_KEY;

    // Mock response when no API key
    if (!apiKey) {
      await new Promise(r => setTimeout(r, 800));
      return NextResponse.json(getMockSummary(url));
    }

    // With real API key, use Claude to generate summary
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-opus-4-6',
        max_tokens: 2048,
        system: `Tu es un assistant d'apprentissage rigoureux. Tu génères des résumés structurés et des quiz d'Active Recall.

Quand on te donne une URL ou un sujet, génère un JSON avec cette structure exacte:
{
  "title": "titre du contenu",
  "keyPoints": ["point 1", "point 2", "point 3"],
  "summary": "résumé en 2-3 phrases",
  "quiz": [
    {
      "id": "q1",
      "question": "question en anglais",
      "options": ["option A", "option B", "option C", "option D"],
      "correctIndex": 1,
      "explanation": "explication de la bonne réponse"
    }
  ]
}

Génère 3 questions de quiz en anglais. Réponds UNIQUEMENT avec le JSON, sans markdown.`,
        messages: [{ role: 'user', content: `Génère un résumé et quiz pour cette URL/sujet: ${url}` }],
      }),
    });

    if (!response.ok) throw new Error('API error');

    const data = await response.json();
    const parsed = JSON.parse(data.content[0].text);
    return NextResponse.json(parsed);
  } catch (error) {
    return NextResponse.json(getMockSummary(''));
  }
}

function getMockSummary(url: string) {
  return {
    title: 'Les Premiers Principes selon Aristote',
    keyPoints: [
      'Un premier principe est une vérité fondamentale non dérivable d\'une autre',
      'La pensée par analogie est une heuristique, pas un raisonnement rigoureux',
      'Décomposer jusqu\'aux atomes conceptuels permet des innovations radicales',
    ],
    summary: 'La pensée par premiers principes consiste à déconstruire les problèmes complexes en leurs composants fondamentaux, puis à raisonner à partir de zéro. Contrairement au raisonnement par analogie qui extrapole du connu, cette méthode force une compréhension profonde des mécanismes sous-jacents.',
    quiz: [
      {
        id: 'q1',
        question: 'What is the key difference between first principles thinking and reasoning by analogy?',
        options: [
          'First principles are faster to apply',
          'First principles derive from fundamental truths, analogy extrapolates from existing models',
          'Analogy requires more intelligence',
          'There is no real difference'
        ],
        correctIndex: 1,
        explanation: 'First principles thinking requires breaking down to fundamental truths and building up from there, while analogy relies on existing models which may embed hidden assumptions.'
      },
      {
        id: 'q2',
        question: 'Why did Elon Musk use first principles to reconsider battery costs?',
        options: [
          'To copy Tesla\'s competitors',
          'To question industry-standard pricing by examining raw material costs',
          'Because he had more money',
          'To impress investors'
        ],
        correctIndex: 1,
        explanation: 'By examining the actual cost of raw materials rather than accepting historical battery prices, Musk identified that batteries could be much cheaper if sourced and assembled differently.'
      },
      {
        id: 'q3',
        question: 'Which of these best defines an Aristotelian "first principle"?',
        options: [
          'A popular belief',
          'A law passed by government',
          'A fundamental truth not derivable from any other proposition',
          'A mathematical formula'
        ],
        correctIndex: 2,
        explanation: 'Aristotle defined first principles as the basic conditions of knowledge — truths that are self-evident and cannot be proven by prior propositions.'
      }
    ],
    sourceUrl: url,
  };
}
