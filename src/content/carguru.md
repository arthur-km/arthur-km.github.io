---
# Название кейса — первое слово в строке над заголовком
name: "Carguru"
# Название во вкладке браузера и описание для поисковиков
title: "Arthur — Carguru App Case"
description: "Carguru is the largest carsharing brand in Latvia. In 2020 at the Scada studio, I designed the entire application and design system for them."
icon: ../assets/carguru/icon.svg
# Строка над заголовком: название · категория · годы
category: "Car sharing"
years: "2020–2025"
headline: "Nice cars deserved a nicer app"
# Цифры под вступлением; link — ссылка со стрелкой после подписи
stats:
  - value: "1st"
    label: "Car sharing service in Latvia"
  - value: "300"
    label: "Cars in the fleet by 2022"
  - value: "4.8"
    label: "7.8K ratings on the"
    link: ["App Store", "https://itunes.apple.com/lv/app/carguru-car-sharing/id1229147815"]
  - value: "5"
    label: "Years leading the design"
# Столбик справа: подпись и текст
info:
  - ["Role", "App logic and interactions, interface design, motion, UI kit"]
  - ["Platforms", "iOS, Android, Web"]
  - ["Team", "Sole designer, with the studio’s art director in the first months"]
# Картинки и видео каждого раздела (## в тексте ниже), по порядку. Пара в квадратных скобках идёт в два столбца
media:
  # I tapped through every branch of four car sharing apps
  -
    - ../assets/carguru/01.webp
  # The whole fleet on one screen
  -
    - ../assets/carguru/02.webp
    - [{ video: /video/carguru-03.mp4, size: [1428, 1620] }, ../assets/carguru/04.webp]
    - ../assets/carguru/05.webp
  # A car card that fits any tariff
  -
    - ../assets/carguru/06.webp
    - [{ video: /video/carguru-07.mp4, size: [1428, 1620] }, ../assets/carguru/08.webp]
  # Blink the lights, then photograph the scratches
  -
    - { video: /video/carguru-09.mp4, size: [2880, 1620] }
    - ../assets/carguru/10.webp
  # One sheet for the whole ride
  -
    - ../assets/carguru/11.webp
    - ../assets/carguru/12.webp
  # Carguru for companies
  -
    - ../assets/carguru/13.webp
    - ../assets/carguru/14.webp
  # Lessons learned
  - []
# Куда ведут «Previous» и «Next» внизу страницы
previous: /barcodes
next: /onetwotrip
---

Carguru was the first car sharing service in Latvia, and in 2020 the largest. It rented clean Toyotas around Riga while others ran the cheapest hatchbacks they could find. The app lagged behind the cars. As one review put it back in 2018: “Best service I&nbsp;have ever used, but app needs update.”

This was my first big project at Scada. As the only designer, I&nbsp;designed the new app for iOS and Android in a&nbsp;few months, then led its design for five more years. I&nbsp;worked directly with Carguru’s CEO and reviewed builds before release. Car sharing is an odd thing to design: most of it happens on the street, next to a&nbsp;car.

## I&nbsp;tapped through every branch of four car sharing apps

Before drawing anything, I&nbsp;went through four car sharing apps from the first launch to the ride history and screenshotted every branch I&nbsp;could reach. Side by side, the flows added up to a&nbsp;map of what a&nbsp;car sharing app needs, and I&nbsp;built the new app from it, section by section.

## The whole fleet on one screen

Every ride starts on the map. Under the map I&nbsp;put a&nbsp;carousel of car cards, so you see the list and the map at once. They’re linked both ways: tap a&nbsp;pin and its card slides in, tap a&nbsp;card and its pin lights up.

A&nbsp;card tells you how far to walk, how much fuel is left and what a&nbsp;minute costs. Zones mark where you can park. If nothing’s close, Radar watches a&nbsp;radius and books the first car that turns up, or just lets you know.

## A&nbsp;car card that fits any tariff

Carguru liked to experiment with pricing: Basic, Split or Pro, each with its own rates for driving, waiting and mileage, and discounts that kept changing. I&nbsp;argued for simpler tariffs, but the experiments went on, so I&nbsp;designed one card that could hold any tariff they came up with, with the old price struck through. It went through dozens of versions as the pricing changed.

Levels sit on top. I&nbsp;drew laurels for Beginner, Advanced and Guru, and each level cuts the bill and unlocks nicer cars.

## Blink the lights, then photograph the scratches

A&nbsp;booked car waits for you, and the map draws the walk to it. In a&nbsp;dark yard every white Corolla looks the same, so I&nbsp;put two buttons right on the screen: blink the lights and turn on the phone’s flashlight.

At the car you photograph any damage in a&nbsp;camera screen I&nbsp;designed for it and tick what’s wrong, from a&nbsp;dirty interior to no washer fluid, before the scratch becomes yours.

## One sheet for the whole ride

From booking to parking, the ride lives in one bottom sheet, and I&nbsp;worked out how it shares the screen with the map. It changes with each stage, from booked to driving, and always shows what the trip costs right now.

Pull it down and it shrinks to a&nbsp;strip, so the map gets the screen back. At the end it turns into a&nbsp;checklist: engine off, lights off, parked inside the zone. If the car won’t lock, an error says so.

## Carguru for companies

Carguru is a&nbsp;service for people, but it also had a&nbsp;branch for companies. A&nbsp;company signs up on a&nbsp;web portal, its employees take the cars, and every ride is billed to the company account. The portal shows what the company spent, who drove and which bill each ride went to. I&nbsp;worked on it too.

## Lessons learned

1\. I’d set up the UI kit with rules and tokens from day one.

2\. I’d test the flows with real drivers: walking to the car, unlocking it, photographing the damage.
