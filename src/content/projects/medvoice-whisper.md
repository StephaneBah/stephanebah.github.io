---
title: "MedVoice: Whisper Fine-Tuned for African-Accented Medical French"
description: "Adapting Whisper Small to African-accented French in radiology. WER reduced from 109.6% to 20% (+75%), along with the first open-source dataset of African-accented medical French."
date: 2025-09-01
category: speech
tags: ["Python", "Whisper", "ASR", "PyTorch", "Healthcare", "Open Source"]
cover: "/assets/img/MedVoice_Interface.png"
github: "https://github.com/StephaneBah/medvoice_ai"
featured: true
---

## Overview

MedVoice is an automatic speech recognition (ASR) project targeting a blind spot of existing technologies: **African-accented French in the medical domain**. I adapted the **Whisper Small** model to radiology reports to turn it into a transcription tool that practitioners can actually use.

## An Open-Source Contribution

Beyond the model, the project produced the [first open-source dataset of African-accented French](https://huggingface.co/datasets/StephaneBah/Africa_Radiology_FR) for speech recognition in the medical domain: a resource that was almost non-existent until now.

This work is also the subject of my [Bachelor's thesis](https://www.dropbox.com/scl/fi/1c9ajjst86k4iq3728dkd/M-moire_Licence_St-phane_AHOLOU-BAH_16_04_2026.pdf?rlkey=h6gzq04vl7te97otph4qyqhrq&st=cp1a8v8g&dl=0).

## Key Result

| Metric | Before | After |
|---|---|---|
| Word Error Rate (WER) | 109.6% | **20%** |

That is a **75% improvement** in transcription accuracy on our test sample.

## Technical Approach

- Building and cleaning an audio + transcript corpus (radiology)
- Fine-tuning `whisper-small` on the target domain and accent
- WER evaluation on a representative test set
- Integration into a medical transcription application (MedVoice)

## Stack

Python · HuggingFace Transformers · Whisper · PyTorch

## Context

A project carried out as a continuation of my AI engineering internship at **AdjibolaTech**, working on AI-based telemedicine solutions.
