---
title: "AI4CKD: Predicting Chronic Kidney Disease Stages"
description: "Machine learning model predicting chronic kidney disease stages from clinical and demographic data, in collaboration with CNHU-HKM (Benin)."
date: 2025-05-01
category: ml
tags: ["Python", "Scikit-learn", "Random Forest", "SVM", "Healthcare"]
cover: "/assets/img/capture_AI4CKD_project.png"
github: "https://github.com/StephaneBah/AI4CKD"
demo: "https://ai4ckd-frontend.onrender.com"
featured: true
---

## Overview

As part of the **AI4CKD** hackathon, we built a machine learning model that predicts chronic kidney disease (CKD) stages from clinical and demographic data collected **before laboratory test results are available**. The goal: support early diagnosis and improve patient care. See the [project folder / report](https://drive.google.com/drive/folders/1Dypyzuf7-goThv3wdRbRMvCdjSUPxpay?usp=drive_link).

## Data

The dataset was provided by **CNHU-HKM (Benin)** in collaboration with the AI4CKD initiative: a real-world African medical data setting, still rare in research.

## Technical Approach

- **Advanced preprocessing** of clinical data (missing values, encoding, normalisation)
- **Statistical analysis** to identify the most predictive variables
- **Comparison of classification models**: Random Forest, SVM, KNN
- **Deployment** of a web interface for real-world predictions

## Stack

Python · Scikit-learn · Pandas · NumPy

## Key Takeaway

In a medical context, collaboration with clinicians and data quality matter more than model complexity. The main challenge was extracting a reliable signal from real, heterogeneous and incomplete data.
