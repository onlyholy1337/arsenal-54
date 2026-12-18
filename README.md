# Шаблон сайта автосервиса «Техцентр КАЛИБР»

Продажный шаблон сайта для мультибрендового техцентра, СТО или профильного автосервиса на **React 19 + TypeScript + Vite + Tailwind CSS v4**.

## Быстрая настройка под клиента за 5 минут

Весь контент, цены, адреса и цвета находятся в `src/config/siteConfig.ts`.

1. **Бренд, город и акцентный цвет** (`siteConfig.brand`):
   - `name`, `subtitle`, `city`, `foundedYear`
   - `themePreset`: `'cobalt'` (фирменный синий) | `'racing-green'` (изумрудно-зелёный) | `'crimson'` (спортивный красный) | `'bronze'` (тёплая бронза).
   - Для живой презентации клиенту откройте сайт с `?demo=1` — в углу появится переключатель всех 4 акцентов.

2. **Приём заявок в Telegram / CRM** (`siteConfig.contacts.webhookUrl`):
   - Вставьте ссылку на webhook (n8n, Make, Albato или PHP/Node-обработчик).
   - Без вебхука форма работает в демо-режиме с выдачей квитанции `#КЛ-XXXX`.

3. **Фотографии клиента** (`public/images/`):
   - `hero-to.jpg`, `hero-suspension.jpg`, `hero-diagnostics.jpg` (16:9, студийные кадры, объект справа).
   - `case-timing.jpg`, `case-brakes.jpg`, `case-dsg.jpg`, `case-alignment.jpg`, `case-suspension.jpg`, `case-electrics.jpg` (4:3, фото реальных работ).

4. **Живая карта Яндекс** (`siteConfig.branches[i].yandexMapEmbedUrl`):
   - Вставьте ссылку виджета конструктора Яндекс.Карт — схема автоматически сменится на интерактивную карту.

## Запуск и сборка

```bash
npm install
npm run dev      # Локальный сервер
npm run build    # Production-сборка в dist/
npm run preview  # Проверка собранного dist/
```
