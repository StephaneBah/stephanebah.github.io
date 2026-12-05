---
title: "Automated Exam Scheduling System"
description: "Automatic generation of university exam timetables with constraint programming, with optimal room assignment under capacity and schedule constraints."
date: 2024-12-01
category: opt
tags: ["Python", "Constraint Programming", "Optimisation", "Operations Research"]
github: "https://github.com/Ynvers/Planification_exams"
---

## Overview

An automated university exam scheduling system based on **constraint programming**, designed to optimise a university's exam timetables.

## The Problem

Building an exam timetable by hand is slow and error-prone: schedule conflicts for students, overcrowded rooms, exams too close together. The challenge is to automatically produce a **valid and optimised** schedule.

## Approach: Constraint Programming

The solution efficiently assigns exams to available rooms while respecting the key constraints:

- **Room capacity**: never exceed the number of seats
- **Student timetables**: no conflicts (two exams at the same time)
- **Time between exams**: enough spacing for students

## Stack

Python · Constraint Programming · Operations Research

## Impact

This kind of tool applies directly to IFRI-UAC and other institutions, replacing a manual process that takes several days with automatic generation in moments.
