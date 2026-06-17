# Movie Recommender App

A group-based movie recommendation app designed to solve a very real problem: friends arguing over which horror movie to watch next.

This app helps a group keep track of movies they have already seen and recommends only films that **nobody in the group has watched yet**. The goal is to make movie nights easier, fairer, and much less chaotic.
<img width="1892" height="905" alt="image" src="https://github.com/user-attachments/assets/88d336a0-4cd5-4f4e-a769-4c3a09f9e6e9" />
## Overview

The Movie Recommender App is being built for friend groups who love movies, especially horror films, but constantly run into the same issue: everyone has seen different things.

Instead of one person suggesting a movie and another saying, “I’ve already seen that,” the app compares everyone’s watched lists and recommends movies that are new to the entire group.

In the near future, the app will support a **Group Mode**, where multiple users can combine their watched movie history and receive recommendations based on shared availability.

## Core Idea

The app will:

- Store each user’s watched movie list
- Compare watched lists across a group
- Filter out movies that anyone in the group has already seen
- Recommend movies that are new to everyone
- Use an AI-powered agentic loop to improve recommendations
- Focus mainly on horror films, with room to expand into other genres later

## Why This App Exists

Movie nights should be fun, not a negotiation.

This project started because my friends often argue about which horror movie to show me. Each person has already seen different films, so finding something fresh for everyone can be difficult.

This app is meant to keep everyone on the same page by making recommendations based on the group’s combined watched history.

## Planned Features

### Group Mode

Users will be able to create or join a group. Once inside a group, the app will compare every member’s watched list and generate recommendations that nobody has watched before.

### Watched Movie Lists

Each user will be able to maintain a personal list of movies they have already watched. These watched lists will be stored in PostgreSQL and used as the foundation for group recommendations.

### AI-Powered Recommendations

The app will use an AI Agentic Loop, called through an API, to generate smarter movie recommendations.

The AI agent will be given context such as:

- Movies watched by each group member
- Group-level exclusions
- Preferred genres
- Preferred horror subgenres
- Desired tone or mood
- Previous recommendations
- Rejected recommendations

This allows the app to recommend films that are not only unseen by the group, but also relevant to what the group actually wants to watch.

### Horror-Focused Discovery

The app is especially focused on horror films, though it may later support other genres.

Potential horror categories include:

- Psychological horror
- Supernatural horror
- Found footage
- Slashers
- Creature features
- Foreign horror
- Horror comedy
- Classic horror
- Modern horror
- Slow-burn horror
- Folk horror

## Tech Stack

The planned backend stack is:

- **Backend:** FastAPI
- **Database:** PostgreSQL
- **API Layer:** REST API powered by FastAPI
- **AI Recommendation System:** API-based agentic loop
- **Movie Data:** External movie database API

Potential frontend options include:

- React
- Next.js
- Vue
- Svelte

The frontend stack may be decided later as the project develops.

## System Design

At a high level, the app will use FastAPI to expose endpoints for users, groups, watched lists, and recommendations.

PostgreSQL will store structured data such as:

- Users
- Groups
- Group memberships
- Movies
- Watched movies
- Recommendations
- Rejected recommendations
- Group preferences

The recommendation flow will combine database filtering with AI-assisted selection.

First, PostgreSQL will be used to remove movies that have already been watched by any group member. Then the filtered context will be sent to the AI agent, which will return recommendations based on the group’s taste, mood, and constraints.

## How It Will Work

A typical flow could look like this:

1. Users create their own watched movie lists.
2. A group is created for a movie night.
3. Members join the group.
4. FastAPI retrieves the group’s combined watched history from PostgreSQL.
5. Movies watched by any group member are excluded.
6. The remaining recommendation context is sent to the AI agent.
7. The app returns movie recommendations that are new to everyone.

## Example Use Case

Imagine a group of four friends wants to watch a horror movie.

- Friend A has seen *Hereditary*
- Friend B has seen *The Conjuring*
- Friend C has seen *Sinister*
- Friend D has seen *The Babadook*

The app will avoid recommending any of those films and instead suggest horror movies that none of them have watched.

## Example API Ideas

Possible FastAPI endpoints could include:

```http
POST /users
GET /users/{user_id}

POST /movies
GET /movies/search

POST /watched
GET /users/{user_id}/watched

POST /groups
POST /groups/{group_id}/members
GET /groups/{group_id}/watched

POST /groups/{group_id}/recommendations
POST /groups/{group_id}/recommendations/{movie_id}/reject

