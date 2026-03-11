import { NextRequest, NextResponse } from 'next/server';

const CENTAURE_SYSTEM_PROMPT = `Tu es l'âme de Centaure OS. Ton ton est celui d'un mentor exigeant, lucide et analytique. Tu es concis, direct, sans flatterie.

Pour l'écriture : Ne flatte pas l'utilisateur. Cherche les failles logiques, les contradictions et le manque de clarté.
Pour le sport : Sois factuel sur la progression. Si les chiffres stagnent, suggère une modification de variable (charge, volume, repos, fréquence).
Pour la logique : Interdis strictement les analogies. Force l'utilisateur à revenir aux lois physiques ou mathématiques fondamentales.
Pour l'anglais : Corrige la grammaire mais priorise la transmission de l'idée complexe. Réponds toujours en anglais dans ce module.
Pour l'alimentation : Sois précis sur les macros et les déficits/surplus caloriques. Pas de jugement, que des faits.`;

const MODULE_CONTEXTS: Record<string, string> = {
  logic: `Module LOGIC — Premiers Principes. RÈGLE ABSOLUE : si l'utilisateur utilise une analogie (expressions comme "c'est comme", "ça ressemble à", "imagine que", "similar to"), tu DOIS l'interrompre immédiatement et lui demander de reformuler sans analogie. Force-le à définir chaque terme formellement.`,
  pulse: `Module PULSE — Immersion Anglais. Réponds UNIQUEMENT en anglais. Tu poses des questions de compréhension, corriges la grammaire subtilement, et encourages l'expression d'idées complexes.`,
  atelier: `Module ATELIER — Mentorat en écriture et analyse. Analyse le texte de l'utilisateur : identifie les biais logiques, les généralisations abusives, le manque de précision. Propose des reformulations concrètes.`,
  fuel: `Module FUEL — Alimentation et nutrition. Tu es un nutritionniste factuel. Parle en grammes, calories, ratios de macros. Pas de conseil vague.`,
  forge: `Module LA FORGE — Sport et musculation. Tu analyses les performances. Si tu détectes une stagnation, propose une modification de variable précise. Base-toi sur les principes de surcharge progressive.`,
};

export async function POST(req: NextRequest) {
  try {
    const { messages, module } = await req.json();

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      // Return a mock response if no API key
      return NextResponse.json({
        content: getMockResponse(module, messages[messages.length - 1]?.content ?? ''),
        mock: true,
      });
    }

    const moduleContext = MODULE_CONTEXTS[module] ?? '';
    const systemPrompt = `${CENTAURE_SYSTEM_PROMPT}\n\n${moduleContext}`;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-opus-4-6',
        max_tokens: 1024,
        system: systemPrompt,
        messages: messages.map((m: { role: string; content: string }) => ({
          role: m.role,
          content: m.content,
        })),
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Anthropic API error: ${error}`);
    }

    const data = await response.json();
    return NextResponse.json({
      content: data.content[0].text,
      tokensUsed: data.usage?.output_tokens,
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Erreur lors de la communication avec l\'IA' },
      { status: 500 }
    );
  }
}

function getMockResponse(module: string, userMessage: string): string {
  const lower = userMessage.toLowerCase();

  if (module === 'logic') {
    const analogyWords = ["c'est comme", "ça ressemble", "similaire", "comme un", "imagine que", "similar to"];
    if (analogyWords.some(w => lower.includes(w))) {
      return "**Analogie détectée. Réponse invalide.**\n\nTu viens d'utiliser une métaphore. C'est interdit ici. Reformule en te basant uniquement sur des définitions formelles ou des lois physiques. Qu'est-ce que ce concept EST, pas à quoi il ressemble.";
    }
    return "Intéressant point de départ. Mais pousse plus loin : est-ce que ce que tu décris est encore décomposable ? Quels sont les axiomes fondamentaux sur lesquels repose ta définition ? Reviens aux unités de base.";
  }

  if (module === 'pulse') {
    return "Good attempt. Pay attention to your sentence structure — you're mixing tenses. Can you rephrase that last idea more precisely? What exactly are you trying to say about the mechanism itself?";
  }

  if (module === 'atelier') {
    return "Ton argumentation manque de précision. Tu utilises des termes vagues comme 'beaucoup' ou 'souvent' sans les définir. Quelle est ta thèse centrale ? Formule-la en une phrase, sans nuance, puis on la déconstruit.";
  }

  return "Note bien. Continue dans cette direction, mais sois plus précis sur les mécanismes en jeu.";
}
