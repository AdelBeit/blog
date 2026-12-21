---
title: "Dropping PR reviews, mostly"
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
---

## The idea

I want to try getting rid of mandatory PR reviews. Most reviews end up as a rubber stamp that slows everyone down, and the person who wrote the code is usually the best judge of whether it's ready. If you write it, you own it: you test it, you ship it, and you deal with what happens after.

## What about people who break things?

This was my main worry. Some people won't own outcomes or test thoroughly, and I don't want that to bring reviews back for everyone. I also don't want to be overly punishing.

My first thought was a threshold. If someone breaks things often, quarantine them for a while so their code gets reviewed again. It works, but it reads as punishment, and people who feel watched start hiding their mistakes.

So I'd go another way. Whoever breaks prod writes the guard for it: a test, a check, or a small agent that learns from that mistake and catches the same kind of problem next time. That's the norm for everyone, not a penalty for a few. You made a problem, you solved it, and the whole team is safer for it. I'd keep the threshold as a quiet backstop, handled one to one, never as policy.

## What counts as breaking things

Anything that hurts customers or the company's bottom line. That includes fraud, leaking personal data and security holes. A misaligned button or a color that's slightly off isn't breaking things, and it doesn't need a second look.

## Where reviews stay

Some mistakes can't be undone. An outage ends, but leaked data stays leaked. So I'd keep code owners, just fewer of them, and only on the parts that really matter, like auth, payments, checkout and anything that touches personal data. Those changes still get a second look, from an automated check or someone who knows that area. Everything else ships on trust.
