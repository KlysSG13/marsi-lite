# МАРСИ-lite · MARSI-lite

**Энерго-диспетчер микрошагов**: голосовой чекин за 15 секунд → ровно один следующий шаг, подобранный под текущую энергию, время и настроение, — с объяснением выбора в числах.

**An energy dispatcher for micro-steps**: a 15-second voice check-in → exactly one next step matched to your current energy, time and mood — with the choice explained in numbers.

**Один самодостаточный `index.html`. Ноль внешних запросов. Данные не покидают устройство.**
**One self-contained `index.html`. Zero external requests. Data never leaves your device.**

🌐 **Live:** https://klyssg13.github.io/marsi-lite/ · 🇬🇧 **English README:** [README_EN.md](README_EN.md)

![Главный экран «Сейчас» на русском](docs/screens/now-dark.jpg)

## Установка как приложение · Install as an app

МАРСИ-lite — PWA: откройте [живую страницу](https://klyssg13.github.io/marsi-lite/) один раз и установите её как обычное приложение — иконка появится в меню приложений, интерфейс откроется без адресной строки, а после первого открытия приложение работает офлайн (service worker кэширует страницу). Без магазинов приложений и сторонних скачиваний: приложение живёт на GitHub Pages.

MARSI-lite is a PWA: open the [live page](https://klyssg13.github.io/marsi-lite/) once and install it as a regular app — an icon appears in the app menu, the UI opens without the browser bar, and after the first opening the app works offline (a service worker caches the page). No app stores and no third-party downloads: the app lives on GitHub Pages.

| Платформа · Platform | Как установить · How to install |
|---|---|
| Android · Chrome | Меню **⋮ → «Установить приложение»** · Menu **⋮ → “Install app”** |
| iPhone / iPad · Safari | **Поделиться → «На экран “Домой”»** · **Share → “Add to Home Screen”** |
| Windows / macOS · Chrome, Edge | Значок установки **⊕** в адресной строке → **«Установить»** · The **⊕** install icon in the address bar → **“Install”** |
| Firefox | Установка PWA не поддерживается — откройте как обычную вкладку и добавьте закладку · PWA install is not supported — keep it as a regular tab and bookmark it |

Что важно знать:

- **Обновления приходят сами**: приложение тихо обновляется при каждом открытии (stale-while-revalidate); принудительно — закрыть и снова открыть.
- **Офлайн**: всё работает без сети, кроме голосового ввода — распознавание речи делает движок браузера, и ему нужен интернет; чекин текстом и вручную работает офлайн.
- **Данные** хранятся только на устройстве. Не удаляйте данные сайта в браузере — вместе с ними удалится журнал; страховка — «Настройки → Экспорт JSON».
- **Свой экземпляр**: форкните репозиторий и включите Settings → Pages (ветка `main`) — приложение появится на вашем адресе `https://<аккаунт>.github.io/marsi-lite/` с вашими данными.

- **Updates arrive on their own**: the app refreshes quietly on every opening (stale-while-revalidate); force it by closing and reopening the app.
- **Offline**: everything works without a network except the voice input — speech recognition is done by the browser’s engine and needs the internet; text and manual check-ins work offline.
- **Your data** stays on the device only. Do not wipe the site data in the browser — that would erase the journal; “Settings → Export JSON” is the safety copy.
- **Your own copy**: fork the repository and enable Settings → Pages (the `main` branch) — the app appears at `https://<account>.github.io/marsi-lite/` with your own data.

## Язык · Language

Интерфейс двуязычный: **русский и английский**. Переключатель — в шапке (кнопка `EN` / `RU`) и в настройках. Вместе с интерфейсом переводятся объяснения, закономерности, ошибки и демонстрационный журнал; записи и фразы понимаются на обоих языках независимо от языка интерфейса. В англоязычном браузере при первом запуске интерфейс включается на английском, в остальных — на русском.

The UI is bilingual: **Russian and English**. Switch it in the header (the `EN` / `RU` button) or in Settings. Explanations, patterns, error messages and the demo journal switch with it; your own records and check-in phrases are understood in both languages regardless of the UI language. On the first launch the UI starts in English in an English-language browser, and in Russian otherwise.

<details>
<summary><b>English UI screenshots</b></summary>

<img src="docs/screens/en-now-dark.jpg" alt="The “Now” screen in English: the energy gauge and exactly one step with its explanation" width="100%">

| | |
|---|---|
| <img src="docs/screens/en-checkin.jpg" alt="Check-in in English: parsed phrase, sliders and the live preview"> | <img src="docs/screens/en-session.jpg" alt="A running session with the timer"> |
| Check-in: phrase → numbers → live preview of the step | Session: timer, pause, “Finish” |
| <img src="docs/screens/en-patterns.jpg" alt="Patterns: cards with n and the 4×4 trust matrix"> | <img src="docs/screens/en-backlog.jpg" alt="Backlog: project accordions and atomic steps"> |
| Patterns and the trust matrix | Backlog — the secondary section |

</details>

## Зачем · Why

Длинный список задач — это не план, а двадцать мелких решений каждое утро. МАРСИ-lite убирает выбор: вы говорите, как себя чувствуете, — и получаете ровно один следующий шаг, который по силам именно сейчас. Система подстраивается под состояние, а не наоборот: мало энергии — короче и проще шаг, а пропустить шаг — нормально.

Это практическая ветка [метода МАРСИ](https://github.com/KlysSG13/marsi-article): детерминированный движок решений вместо «просто соберись».

A long task list is not a plan — it is twenty small decisions every morning. MARSI-lite removes the choice: say how you are and get exactly one next step that fits right now. The system adapts to your state, not the other way around: low energy → a shorter, simpler step, and skipping a step is fine.

It is a practical branch of the [MARSI method](https://github.com/KlysSG13/marsi-article): a deterministic decision engine instead of “just pull yourself together”.

## Как это работает · How it works

1. **Чекин.** Одно нажатие на микрофон — 15–30 секунд речи: «спал пять часов, энергия на троечку, тревожно, есть час» или “slept five hours, energy at three out of ten, anxious, I have an hour”. Детерминированный парсер превращает фразу в числа; то, что не прозвучало, честно помечается ε.
2. **Один шаг.** Жёсткий фильтр по энергии и времени, затем ранжирование. На главном экране — ровно один шаг, никаких списков.
3. **Почему он.** Объяснение собрано из реальных чисел: сколько шагов отсечено, вес победителя, вклад срочности, ценности и доверия.
4. **Сессия.** Таймер на timestamp'ах — переживает перезагрузку страницы.
5. **Один тап.** «Зашло» / «Не зашло» — индекс доверия плавно пересчитывается.
6. **Дальше.** Следующий один шаг — или спокойное «на сегодня достаточно».

1. **Check-in.** One tap on the mic — 15–30 seconds of speech. A deterministic parser turns the phrase into numbers; whatever was not said is honestly marked ε.
2. **One step.** Hard filters by energy and time, then ranking. The main screen always shows exactly one step, never a list.
3. **Why this one.** The explanation is built from real figures: how many steps were cut, the winner’s weight, the input of urgency, value and trust.
4. **Session.** A timestamp-based timer that survives a page reload.
5. **One tap.** “Worked” / “Didn’t work” — the trust index is recalculated smoothly.
6. **Next.** The next single step — or a calm “Enough for today”.

## Формула · The math

```
score = 0.45·urgency + 0.35·value + 0.20·trust(type, daypart) + moodBonus + focusBonus − skipCooldown

localRate = (good + 1) / (good + bad + 2)                 # Beta smoothing
trust     = (n·localRate + 3·rate(type)) / (n + 3)          # shrinkage toward the load type
```

Сначала шаги отсекаются жёстко: `r ≤ energy_budget` и `estMin ≤ time_budget`. Если ничего не прошло — берётся самый короткий или самый лёгкий шаг, и об этом говорится прямо.

First the hard filters: `r ≤ energy_budget` and `estMin ≤ time_budget`. If nothing passes, the shortest or the lightest step is taken — and the explanation says so.

## Что умеет · Features

| | |
|---|---|
| **Чекин** | Голос (SpeechRecognition, ru-RU / en-US; авто-стоп по тишине 1.2 с, кап 30 с), текст или вручную: 4 ползунка, степпер сна, чипы настроения. Превью «что будет выбрано» пересчитывается, пока двигаются ползунки. |
| **ε вместо догадок** | Не прозвучало — значит неизвестно: поле помечается ε, селектор подставляет осторожный дефолт и говорит об этом в объяснении. |
| **Селектор** | Фильтр энергии, фильтр времени, ранжирование с доверием, бонусами настроения и фокуса. Вывод никогда не пустой. |
| **Доверие** | Индекс «тип нагрузки × время суток»: растёт и падает плавно, без скачков на малых выборках. |
| **Закономерности** | Пассивно из чекинов и сессий: сон и deep-шаги, поздний отбой и следующий день, лучшее окно, энергия и доля «зашло» по времени суток. Вывод — только при n ≥ 5, иначе честное «копится». Матрица 4×4, экспорт в Markdown и JSON. |
| **«Не сейчас»** | Откладывает шаг на 2 часа и мгновенно перевыбирает другой. Причина («устал / не то / нет времени») на один выбор меняет бюджет. |
| **Бэклог** | Вторичный раздел: проекты-аккордеоны, полный CRUD, live-поиск, фильтры, сортировка, drag-and-drop и кнопки ↑/↓, массовый выбор с undo, сохранённые виды. |
| **LLM — опционально** | OpenAI-совместимый парсер, выключен по умолчанию; таймаут 8 с, одна повторная попытка, детерминированный fallback с тостом. Без LLM работает всё. |
| **Данные** | IndexedDB (резервная копия — localStorage), экспорт/импорт одного JSON с голосовыми заметками, демо-журнал на 21 день и «Начать свой журнал» в один клик. |
| **Язык** | Русский и английский: интерфейс, объяснения, закономерности, демонстрационный журнал. |
| **Оформление** | Тёмная и светлая темы, тихие WebAudio-сигналы с mute, тосты с undo, фокус-трап, aria-live, 360px без горизонтального скролла, reduced-motion. |

| | |
|---|---|
| **Check-in** | Voice (SpeechRecognition, ru-RU / en-US; auto-stop after 1.2 s of silence, 30 s cap), text or manual: 4 sliders, a sleep stepper, mood chips. The “what will be chosen” preview recalculates as the sliders move. |
| **ε instead of guessing** | Not said means unknown: the field is marked ε, the selector uses a cautious default and says so in the explanation. |
| **Selector** | Energy filter, time filter, ranking with trust, mood and focus bonuses. The output is never empty. |
| **Trust** | A “load type × time of day” index that rises and falls smoothly, with no jumps on small samples. |
| **Patterns** | Passive, from check-ins and sessions: sleep and deep steps, late bedtime and the next day, your best window, energy and the share of “worked” by time of day. An insight appears only at n ≥ 5, otherwise an honest “accumulating”. A 4×4 matrix, Markdown and JSON export. |
| **“Not now”** | Defers the step for 2 hours and instantly picks another. A reason (“tired / not it / no time”) adjusts the budget for one choice. |
| **Backlog** | The secondary section: project accordions, full CRUD, live search, filters, sorting, drag-and-drop plus ↑/↓ buttons, bulk selection with undo, saved views. |
| **Optional LLM** | An OpenAI-compatible parser, off by default; 8 s timeout, one retry, a deterministic fallback with a toast. Everything works without it. |
| **Data** | IndexedDB (localStorage mirror), export/import of a single JSON with voice notes, a 21-day demo journal and “Start my own journal” in one click. |
| **Language** | Russian and English: the UI, explanations, patterns and the demo journal. |
| **Look and feel** | Dark and light themes, quiet WebAudio signals with mute, toasts with undo, focus trap, aria-live, no horizontal scroll at 360px, reduced-motion. |

## Экраны · Screens

| | |
|---|---|
| <img src="docs/screens/checkin.jpg" alt="Чекин: распознанная фраза, ползунки и live-превью выбранного шага"> | <img src="docs/screens/session.jpg" alt="Идущая сессия с таймером"> |
| Чекин: фраза → числа → live-превью шага | Сессия: таймер, пауза, «Завершить» |
| <img src="docs/screens/patterns.jpg" alt="Закономерности: карточки с n и матрица доверия 4×4"> | <img src="docs/screens/backlog.jpg" alt="Бэклог: проекты-аккордеоны и атомарные шаги"> |
| Закономерности и матрица доверия | Бэклог — вторичный раздел |
| <img src="docs/screens/feedback.jpg" alt="Обратная связь одним тапом"> | <img src="docs/screens/now-light.jpg" alt="Светлая тема"> |
| Обратная связь одним тапом | Светлая тема |

<p>
  <img src="docs/screens/mobile-now.jpg" alt="Мобильный: шкала энергии" width="31%">
  <img src="docs/screens/mobile-card.jpg" alt="Мобильный: один шаг и объяснение" width="31%">
  <img src="docs/screens/mobile-patterns.jpg" alt="Мобильный: закономерности" width="31%">
</p>

## Приватность · Privacy

Всё считается и хранится на устройстве: IndexedDB (метаданные и голосовые заметки), резервная копия в localStorage. Никаких аккаунтов, аналитики, CDN и шрифтов с Google Fonts. Распознаванием речи занимается встроенный движок браузера. Ключ LLM (если задан) хранится только на устройстве.

Everything is computed and stored on the device: IndexedDB for metadata and voice notes, with a localStorage mirror. No accounts, analytics, CDNs or Google Fonts. Speech recognition is done by the browser’s own engine. The LLM key (if any) stays on the device.

## Запуск · Run

- **Онлайн:** https://klyssg13.github.io/marsi-lite/ — там же устанавливается как приложение (раздел «Установка» выше).
- **Офлайн:** скачать `index.html` и открыть двойным кликом — файл работает по `file://` без сети.
- **Свой хостинг:** просто положите файлы репозитория на любой статический сервер (GitHub Pages, Netlify, …) — состав PWA-файлов и правила обновления кэша описаны в [README-PWA.md](README-PWA.md).
- При первом запуске заполняется демо-журнал на 21 день, чтобы закономерности были видны сразу. Кнопка «Начать свой журнал» в настройках убирает демо и оставляет только ваши записи.

- **Online:** the link above; it also installs as an app (see the “Install” section above).
- **Offline:** download `index.html` and double-click it — it works over `file://` without a network.
- **Your own hosting:** just put the repository files on any static server (GitHub Pages, Netlify, …) — the PWA file set and cache update rules are described in [README-PWA.md](README-PWA.md).
- The first launch seeds a 21-day demo journal so the patterns are visible immediately. “Start my own journal” in Settings removes the demo and keeps only your own records.

## Горячие клавиши · Shortcuts

| Клавиша · Key | Действие · Action |
|---|---|
| `N` | Новый чекин · New check-in |
| `Space` | Старт / пауза сессии вне полей ввода · Start / pause the session outside inputs |
| `Esc` | Закрыть окно или панель · Close the window or panel |

## Архитектура · Architecture

Каждая функция — изолированный блок: чистая логика (объект из pure-функций без DOM) + UI в виде Custom Element (`marsi-*`, light DOM). Регистрация — `Marsi.registerBlock({ id, tag, logic, element })`. Блоки общаются только через единый store (именованные actions) и событийную шину. Все строки интерфейса проходят через `tr()` (блок `core-i18n`); логика никогда не сравнивает переведённые строки.

| Слой · Layer | Блоки · Blocks |
|---|---|
| Ядро · Core | `core-store`, `core-bus`, `core-i18n`, `core-parse`, `core-selector`, `core-trust`, `core-patterns`, `core-audio`, `core-ui` |
| Экраны · Views | `now-view`, `checkin-view`, `backlog-view`, `patterns-view`, `journal-view`, `settings-panel`, `export-import` |
| Служебные · Service | `app-shell`, `demo-seed` |

Контракт блока и инструкция «как вынести блок в любой фронтенд» — в комментарии в начале `index.html` (на русском и английском). Границы блоков помечены баннерами `/* ===== BLOCK: <id> ===== */`.

Each feature is an isolated block: pure logic (an object of DOM-free functions) plus a Custom Element (`marsi-*`, light DOM), registered with `Marsi.registerBlock({ id, tag, logic, element })`. Blocks talk only through a single store (named actions) and an event bus. Every UI string goes through `tr()` (block `core-i18n`); logic never compares translated strings.

The block contract and the “extract a block into any frontend” guide are in the comment at the top of `index.html` (in Russian and English). Block boundaries are marked with `/* ===== BLOCK: <id> ===== */` banners.

## Лицензия · License

MIT © 2026 KlysSG13
