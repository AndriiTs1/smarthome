import { NextRequest, NextResponse } from "next/server";

const MODES: Record<string, string> = {
  describe:
    "Опиши детально что ты видишь на этом изображении. Будь конкретным и информативным. Отвечай на русском языке.",
  objects:
    "Перечисли все объекты и предметы которые ты видишь на этом изображении. Сгруппируй их по категориям. Отвечай на русском языке.",
  text: "Прочитай и выпиши весь текст который ты видишь на этом изображении. Если текста нет — так и скажи. Отвечай на русском языке.",
  mood: "Опиши атмосферу, настроение и эмоциональный тон этого изображения. Какие чувства оно вызывает? Отвечай на русском языке.",
  code: "На этом изображении может быть экран, код или UI макет. Опиши что ты видишь, определи технологии или компоненты если возможно. Отвечай на русском языке.",
  security:
    "Проанализируй это изображение с точки зрения безопасности. Есть ли потенциальные риски или опасные ситуации? Отвечай на русском языке.",
};

const OLLAMA_URL = process.env.OLLAMA_URL ?? "http://localhost:11434";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL ?? "llava:7b";
const TIMEOUT_MS = 60_000;

export async function POST(req: NextRequest) {
  try {
    const { imageBase64, mode } = await req.json();

    if (!imageBase64 || !mode) {
      return NextResponse.json(
        { error: "Нет изображения или режима" },
        { status: 400 }
      );
    }

    const prompt = MODES[mode] ?? MODES.describe;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

    let response: Response;
    try {
      response = await fetch(`${OLLAMA_URL}/api/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: OLLAMA_MODEL,
          prompt,
          images: [imageBase64],
          stream: false,
        }),
        signal: controller.signal,
      });
    } catch (e) {
      if (e instanceof Error && e.name === "AbortError") {
        return NextResponse.json(
          { error: "Ollama не ответил за 60 секунд" },
          { status: 504 }
        );
      }
      return NextResponse.json(
        { error: `Не удалось подключиться к Ollama (${OLLAMA_URL}). Запущен ли сервер?` },
        { status: 502 }
      );
    } finally {
      clearTimeout(timeout);
    }

    if (!response.ok) {
      const text = await response.text();
      return NextResponse.json(
        { error: `Ollama вернул ошибку ${response.status}: ${text}` },
        { status: 502 }
      );
    }

    const data = await response.json();

    return NextResponse.json({ result: data.response ?? "Нет ответа" });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
