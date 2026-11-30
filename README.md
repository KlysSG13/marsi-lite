# МАРСИ-lite · MARSI-lite

**Энерго-диспетчер микрошагов**: голосовой чекин за 15 секунд → ровно один следующий шаг, подобранный под текущую энергию, время и настроение, — с объяснением выбора в числах.

**An energy dispatcher for micro-steps**: a 15-second voice check-in → exactly one next step matched to your current energy, time and mood — with the choice explained in numbers.

**Один самодостаточный `index.html`. Ноль внешних запросов. Данные не покидают устройство.**
**One self-contained `index.html`. Zero external requests. Data never leaves your device.**

🌐 **Live:** https://klyssg13.github.io/marsi-lite/

<img src="docs/screens/now-dark.jpg" alt="Главный экран «Сейчас»: шкала энергии и ровно один шаг с объяснением «почему он»" width="100%">

---

## Зачем / Why

Длинный список задач — это не план, а двадцать мелких решений каждое утро. МАРСИ-lite убирает выбор: вы говорите, как себя чувствуете, — и получаете ровно один следующий шаг, который по силам именно сейчас. Система подстраивается под состояние, а не наоборот: мало энергии — короче и проще шаг, а пропустить шаг — нормально.

Это практическая ветка [метода МАРСИ](https://github.com/KlysSG13/marsi-article): детерминированный движок решений вместо «просто соберись».

A long task list is not a plan — it's twenty small decisions every morning. MARSI-lite removes the choice: say how you are, and get exactly one next step that fits right now. The system adapts to your state, not the other way around: low energy → a shorter, simpler step, and skipping a step is fine.

A practical branch of the [MARSI method](https://github.com/KlysSG13/marsi-article): a deterministic decision engine instead of “just pull yourself together”.

## Как это работает / How it works

1. **Чекин.** Одно нажатие на микрофон — 15–30 секунд речи: «спал пять часов, энергия на троечку, тревожно, есть час». Локальный парсер превращает фразу в числа.
2. **Один шаг.** Жёсткий фильтр по энергии и времени, затем ранжирование. На главном экране — ровно один шаг, никаких списков.
3. **Почему он.** Объяснение собрано из реальных чисел: сколько шагов отсечено, вес победителя, вклад срочности, ценности и доверия.
4. **Сессия.** Таймер на timestamp'ах — переживает перезагрузку страницы.
5. **Один тап.** «Зашло» / «Не зашло» — индекс доверия плавно пересчитывается.
6. **Дальше.** Следующий один шаг — или спокойное «на сегодня достаточно».

One tap on the mic → 15–30 seconds of speech → numbers → one step → “why this one” in real figures → a timestamp-based timer → a single-tap outcome that updates the trust index → the next single step.

## Формула / The math

```
score = 0.45·срочность + 0.35·ценность + 0.20·trust(тип, время суток) + moodBonus + focusBonus − skipCooldown

localRate = (good + 1) / (good + bad + 2)                 # Beta-сглаживание
trust     = (n·localRate + 3·rate(тип)) / (n + 3)          # shrinkage к типу нагрузки
```

Сначала шаги отсекаются жёстко: `r ≤ energy_budget` и `estMin ≤ time_budget`. Если ничего не прошло — берётся самый короткий или самый лёгкий шаг, и об этом говорится прямо.

First the hard filters: `r ≤ energy_budget` and `estMin ≤ time_budget`. If nothing passes, the shortest or the lightest step is taken — and the explanation says so.

## Что умеет / Features

| | |
|---|---|
| **Чекин** | Голос (SpeechRecognition, ru-RU; авто-стоп по тишине 1.2 с, кап 30 с), текст или вручную: 4 ползунка, степпер сна, чипы настроения. Превью «что будет выбрано» пересчитывается, пока двигаются ползунки. |
| **ε вместо догадок** | Не прозвучало — значит неизвестно: поле помечается ε, селектор подставляет осторожный дефолт и говорит об этом в объяснении. |
| **Селектор** | Фильтр энергии, фильтр времени, ранжирование с доверием, бонусами настроения и фокуса. Вывод никогда не пустой. |
| **Доверие** | Индекс «тип нагрузки × время суток»: растёт и падает плавно, без скачков на малых выборках. |
| **Закономерности** | Пассивно из чекинов и сессий: сон и deep-шаги, поздний отбой и следующий день, лучшее окно, энергия и доля «зашло» по времени суток. Вывод — только при n ≥ 5, иначе честное «копится». Матрица 4×4, экспорт в Markdown и JSON. |
| **«Не сейчас»** | Откладывает шаг на 2 часа и мгновенно перевыбирает другой. Причина («устал / не то / нет времени») на один выбор меняет бюджет. |
| **Бэклог** | Вторичный раздел: проекты-аккордеоны, полный CRUD, live-поиск, фильтры, сортировка, drag-and-drop и кнопки ↑/↓, массовый выбор с undo, сохранённые виды. |
| **LLM — опционально** | OpenAI-совместимый парсер, выключен по умолчанию; таймаут 8 с, одна повторная попытка, детерминированный fallback с тостом. Без LLM работает всё. |
| **Данные** | IndexedDB (резервная копия — localStorage), экспорт/импорт одного JSON с голосовыми заметками, демо-журнал на 21 день и «Начать свой журнал» в один клик. |
| **Оформление** | Тёмная и светлая темы, тихие WebAudio-сигналы с mute, тосты с undo, фокус-трап, aria-live, 360px без горизонтального скролла, reduced-motion. |

*Voice check-in · ε instead of guessing · hard energy/time filters · explainable ranking · trust index (type × daypart) · passive state↔output patterns · “not now” reschedule · secondary backlog CRUD · optional LLM parser with deterministic fallback · IndexedDB + JSON export.*

## Экраны / Screens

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

## Приватность / Privacy

Всё считается и хранится на устройстве: IndexedDB (метаданные и голосовые заметки), резервная копия в localStorage. Никаких аккаунтов, аналитики, CDN и шрифтов с Google Fonts. Распознаванием речи занимается встроенный движок браузера. Ключ LLM (если задан) хранится только на устройстве.

Everything is computed and stored on the device: IndexedDB for metadata and voice notes, with a localStorage mirror. No accounts, analytics, CDNs or Google Fonts. Speech recognition is done by the browser's own engine. The LLM key (if any) stays on the device.

## Запуск / Run

- **Онлайн:** https://klyssg13.github.io/marsi-lite/
- **Офлайн:** скачать `index.html` и открыть двойным кликом — файл работает по `file://` без сети.
- При первом запуске заполняется демо-журнал на 21 день, чтобы закономерности были видны сразу. Кнопка «Начать свой журнал» в настройках убирает демо и оставляет только ваши записи.

**Online:** the link above. **Offline:** download `index.html` and double-click it — it works over `file://` without a network. The first launch seeds a 21-day demo journal so the patterns are visible immediately; “Начать свой журнал” in settings removes the demo and keeps only your own records.

## Горячие клавиши / Shortcuts

| Клавиша | Действие |
|---|---|
| `N` | Новый чекин |
| `Space` | Старт / пауза сессии (вне полей ввода) |
| `Esc` | Закрыть окно или панель |

## Архитектура / Architecture

Каждая функция — изолированный блок: чистая логика (объект из pure-функций без DOM) + UI в виде Custom Element (`marsi-*`, light DOM). Регистрация — `Marsi.registerBlock({ id, tag, logic, element })`. Блоки общаются только через единый store (именованные actions) и событийную шину.

| Слой | Блоки |
|---|---|
| Ядро | `core-store`, `core-bus`, `core-parse`, `core-selector`, `core-trust`, `core-patterns`, `core-audio`, `core-ui` |
| Экраны | `now-view`, `checkin-view`, `backlog-view`, `patterns-view`, `journal-view`, `settings-panel`, `export-import` |
| Служебные | `app-shell`, `demo-seed` |

Контракт блока и инструкция «как вынести блок в любой фронтенд» — в комментарии в начале `index.html`. Границы блоков помечены баннерами `/* ===== BLOCK: <id> ===== */`.

Each feature is an isolated block: pure logic (an object of DOM-free functions) plus a Custom Element (`marsi-*`, light DOM), registered with `Marsi.registerBlock({ id, tag, logic, element })`. Blocks talk only through a single store (named actions) and an event bus. The block contract and the “extract a block into any frontend” guide are in the comment at the top of `index.html`.

## Лицензия / License

MIT © 2026 KlysSG13
