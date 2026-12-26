import { Telegram } from 'puregram';
import { config } from 'dotenv';

config();

if (!process.env.BOT_TOKEN) {
  console.error('BOT_TOKEN не найден');
  process.exit(1);
}

const bot = Telegram.fromToken(process.env.BOT_TOKEN, { swallowDispatchErrors: true });
bot.catch(err => { console.error('Dispatch error:', err); });
const WEBAPP_URL = process.env.WEBAPP_URL || 'https://example.com';

bot.on('message', async (ctx) => {
  const text = ctx.text;
  if (text === '/start' || text === '/orbital') {
    await ctx.send('Добро пожаловать на Орбиталь.\n\nНажми кнопку, чтобы войти в систему управления энергией.', {
      reply_markup: {
        inline_keyboard: [[
          { text: 'Открыть Орбиталь', web_app: { url: WEBAPP_URL } }
        ]]
      }
    });
  }
});


// ===== МАГАЗИН ЭНЕРГИИ ЗА ЗВЁЗДЫ =====
const SHOP_SLOTS = [
  { id: 's1', stars: 1, energy: 1000000000, label: '1 млрд энергии — 1 ★' },
  { id: 's2', stars: 25, energy: 10000000000, label: '10 млрд энергии — 25 ★' },
  { id: 's3', stars: 100, energy: 50000000000, label: '50 млрд энергии — 100 ★' },
  { id: 's4', stars: 250, energy: 150000000000, label: '150 млрд энергии — 250 ★' },
  { id: 's5', stars: 500, energy: 400000000000, label: '400 млрд энергии — 500 ★' }
];

bot.command('shop', async (ctx) => {
  const keyboard = SHOP_SLOTS.map(s => [{ text: s.label, callback_data: 'buy:' + s.id }]);
  await ctx.send('🛒 Магазин энергии за звёзды:\nВыберите пакет:', {
    reply_markup: { inline_keyboard: keyboard }
  });
});

bot.on('callback_query', async (ctx) => {
  const data = ctx.callbackQuery?.data || '';
  if (!data.startsWith('buy:')) return;
  const id = data.split(':')[1];
  const slot = SHOP_SLOTS.find(s => s.id === id);
  if (!slot) return;
  // Здесь нужно списать звёзды и начислить энергию пользователю.
  // Пока — заглушка: отвечаем, что нужно открыть WebApp для покупки (или реализуем через БД).
  await ctx.answerCallbackQuery({ text: 'Откройте Орбиталь, чтобы купить пакет.' });
  await ctx.send('Покупка пакета: ' + slot.label + '\nОткройте мини-апп и подтвердите покупку во вкладке «Магазин».');
});


bot.startPolling()
  .then(() => console.log('Culture Orbital Bot запущен'))
  .catch(err => console.error(err));
