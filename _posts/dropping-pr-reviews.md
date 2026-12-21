---
title: "Dropping PR reviews"
excerpt: ""
coverImage: ""
date: "2026-12-17T12:00:00.000Z"
author:
  name: "Adele Beitvashahi"
  picture: "/assets/author.png"
ogImage:
  url: ""
tags:
  "engineering, management, code review"
hiddenFields: "title"
---

## Dropping PR reviews

We should remove PR approval requirements for merging into main. The current volume of agentic code being generated in any enterprise setting greatly outpaces human review capacity, with companies cutting teams and requiring ever greater pace of output from engineers makes it worse. Given these circumstances most reviews end up as a rubber stamp instead of meaningful understanding by other team members. In effect this just slows everything down without providing meaningful value, and the person who wrote the code is usually the best judge of whether it's ready. If you write it, you own it: you test it, you ship it, and you deal with what happens after.

## What about people who break things?

The problem is some people won't own outcomes or test thoroughly, and the majority shouldn't be punished for follies of the few. 

My first thought was a threshold. If certain people break things often or cause too much harm with their mistakes, then quarantine them for a while so their code needs reviews again. It works, but it reads as punishment, and people who feel watched start hiding their mistakes, or they might slow down too much and refuse to use Agentic coding to move faster lest they generate code they don't understand before shipping it.

So I'd go another way. Whoever breaks prod writes the guard for it: a test, a check, or a small agent that learns from that mistake and catches the same kind of problem next time. If that's the norm that everyone is held by then the people that cause problems don't feel singled out or penalized. This also encourages more ownership; You made a problem, you solved it, and the whole team is safer for it. And I'd keep the threshold as a backstop, handled one on one, on a case by case basis.

## What counts as breaking things

Anything that hurts customers or the company's bottom line. That includes fraud, leaking PII, and security holes. A misaligned button or a color that's slightly off isn't breaking things, and it doesn't need a second look.

## Where reviews stay

Some mistakes can't be undone. An outage ends, but leaked data stays leaked. So I'd keep code owners, just fewer of them, and only on the parts that really matter, like auth, payments, checkout and anything that touches personal data. Those changes still get a second look, from an automated check or someone who knows that area.
