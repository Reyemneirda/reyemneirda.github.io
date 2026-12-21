---
title: I built a system that turns videos into shopping carts
date: 2026-12-21
lang: en
description: >-
  Give me a video URL and I'll give you a shopping cart. Sounds simple enough.
  Here's what it actually takes to find the right products across a catalog of
  200,000+ items, and where AI fits into the equation.
published: false
---
Someone watches a 20-minute YouTube video about a skincare routine.

They like the third product. They have no idea what it's called. They scroll through the description, check the comments, Google a few keywords, and eventually give up.

Somewhere along the way, a sale was lost.

That's the problem we're solving at [VisiShop](https://visishop.ai).

The idea is pretty straightforward. A creator pastes a video URL, we figure out which products they're talking about, find those products in a catalog, and generate a shopping cart with affiliate links.

One input. One output.

Quite a few things in between.

## So, how does it work?

At a high level, the pipeline looks like this.

1. Download the video.
2. Transcribe the audio.
3. Extract the products mentioned.
4. Match them against a catalog of 200,000+ products.
5. Generate a shoppable cart.

Steps 1 and 2 are fairly well-understood problems.

Step 3 is where things get interesting.

Step 4 is where things get fun.

## People don't speak in SKUs

Imagine someone saying this in a video.

> I've been using this little pink bottle from The Ordinary for about three weeks now. I think it's the barrier serum? Anyway, my skin loves it.

A human familiar with skincare might immediately know which product they're referring to.

A SQL query is going to have a slightly harder time.

There's a brand, a color, a vague product name, and a whole lot of information that has nothing to do with the product itself.

And that's a relatively easy example.

People mispronounce brand names. They switch languages. They refer to products they mentioned ten minutes earlier. Sometimes the transcription gets a name completely wrong.

This is where large language models are genuinely useful.

I use OpenAI to extract structured product information from the transcript, giving the rest of the system something it can actually work with.

Now we have a list of products.

Or, more accurately, a list of things we think are products.

We still have to find them.

## Finding one product in 200,000

This is probably my favorite part of the project.

I built a matching engine called **SmartMatch** that combines three different approaches.

### Vector search

I use PostgreSQL with pgvector to search for products based on semantic similarity.

This means a search for "moisturizer for dry skin" can return relevant products even when those exact words don't appear in their titles.

It's particularly useful when the person speaking describes what a product does instead of giving its full name.

### Keyword search

Sometimes you have a perfectly good brand name and a model number.

Use them.

A keyword-based search can be incredibly effective when dealing with specific product references. I use a cascade of keyword searches alongside vector search to retrieve potential matches.

### AI re-ranking

Once we have a smaller set of candidates, GPT helps determine which product best matches what the creator was actually talking about.

The distinction here matters.

Asking an LLM to find a product somewhere in a catalog of 200,000 items is a very different problem from asking it to choose between a handful of relevant candidates.

The second problem is considerably easier to control, evaluate, and price.

And when you're paying for every request, that last part matters quite a bit.

## A video is a job, not an HTTP request

Video processing takes time.

There are files to download, external APIs to call, transcripts to process, and potentially dozens of products to look up.

I don't want a browser tab to be responsible for keeping all of that alive.

The processing pipeline runs asynchronously using BullMQ and Redis, with NestJS handling the backend.

Each stage has a clear responsibility.

That also makes it easier to reason about failures.

If transcription succeeds but product matching fails, why would you download and transcribe the entire video again?

Especially when you've already paid for the transcription.

## Speaking of money

One of the more interesting engineering challenges when building an AI product is figuring out how much your own product costs to run.

Every video has a different duration. Every transcript has a different length. Every creator mentions a different number of products.

A five-minute video reviewing a single camera and a forty-minute video covering someone's entire makeup collection are two very different workloads.

So I built cost tracking into the analysis pipeline.

I want to know how much an individual analysis costs, where that money goes, and what happens to those numbers when I change something.

It's a very useful thing to know before putting a price on a subscription.

## The rest of the iceberg

Of course, getting the right products out of a video is only part of building VisiShop.

There's also the application people actually use.

The frontend, authentication, database schema, subscriptions, payments, public API, documentation, and all the little things you tend to forget about when drawing the first architecture diagram.

I also built a typed TypeScript SDK so other developers can integrate VisiShop into their own applications.

You can have a look at the [API documentation](https://visishop.ai/v1/docs).

For the technically curious, here's what I'm working with.

- **Backend** — NestJS, TypeScript, Prisma
- **Database** — PostgreSQL, pgvector
- **Background processing** — Redis, BullMQ
- **AI and transcription** — OpenAI, Deepgram
- **Frontend** — React, Vite
- **Billing** — Stripe
- **Tooling** — Turborepo, Bun

## What I like about building this

I like working on problems where the user experience is almost suspiciously simple.

Paste a link. Get a shopping cart.

Behind that interaction, I get to work on search algorithms, database design, distributed processing, AI, API design, and frontend development.

I also get to make decisions about where each of those technologies actually makes sense.

Sometimes the answer is an LLM.

Sometimes it's a PostgreSQL index.

Knowing which one to reach for is a pretty big part of the job.

---

I'm Adrien, a senior full-stack engineer with nine years of experience building software.

These days, I split my time between building video commerce at [VisiShop](https://visishop.ai) and AI voice agents at [Maregie.ai](https://maregie.ai).

If you're building something interesting and need someone who can take it from the database to the last pixel, [I'd love to hear about it](mailto:adrien.t.meyer@gmail.com).