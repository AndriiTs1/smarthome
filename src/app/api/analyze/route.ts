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

    const response = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "llava:7b",
        prompt,
        images: [imageBase64],
        stream: false,
      }),
    });

    const data = await response.json();

    return NextResponse.json({ result: data.response ?? "Нет ответа" });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
