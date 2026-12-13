# Орбиталь на Telegram Serverless

Бот и Mini App теперь могут жить на серверах Telegram, без своего компьютера и без VPS. Код бота — в `tgcloud/`, страница Орбитали — по-прежнему в `webapp/` (без сборки). Прогресс игроков остаётся в `localStorage` на их устройстве.

Старый бот в папке `bot/` не удалён: это прежний вариант на Puregram с polling. Когда Serverless заработает, его запускать не нужно — иначе polling и webhook будут мешать друг другу.

Токен бота и файл `.env` в архив не входят и в Git не попадают. Для Serverless бот-токен вообще не нужен: платформа вызывает Bot API сама.

## Что сделать

Нужен Node.js 18 или новее. Команды — в Git Bash.

### 1. Распаковать архив поверх проекта

Дождись окончания скачивания, затем:

```bash
cd /d/culture-orbital-miniapp
ls -lt culture-orbital-serverless.zip
unzip -o culture-orbital-serverless.zip
```

`ls` должен показать свежий zip. Если файл лежит в другой папке, сначала перенеси его сюда.

Черновые файлы `webapp/index.html.bak-*` на хостинг попадут вместе с сайтом, их лучше сразу убрать:

```bash
rm -f webapp/index.html.bak-library webapp/index.html.bak-placeholder
```

### 2. Поставить CLI

```bash
cd /d/culture-orbital-miniapp
npm install
```

### 3. Привязать бота

В @BotFather открой своего бота → **Serverless** → **CLI Access** → **Access token**. Это отдельный токен вида `app12345:секрет`, не API-токен бота.

```bash
npx tgcloud login
```

Вставь токен (он не показывается на экране). CLI сохранит его в `.tgcloud/` (эта папка в `.gitignore`). Если всё прошло, появится строка вроде `Linked to app12345`.

### 4. Прописать адрес Mini App

Адрес страницы такой: `https://app<id>.tgcloud.ai/`, где `app<id>` — то, что CLI написал после `Linked to`. Открой `tgcloud/lib/config.js` и подставь его:

```js
export const WEBAPP_URL = 'https://app12345.tgcloud.ai/';
```

Слэш в конце оставь. Тот же адрес потом укажи в @BotFather как URL Mini App.

### 5. Остановить старый бот и задеплоить

Если на компьютере ещё запущен `node bot/index.js` (или `python` сюда ни при чём — именно старый JS-бот), останови его через Ctrl+C.

```bash
npx tgcloud push
```

CLI зальёт обработчики и папку `webapp/`, сам настроит webhook и в конце напечатает `Static: https://app….tgcloud.ai/`. Сверь его с тем, что стоит в `config.js`. Если правил конфиг уже до первого push, второй раз заливать не нужно.

Базу создавать не надо: таблицы в проекте не объявлены, команда `npx tgcloud migrate` не нужна.

### 6. Проверить

Напиши боту `/start` или `/orbital`. Должно прийти то же приветствие и кнопка «Открыть Орбиталь». Кнопка открывает Mini App уже с адреса Serverless.

## Если что-то пошло не так

- Кнопка не открывается — в `config.js` всё ещё стоит `appREPLACE_ME`, или в URL опечатка. Исправь и снова сделай `npx tgcloud push`.
- Сообщения не приходят — бот на компьютере всё ещё в режиме polling. Останови его. Проверить webhook: `npx tgcloud webhook`.
- `login` не принимает токен — это должен быть CLI Access token из меню Serverless, не токен из «API Token».

## Прогресс игроков

Сейчас прогресс по-прежнему хранится только в браузере (`localStorage`). Если позже захочешь, чтобы он не терялся при смене телефона, его можно перенести во встроенную базу Serverless через `tgcloud/schema.js`, обработчик в `tgcloud/endpoints/` и вызов `Telegram.WebApp.Serverless.call` из страницы. В этой версии этого нет.

## Документация

- https://core.telegram.org/bots/serverless
- Кратко для агентов и людей: `AGENTS.md`
- Справка по SDK: `docs/tgcloud-sdk.md`
