---
# Название кейса — первое слово в строке над заголовком
name: "Tweek"
# Название во вкладке браузера и описание для поисковиков
title: "Arthur — Tweek App Case"
description: "Tweek is a zen weekly task planner for work and routines. It's an in-house product from the Scada Studio, where I worked."
icon: ../assets/tweek/icon.svg
# Строка над заголовком: название · категория · годы
category: "Productivity"
years: "2020–2025"
headline: "The weekly planner for people who gave up on to-do apps"
# Цифры под вступлением; link — ссылка со стрелкой после подписи
stats:
  - value: "1M"
    label: "Registrations"
  - value: "#2"
    label: "On Product Hunt, twice"
  - value: "3×"
    label: "Monthly active users in 18 months, to 100K"
  - value: "4.8"
    label: "On the"
    link: ["App Store", "https://apps.apple.com/us/app/tweek-minimal-to-do-list/id1535438855"]
# Столбик справа: подпись и текст
info:
  - ["Role", "Interface design, illustration, marketing assets"]
  - ["Platforms", "iOS, Android, iPad, Web"]
  - ["Team", "Art director, one developer and me"]
# Картинки и видео каждого раздела (## в тексте ниже), по порядку. Пара в квадратных скобках идёт в два столбца
media:
  # Seven days on one page
  -
    - [{ video: /video/tweek-01.mp4, size: [1428, 1428] }, ../assets/tweek/02.webp]
    - ../assets/tweek/03.webp
    - [../assets/tweek/04.webp, ../assets/tweek/05.webp]
  # From a single line to a full editor
  -
    - [../assets/tweek/06.webp, ../assets/tweek/07.webp]
    - ../assets/tweek/08.webp
  # Every fourth Friday
  -
    - ../assets/tweek/09.webp
  # Jay, Tody, Finch, Sora, Weka, Ruff
  -
    - ../assets/tweek/10.webp
  # The week on the lock screen
  -
    - [{ video: /video/tweek-11.mp4, size: [1428, 1428] }, ../assets/tweek/12.webp]
    - ../assets/tweek/13.webp
  # One poster style across the app
  -
    - { video: /video/tweek-14.mp4, size: [2880, 1428] }
    - ../assets/tweek/15.webp
    - [../assets/tweek/16.webp, { video: /video/tweek-17.mp4, size: [1428, 1428] }]
  # Less is better, said sixteen ways
  -
    - { video: /video/tweek-18.mp4, size: [2880, 1428] }
    - ../assets/tweek/19.webp
  # Before the install
  -
    - ../assets/tweek/20.webp
  # Styles that stayed in the file
  -
    - ../assets/tweek/21.webp
    - ../assets/tweek/22.webp
    - ../assets/tweek/23.webp
  # A watch app that never got built
  -
    - ../assets/tweek/24.webp
  # Lessons learned
  - []
# Куда ведут «Previous» и «Next» внизу страницы
previous: /onetwotrip
next: /paybis
---

Tweek is a&nbsp;weekly planner that looks like a&nbsp;paper diary: seven days on a&nbsp;page and no hourly grid. Scada, a&nbsp;design studio in Riga, built it for themselves and to their own taste.

I&nbsp;joined when the mobile app was still the website in a&nbsp;WebView wrapper. For almost five years I&nbsp;led its design as it grew into a&nbsp;full app on every platform: first alongside Karl Plaude, the studio’s founder, and then on my own, with no product manager on the team.

## Seven days on one page

People open Tweek to see the whole week at once, so that overview stays the core of the product: a&nbsp;list of days with task pills and checkmarks. Everything I&nbsp;designed later had to fit around it.

When we added a&nbsp;month view, task names no longer fit into a&nbsp;day cell. I&nbsp;came up with dots in each task’s own color instead, so one look at the month tells you which days are busy and with what.

## From a single line to a full editor

