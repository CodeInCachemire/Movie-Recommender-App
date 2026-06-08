# Movie-Recommender-React

A React and JavaScript-based movie search platform built with the TMDB API.

The current version of this project is a frontend movie search app where users can search for movies and view movie information from TMDB. The long-term goal is to turn it into an AI-powered movie discovery app that helps groups of friends decide what to watch based on genres, moods, and movies they have already seen.

## Project Idea

My friends and I kept having the same problem: every week, especially when choosing horror movies, we would argue about which films we had already watched.

This project started as a React movie search app, but I plan to extend it into a smarter recommendation platform. The idea is that users will eventually be able to create accounts, save movies they have watched, and get AI-assisted recommendations for movies that everyone in the group has not seen yet.

## Current Version

At the moment, this project is a React/JavaScript movie search platform using the TMDB API.

The current focus is on the frontend. Users can search for movies and browse movie results in a clean React interface. This version acts as the foundation for the larger AI-powered recommendation system that may be added later.

## Current Features

* Search for movies using the TMDB API
* Display movie posters, titles, and basic movie information
* Browse movie results through a React interface
* Fetch real movie data from TMDB
* Frontend built with reusable React components

## Planned Features

The next goal is to turn this project into a more complete movie discovery and recommendation platform.

Planned features include:

* A personal **Watched** list where users can save movies they have already seen
* Genre-based movie recommendations
* Mood-based movie recommendations
* AI-assisted suggestions for what to watch next
* User accounts
* Group-based movie tracking
* A FastAPI backend
* An AI agent that can compare watched lists between users
* Recommendations for movies that nobody in the group has watched yet

## Future AI Recommendation Idea

The AI feature would allow users to search in a more natural way instead of only using basic movie filters.

Example requests could include:

* "Recommend horror movies none of us have watched."
* "Find a psychological thriller for tonight."
* "Suggest a scary movie that is not too slow."
* "Give us underrated horror films from the last 10 years."
* "Find a movie that matches our group's watched history."

The main goal is not just to search for movies, but to make deciding what to watch easier.

## Future Backend Plan

A FastAPI backend may be added later to support:

* User authentication
* Saved watched movies
* Group movie lists
* AI recommendation logic
* Communication between the frontend, database, TMDB API, and AI agent

Possible future stack:

* React frontend
* FastAPI backend
* TMDB API
* AI recommendation system
* Database for users and watched movies

## Tech Stack

### Current

* React
* JavaScript
* CSS
* TMDB API

### Planned

* FastAPI
* Python
* AI recommendation system
* Database integration
* User accounts

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/Movie-Recommender-React.git
```

Navigate into the project folder:

```bash
cd Movie-Recommender-React
```

Install dependencies:

```bash
npm install
```

Create an environment file and add your TMDB API key.

Example:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key_here
```

Run the development server:

```bash
npm run dev
```

## Project Status

This project is currently in the early frontend stage.

The current version is a React/JavaScript movie search platform using the TMDB API. The AI recommendation system, watched list, user accounts, and backend are planned future improvements.

## Why I Built This

I wanted to build something practical around a real problem: choosing movies with friends.

Instead of only creating a basic movie search app, I want to develop it into a tool that can remember what everyone has watched and recommend movies that actually fit the group.

## Roadmap

* [x] Build the basic React movie search interface
* [x] Connect the app to the TMDB API
* [ ] Add a watched movies list
* [ ] Add local storage or database support for watched movies
* [ ] Add user accounts
* [ ] Add group-based movie tracking
* [ ] Build a FastAPI backend
* [ ] Add AI-powered movie recommendations
* [ ] Recommend movies that no one in the group has watched

## Disclaimer

This app uses the TMDB API but is not endorsed or certified by TMDB.