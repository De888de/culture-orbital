// handlers/message.js — runs on each incoming message.
// Replies to /start and /orbital with the Mini App button, like the old bot/.

import { api } from 'sdk';
import { WEBAPP_URL } from '../lib/config.js';

const WELCOME =
  'Добро пожаловать на Орбиталь.\n\nНажми кнопку, чтобы войти в систему управления энергией.';

export default async function (message) {
  const text = message.text ?? '';
  const command = text.split(/\s+/, 1)[0].split('@', 1)[0];
  if (command !== '/start' && command !== '/orbital') {
    return;
  }

  await api.sendMessage({
    chat_id: message.chat.id,
    text: WELCOME,
    reply_markup: {
      inline_keyboard: [[
        { text: 'Открыть Орбиталь', web_app: { url: WEBAPP_URL } },
      ]],
    },
  });
}
