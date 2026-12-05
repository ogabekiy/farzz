export async function sendMessageToAdmin(name, phone, message, extraNote = "") {
  const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

  const CHAT_IDS = process.env.TELEGRAM_CHAT_IDS
    ?.split(",")
    .map((id) => id.trim())
    .filter(Boolean);

  if (!BOT_TOKEN) {
    throw new Error("TELEGRAM_BOT_TOKEN не найден");
  }

  if (!CHAT_IDS?.length) {
    throw new Error("TELEGRAM_CHAT_IDS не найден");
  }

  let text = `📩 Новая заявка

👤 Имя: ${name}
📞 Телефон: ${phone}
💬 Сообщение: ${message}`;

  if (extraNote) {
    text += `\n\n${extraNote}`;
  }

  const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

  try {
    const responses = await Promise.all(
      CHAT_IDS.map(async (chatId) => {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000);

        try {
          return await fetch(url, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              chat_id: chatId,
              text,
            }),
            signal: controller.signal,
          });
        } finally {
          clearTimeout(timeoutId);
        }
      })
    );

    const successful = responses.filter((response) => response.ok);

    if (successful.length === 0) {
      throw new Error(
        "Не удалось отправить сообщение ни одному пользователю Telegram"
      );
    }

    return true;
  } catch (error) {
    console.error("Ошибка Telegram-бота:", error);
    throw error;
  }
}
