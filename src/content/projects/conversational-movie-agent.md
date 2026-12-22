---
title: "Conversational Movie Agent"
date: 2026-12-09
tags: ["Python", "LLMs", "RAG", "Knowledge graphs", "SPARQL", "Guardrails"]
summary: "A movie chatbot that answers questions from a knowledge graph, recommends films, answers questions on the EU AI Act with citations and refuses unsafe requests, all on a local open-weight model."
repoUrl: "https://github.com/Frknslmn50/atai-movie-agent"
order: 0
featured: true
---

Course project for Advanced Topics in AI at the University of Zurich (autumn 2026), built jointly in a team of two with Tamer Türker. The course did not allow hosted language models, so everything runs locally.

## Approach

A router reads each message and sends it to one of four parts:

- **Factual questions** are translated from natural language into SPARQL and answered from a movie knowledge graph. The answer is built from the query result, not written by the language model.
- **Recommendations** come from a multi-turn dialogue that collects the user's wishes, filters the films that meet them and ranks them by user ratings.
- **Document questions** are answered with retrieval-augmented generation (RAG) over the EU AI Act and two other documents. Retrieval is hybrid: BM25 keyword search combined with bge-base embeddings, over 1,621 passages. Every answer cites its source passage, and every number in the answer is checked against that passage.
- **Safety guardrails** catch unsafe, toxic and out-of-scope messages and prompt injection, with rules first and a language model for the rest.

The language model is Qwen2.5-7B, quantised to 4 bits and run locally with llama.cpp on a GPU.

## Results

On held-out test sets, which the system was not tuned on:

- Guardrails: 150 of 154 messages handled correctly, with no false refusals.
- Document questions: the correct citation in 32 of 37 answers, and all 10 unanswerable questions correctly left unanswered.

On the 89 development questions the system was tuned on, retrieval reached a Recall@5 of 0.98 and an MRR of 0.835, against 0.83 and 0.647 for a tf-idf baseline.

On our own test cases, the router sent all 82 of 82 messages to the expected part.

## Credits

Built jointly with Tamer Türker. Models: Qwen2.5-7B-Instruct (Apache-2.0) and bge-base-en-v1.5 (MIT).
