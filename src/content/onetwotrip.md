---
# Название кейса — первое слово в строке над заголовком
name: "OneTwoTrip"
# Название во вкладке браузера и описание для поисковиков
title: "Arthur — OneTwoTrip Case"
description: "OneTwoTrip is one of Russia’s oldest travel booking services, with more than 11 million users. I redesigned the hotel page for the web and the iOS app — one template for over 3 million properties."
icon: ../assets/onetwotrip/icon.svg
# Строка над заголовком: название · категория · годы
category: "Travel"
years: "2025–2026"
headline: "The hotel page for 11 million travelers"
# Цифры под вступлением; link — ссылка со стрелкой после подписи
stats:
  - value: "11M+"
    label: "Users"
  - value: "3M+"
    label: "Properties on one page template"
  - value: "A/B"
    label: "Bookings test won by the new hotel page"
  - value: "2"
    label: "Days to solo-build our 1st ChatGPT app"
# Столбик справа: подпись и текст
info:
  - ["Role", "Interface design, front end of the ChatGPT app, mentoring a mid-level designer"]
  - ["Platforms", "Web, iOS, Android, ChatGPT"]
  - ["Team", "PM, design director, analysts, developers"]
# Ссылка со стрелкой под столбиком
link: ["onetwotrip.com", "https://www.onetwotrip.com"]
# Картинки и видео каждого раздела (## в тексте ниже), по порядку. Пара в квадратных скобках идёт в два столбца
media:
  # Judge a hotel by its cover
  -
    - { video: /video/onetwotrip-01.mp4, size: [2880, 1620] }
    - { video: /video/onetwotrip-02.mp4, size: [2880, 1620] }
  # Room cards you can configure
  -
    - ../assets/onetwotrip/03.png
    - { video: /video/onetwotrip-04.mp4, size: [2880, 1428] }
  # Ready for whatever the hotel filled in
  -
    - ../assets/onetwotrip/05.webp
    - [../assets/onetwotrip/06.webp, { video: /video/onetwotrip-07.mp4, size: [1428, 1620] }]
  # The same page, native on iOS
  -
    - ../assets/onetwotrip/08.webp
    - [../assets/onetwotrip/09.webp, ../assets/onetwotrip/10.webp]
    - ../assets/onetwotrip/11.webp
    - [{ video: /video/onetwotrip-12.mp4, size: [1428, 1620] }, { video: /video/onetwotrip-13.mp4, size: [1428, 1620] }]
  # Designed and built for ChatGPT
  -
    - ../assets/onetwotrip/14.webp
    - ../assets/onetwotrip/15.webp
  # Lessons learned
  - []
# Куда ведут «Previous» и «Next» внизу страницы
previous: /carguru
next: /tweek
---

OneTwoTrip is one of Russia’s oldest travel booking services, with more than 11 million users and over 3 million properties, all on a&nbsp;single page template. I&nbsp;set out to make that template feel like each hotel’s own website.

After several years at a&nbsp;design studio, I&nbsp;joined a&nbsp;large product company as the designer of its Hotels vertical, with a&nbsp;PM, analysts, a&nbsp;design director and designers on the other verticals around me. The product’s design had aged, and while it moved to a&nbsp;new look, I&nbsp;redesigned the hotel page for the web and iOS and worked out its product decisions together with the PM. Later I&nbsp;designed a&nbsp;ChatGPT app for Solartrip, OneTwoTrip’s international sub-brand, and coded its front end myself.

## Judge a hotel by its cover

A&nbsp;guest looks at the photo first, then the name, then the price. So, unlike the listing cards at the 15 competitors I&nbsp;audited, the page opens like a&nbsp;hotel’s own website: one photo across the full width, with the name set into it like a&nbsp;magazine cover. White text on a&nbsp;photo is usually avoided, since nobody knows what a&nbsp;hotel will upload, so I&nbsp;built layered gradients that keep the name readable and tested them on the darkest and lightest photos. Making that hold up for every hotel, with any photos and any number of them, was the idea I&nbsp;carried through the whole project.

Rather than pick a&nbsp;mosaic or a&nbsp;slider, I&nbsp;combined them: you see several photos straight away and flip through the rest from the first cell without leaving the first screen. With three, two or one photo, the mosaic merges its cells.

## Room cards you can configure

Rooms used to be horizontal rows that took up a&nbsp;lot of space. I&nbsp;turned each one into a&nbsp;card led by its own photo gallery, because after the hotel itself people want to see the room. Rooms come with options a&nbsp;guest can change, from the bed to the cancellation terms. I&nbsp;proposed putting them in the card as pills instead of radio buttons. Each pill shows only the difference to what’s already picked, and the price updates as you tap. The cards stand side by side, so rooms compare at a&nbsp;glance.

We first A/B tested the vertical cards on the old components, and people booked more. Then the whole new page went through an A/B test on part of the traffic, won and now serves every user. The analysts and the PM owned the numbers; I&nbsp;worked from their findings, test results included.

## Ready for whatever the hotel filled in

Hotels fill in their own pages in an extranet, and most fields are optional. One lists three amenities, another ninety. So I&nbsp;designed every block on the page for each case: a&nbsp;block with nothing to show simply disappears, and a&nbsp;hotel with sparse data looks as finished as one with every field filled in.

With the PM we kept asking developers and analysts what the data could look like, until we ran out of surprises. Every state went into the spec, so developers had nothing left to ask, and I&nbsp;reviewed the builds before release.

## The same page, native on iOS

The iOS app still had the old hotel screen. The new one has the same order and content as the web, and the same rule that any hotel’s data has to look right. Everything else comes from the platform: navigation, sheets and scrolling follow native iOS patterns. I&nbsp;designed it end to end, down to the spec for every block. The Android version is the same design, switched to Android’s own components through tokens. The iOS and Android versions are in development.

## Designed and built for ChatGPT

Solartrip is OneTwoTrip’s sub-brand for the international market, and it takes payment in crypto. It also has its own app inside ChatGPT, the company’s first. Ask where to stay, and it answers right in the chat with eight hotel cards in a&nbsp;carousel, so nobody has to leave the conversation to compare prices and ratings. We had also planned a&nbsp;map, a&nbsp;list view and full-screen hotel details, then went back to the carousel to fit the deadline.

The cards follow ChatGPT’s own look, down to the system font. I&nbsp;offered to build the front end myself, and the team agreed. Claude Code and I&nbsp;wrote it in two days from my spec, and a&nbsp;developer connected it to the data. It went live in October 2026 and has already brought in its first bookings.

## Lessons learned

1\. I’d offer to build the front end of the whole hotel page on the web too, as I&nbsp;did for the ChatGPT app.

2\. Next time I’d take part in setting the metrics from the start, together with the PM and the analysts, so each design decision has a&nbsp;number to answer to.
