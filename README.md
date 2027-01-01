# Sweet Life Online

Sweet Life Online is a gamified goal-tracking web application
that transforms yearly goals into RPG-style missions.

Users can create customizable characters, complete missions,
earn experience points (XP), and level up as they progress
toward their personal goals.

## 🎯 The Problem

Many people struggle to maintain motivation when pursuing
long-term personal goals.

Sweet Life Online applies RPG mechanics such as missions,
experience points, and character progression to make
goal tracking more engaging and rewarding.

## ✨ Features

- Character creation and basic SVG avatar customization
- Yearly goal and mission management
- Mission difficulty and XP rewards
- Character leveling system
- Five character attributes:
  - Health
  - Finance
  - Knowledge
  - Social
  - Home
- Annual progress tracking
- Progressive Web App (PWA) support

## 🛠️ Tech Stack

### Frontend
- Angular
- TypeScript
- Progressive Web App (PWA)

### Backend
- ASP.NET Core Web API
- C#
- Entity Framework Core

### Database
- PostgreSQL
- Neon

### Hosting
- Render

## 🚀 Getting Started

### Prerequisites

Install the following development tools:

- .NET SDK 11.0.101
- Angular CLI 22.3.2
- Node.js 26.15.0
- PostgreSQL database access

### 1. Clone the Repository

```bash
git clone https://github.com/adael2/sweet-life-online.git
cd sweet-life-online
```

### 2. Run the Backend

Navigate to the API project:

```bash
cd api/SweetLifeOnline.Api
```

Configure the database connection using environment
variables or local development configuration.

Run the application:

```bash
dotnet restore
dotnet run
```

### 3. Run the Frontend

Follow the Angular setup instructions:

[Frontend README](./sweet-life-online/README.md)

## 🎮 How It Works

1. Create your character and customize its appearance.
2. Define your yearly goals.
3. Break goals into smaller missions.
4. Complete missions to earn XP.
5. Level up your character and its attributes.
6. Track your progress throughout the year.

### XP System

Experience points are awarded based on mission difficulty.

| Difficulty | XP |
|------------|----|
| Easy | 10 |
| Medium | 30 |
| Hard | 75 |
| Epic | 200 |

Character levels are calculated using:

Level = floor(sqrt(Total XP / 100)) + 1

## 🌐 Live Demo

[Try Sweet Life Online](https://sweet-life-online-r4cf.onrender.com/)

**Note:** The application uses free-tier hosting services.
Initial loading may take longer after periods of inactivity.

## ⚠️ Current Limitations

Release 1 is designed as a single-user prototype.

- No user authentication
- No multi-user support
- No advanced avatar customization
- No recurring missions
- No offline data synchronization
- Desktop-first experience

**Security notice:** The current API does not enforce
authentication. It should not be used to store sensitive
information or exposed publicly without additional
access controls.

## 🗺️ Roadmap

### Release 2
- User authentication
- Multi-user data isolation
- Language selection
- Character appearance editing

### Release 3
- Home inventory system

## 📌 Project Status

Personal MVP under development and evaluation.

The initial goal is to validate whether RPG-style
progression can help maintain motivation when working
toward personal goals.
