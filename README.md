# Hiking API

A REST API for hiking trails in Georgia: places like Mestia to Ushguli, Gergeti Trinity, or the Truso valley.

## Features
- Anyone can browse trails and read reviews, and filter by region, difficulty or length
- Logged-in users can add a trail, rate trails and save favorites
- New trails start as pending until an admin approves them
- Guides can create group hikes; users can join until the group is full

## Tables
users, trails, reviews, favorites, hikes, hike_participants

## Business rules
- Only the author or an admin can edit a trail
- One review per user per trail, and you can't review your own trail
- You can't join a hike that's already full

## Run
    npm install
    cp .env.example .env
    npm run dev