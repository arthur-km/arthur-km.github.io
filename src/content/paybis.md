---
# Название кейса — первое слово в строке над заголовком
name: "Paybis"
# Название во вкладке браузера и описание для поисковиков
title: "Arthur — Paybis App Case"
description: "Paybis is a crypto exchange with 6.9 million users. In 2021 the company had a revolutionary banking idea: one iOS app where crypto and euros share a balance and a single card pays from either. I designed the whole app on my own over six months."
icon: ../assets/paybis/icon.svg
# Строка над заголовком: название · категория · годы
category: "Fintech, crypto"
years: "2021"
headline: "Bitcoin and euros, one balance, one card"
# Цифры под вступлением; link — ссылка со стрелкой после подписи
stats: []
# Столбик справа: подпись и текст
info:
  - ["Role", "App architecture, interface design, component library"]
  - ["Platform", "iOS"]
  - ["Team", "Sole designer, working directly with the CEO"]
# Картинки и видео каждого раздела (## в тексте ниже), по порядку. Пара в квадратных скобках идёт в два столбца
media:
  # A map of the app before the first screen
  -
    - ../assets/paybis/01.webp
  # One number for all your money
  -
    - ../assets/paybis/02.webp
    - [{ video: /video/paybis-03.mp4, size: [1428, 1620] }, { video: /video/paybis-04.mp4, size: [1428, 1620] }]
    - [{ video: /video/paybis-05.mp4, size: [1428, 1620] }, { video: /video/paybis-06.mp4, size: [1428, 1620] }]
  # One card, every wallet
  -
    - ../assets/paybis/07.webp
    - [{ video: /video/paybis-08.mp4, size: [1428, 1620] }, { video: /video/paybis-09.mp4, size: [1428, 1620] }]
  # One wallet, many addresses
  -
    - ../assets/paybis/10.webp
    - [{ video: /video/paybis-11.mp4, size: [1428, 1620] }, { video: /video/paybis-12.mp4, size: [1428, 1620] }]
  # One form for every operation
  -
    - ../assets/paybis/13.webp
    - [../assets/paybis/14.webp, { video: /video/paybis-15.mp4, size: [1428, 1620] }]
  # One sheet for every transaction
  -
    - ../assets/paybis/16.webp
    - [../assets/paybis/17.webp, ../assets/paybis/18.webp]
  # Crypto for anyone in your contacts
  -
    - ../assets/paybis/19.webp
    - ../assets/paybis/20.webp
  # Emotional design in a banking app
  -
    - { video: /video/paybis-21.mp4, size: [2880, 1620] }
    - [{ video: /video/paybis-22.mp4, size: [1428, 1620] }, { video: /video/paybis-23.mp4, size: [1428, 1620] }]
  # Lessons learned
  - []
# Куда ведут «Previous» и «Next» внизу страницы
previous: /tweek
next: /barcodes
---

Paybis is a&nbsp;crypto exchange founded in 2014 that today serves 6.9 million users in 180 countries. In 2021 it had no mobile app yet, and its customers could buy and sell bitcoin but had nowhere to spend it: no card, only an old web wallet. The CEO wanted one app where crypto and euros sit side by side, with a&nbsp;card that pays from either. At the time, that was a&nbsp;new idea.

Over six months I&nbsp;designed the whole iOS app on my own, from the first visual concept and the architecture to the last success screen. The CEO and I&nbsp;met two or three times a&nbsp;week and set the requirements together: he brought the market and crypto, I&nbsp;brought how people would use it. We argued often. I&nbsp;also built and ran the component library that kept the whole app consistent. This is 2021 work. Paybis still lists the card and a&nbsp;new app as coming soon.

## A&nbsp;map of the app before the first screen

Once the CEO approved my visual concept, I&nbsp;worked out the structure: navigation, the blocks on each screen and how screens connect. This sitemap set the app’s architecture: five tabs, Home, Card, Wallets, Payments and Exchange, and everything behind them, from sign-up to group bills. It held: we didn’t have to redraw it once in six months.

## One number for all your money

Home shows everything you own on one screen. I&nbsp;built it from widgets, some of them yours to arrange, and put one total first: euros and crypto added up, and how it moved in the last 24 hours.

The card widget wears the design you picked when ordering and shows how many wallets stand behind it. I&nbsp;also added spending analytics to the bottom of Home, in euros whatever you paid with, so one screen shows both what you have and where it went.

## One card, every wallet

Link wallets to the Paybis card and decide which one pays first. I&nbsp;came up with a&nbsp;Rearrange list for that: put bitcoin on top, and the card spends bitcoin first. If that isn’t enough, it moves down the list, so a&nbsp;single card payment can be split across several wallets.

## One wallet, many addresses

Each wallet has a&nbsp;name you can change, a&nbsp;balance in coins and in euros, and its change over 24 hours. Wallets hold only crypto: euro accounts live under Card, next to the card that spends them.

The price chart runs from one day to all time, and you can drag along it to any point. Scroll down and the wallet’s addresses appear, each with its own alias. I&nbsp;designed it so a&nbsp;crypto wallet reads like a&nbsp;bank account, and the blockchain details are one scroll away.

## One form for every operation

Buy, sell, top up, exchange, send to your own wallet or someone else’s: Paybis has many ways to move money, and I&nbsp;gave all of them one form, built as one component. A&nbsp;crypto amount always needs its value in euros beside it, a&nbsp;euro amount doesn’t, and the same form handles both. Once you’ve bought bitcoin, you already know how to sell it.

## One sheet for every transaction

A&nbsp;card payment and a&nbsp;bitcoin transfer open the same sheet, in about 25 versions. The top never moves: amount, merchant, date. Below, the sheet shows what this kind of money needs: wallet addresses for crypto, rate and fee for a&nbsp;foreign currency. However you paid, you can see which wallet it came from.

## Crypto for anyone in your contacts

Payments looks like a&nbsp;contact list: pick a&nbsp;person, type an amount, add a&nbsp;note or a&nbsp;GIF. For someone in the same room I&nbsp;came up with a&nbsp;radar: people nearby appear around you, or as a&nbsp;list if you prefer.

## Emotional design in&nbsp;a banking app

Most banking apps are dull, and I&nbsp;wanted this one to be a&nbsp;pleasure to open. Onboarding and the empty card tab are stories you tap through. The card catches the light as you tilt the phone. Every finished operation gets its own success screen with confetti, saying exactly what happened: money sent, bitcoin swapped for euros.

## Lessons learned

1\. Visually it has aged: I’d update the icons and type.

2\. I’d also make it warmer. It’s mostly white and gray, and there was room for more emotion than the success screens and stories.
