---
title: "Zindi ARC Challenge: Abstract Reasoning with LLMs"
description: "AI research competition on the Abstraction and Reasoning Corpus (ARC). Transductive inference with LLMs generating and executing per-instance code. Score of 0.30 on the private test set."
date: 2025-03-01
category: nlp
tags: ["Python", "LLMs", "Reasoning", "Code Generation", "Zindi"]
github: "https://github.com/StephaneBah"
demo: "https://zindi.africa"
---

## Overview

Participation in the **Zindi ARC Challenge Africa** hackathon, an AI research competition centred on the **Abstraction and Reasoning Corpus (ARC)**: a notoriously hard benchmark designed to measure abstract reasoning rather than memorisation.

## The ARC Problem

Each task shows input/output examples as coloured grids. The system must **infer the transformation rule** and apply it to a new input. The rules change from task to task: you have to reason, not memorise.

## Approach

Exploring **transductive inference** methods that rely on **LLMs** to generate and execute solutions as **exact code**, specific to each problem instance:

- Representing the grids and injecting the examples into the context
- Generating candidate Python code with the LLM
- Executing and validating the solutions on the training examples

## Result

**0.30** accuracy on the Zindi private test set.

## Stack

Python · LLMs · Code generation

## Takeaway

The challenge highlighted the limits of LLMs on pure symbolic reasoning, and the value of hybrid "generate + execute code" approaches to work around them.
