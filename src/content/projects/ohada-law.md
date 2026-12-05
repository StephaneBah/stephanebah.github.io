---
title: "OHADA Law: Legal Question Answering with RAG"
description: "Legal question-answering system on OHADA law, powered by retrieval-augmented generation. Winner of the LLMs for OHADA Law Innovation competition (Force-N · Zindi Africa)."
date: 2025-05-15
category: nlp
tags: ["Python", "LLM", "RAG", "NLP", "LangChain", "Zindi"]
github: "https://github.com/StephaneBah"
status: "Winner"
featured: true
---

## Overview

A **legal question-answering** system applied to OHADA law (Organisation for the Harmonisation of Business Law in Africa), built during a hackathon that concluded an AI & NLP training programme.

> **Winning project** of the *LLMs for OHADA Law Innovation* competition organised by Force-N (Senegal) and Zindi Africa, 2025.

## The Problem

OHADA law is dense, technical and hard for non-specialists to access. Being able to ask a question in natural language and get a reliable answer grounded in the official texts saves lawyers and businesses a great deal of time.

## Approach: Retrieval-Augmented Generation

- **Indexing** OHADA legal texts in a vector database
- **Retrieving** the relevant passages for each question (semantic search)
- **Generating** answers with an LLM, constrained to the retrieved sources to limit hallucinations
- **Citing** the source articles to ensure traceability

## Stack

Python · LLMs · RAG · LangChain · Vector databases

## Impact

French-language African legal NLP remains almost unexplored. This project shows that a well-designed RAG approach can make a complex legal corpus truly searchable.
