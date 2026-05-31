# [Сессионное задание] Итоговый проект. Основы frontend-разработки

Адаптивная вёрстка блога и страницы статьи сервиса YouTalk по [макету Figma](https://www.figma.com/design/NsD6GG3ZWD29ZWzkCMUkjU/Youtalk---Blog?node-id=0-1&p=f).

## Макет

[Figma — YouTalk Blog](https://www.figma.com/design/NsD6GG3ZWD29ZWzkCMUkjU/Youtalk---Blog?node-id=0-1&p=f)

## Структура

```
assets/          — общие стили, иконки, favicon, JS
blog/            — страница блога
article/         — страница статьи
```

Общие блоки хедера и футера вынесены в `assets/css/layout.css`.

## Ограничения реализации

1. В проекте используются **_только_** **PNG и SVG** в соответствии с заданием: SVG для иконок, PNG для картинок.

2. Некоторые элементы (например, блок CTA(callToAction) на странице статьи) видны только на разрешении 1440px. Это осознанное решение: на меньших экранах их нет в макете Figma.

3. Так как в проекте оценивается a11y, добавлен skip-link, теги `fieldset` и `figure`.