A&nbsp;task used to be just a&nbsp;title and a&nbsp;line of text. Over three years I&nbsp;designed everything its sheet gained: formatted text, images, files, dividers and subtasks. Subtasks went into Premium. Planning New Year’s dinner, you break it down into dishes and tick them off inside the task, with no second list anywhere.

I&nbsp;kept all of it behind a&nbsp;tap: the sheet opens over the week and tucks away again, so the week didn’t get any heavier.

## Every fourth Friday

A&nbsp;task has four settings: repeat, date and time, color and reminder. In the WebView they were browser forms. Rebuilding the app without it took us a&nbsp;month. I&nbsp;designed a&nbsp;picker for each one and brought all four to iOS conventions, so they work as one set.

Repeat was the interesting one. Daily and weekly are easy, but the picker also had to handle rules like every fourth Friday or the last Monday of the month, and spell them out so you check once and trust it. Setting a&nbsp;time in Tweek now feels like setting a&nbsp;time anywhere else on your phone.

## Jay, Tody, Finch, Sora, Weka, Ruff

Tasks started with six colors. I&nbsp;opened up the full palette, and the app picks a&nbsp;text color that stays readable on top.

I&nbsp;proposed ten to twelve themes, each a&nbsp;new set of the app’s color tokens. Six shipped, each named after a&nbsp;bird. They launched in March 2025 together with subtasks, both my work, and that release became Tweek’s best launch on Product Hunt.

## The week on the lock screen

Most of the time you open a&nbsp;planner just to see what’s on today, and Tweek had no widgets at all. I&nbsp;pushed for them from the start and designed the whole set, for the lock screen and the home screen, from a&nbsp;single day up to a&nbsp;full month.

To check your week, you no longer need to open Tweek.

## One poster style across the app

In the web version Tweek’s poster look was only a&nbsp;hint: heavy grotesk type, accent colors and no gradients. I&nbsp;developed it and carried it into everything new in the app, so it all reads as one product:

- feature sheets with illustrations I&nbsp;drew myself
- a&nbsp;bright, swipeable Premium paywall in place of the old screen left over from the web
- the Premium badge, the bird from the logo with a&nbsp;simple spinning animation
- the profile menu, which I&nbsp;restructured, with a&nbsp;Premium banner on top and the same layout on the web

## Less is better, said sixteen ways

Tweek’s slogan is “Less is better”, and it has to hold up in 16 languages, including Chinese, Japanese, Korean and Hindi. Polish gave the longest strings, while Chinese characters and Devanagari behave nothing like Latin text in an interface. I&nbsp;checked my layouts in several languages while they were still mockups, so the interface holds any string length and script.

## Before the install

Most people meet Tweek in the App Store, in an Instagram story or on Product Hunt before they ever open it. I&nbsp;redid the App Store screenshots, which were years old, and made the promo stories and the materials for Product Hunt launches, all in 16 languages, so the product looks the same outside as it does inside.

## Styles that stayed in the file

Alongside the color themes I&nbsp;proposed styles that changed the background, the text color and the typeface. I&nbsp;drew on Brutalism, Art Deco and Constructivism for them, and each one turned the planner into a&nbsp;different object. The team went with the safer option and shipped only the color themes.

## A watch app that never got built

On your wrist, a&nbsp;planner only has to answer one question: what’s on today. I&nbsp;designed a&nbsp;separate interaction for the watch: the week shrinks to a&nbsp;list of days, and you can open a&nbsp;task, change its color or set a&nbsp;date right on the small screen. Development never got to it.

## Lessons learned

1\. After launch we tracked which themes people turned on, and many tried them. Today I’d agree with the team before the release on the numbers to watch, from themes and widgets turned on to how they move Premium sales.

2\. I’d set up a&nbsp;proper design system from day one; I&nbsp;paid for skipping it early on.

3\. I’d push the poster style further and lean less on native iOS controls, and I’d calm the colors down: today the app feels too bright to me.

4\. I’d still argue for shipping the styles.

5\. The watch designs have aged enough that I’d start them over.
