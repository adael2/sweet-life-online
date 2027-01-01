# Sweet Life Online

## Vision

Sweet Life Online is a web app, installable as a PWA, that turns your yearly goals into an RPG. You create a character, turn your goals into missions with steps, earn XP for completing them, and level up as your year progresses.

Sweet Life Online transforms personal goals into an RPG experience, helping users stay motivated by turning real-life progress into missions, experience points, and character development.

## Problem

Many people abandon their yearly goals around mid-year because they lose focus and motivation. At the same time, many people spend hours playing role-playing games, where progress is visible and rewarding. This product applies the RPG loop (missions, XP, levels) to real-life goals to keep people engaged.

## Stakeholders

| Role | Description |
| :--- | :---: |
| Player (end user) | Creates a character, manages goals and steps, completes missions, earns XP and levels up. Release 1 has a single player. |
| Product Owner/PM | Defines scope and priorities. Same person as the Player in Release 1. |
| Developer	| Builds, deploys and maintains the app. Same person in Release 1. |

## Scope

Release 1 is a personal project for a single user. It delivers character creation, goal and step management, XP and levels, and annual progress tracking. Following the principle "prove the architecture early", it is also deployed on managed free-tier services (see Constraints).

| ID | Feature | Priority | Release |
| :--- | :---: | :---: | 1 |
| F1 | Create and view the character | Must-have | 1 |
| F2 | Customize the avatar (basic SVG) | Must-have | 1 |
| F3 | Create, list, filter and delete goals and steps | Must-have | 1 |
| F4 | Complete missions and earn XP | Must-have | 1 |
| F5 | Level up with a celebration screen | Must-have | 1 |
| F6 | View yearly progress | Must-have | 1 |
| F7 | Login and per-user data | Should-have | 2 |
| F8 | Language Change | Could-have | 2 |
| F9 | Change character appearance | Could-have | 2 |
| F10 | Home inventory | Should-have | 3 |

**Out of scope:** 
* Advanced avatar customization. Release 1 uses a basic SVG avatar, and appearance cannot be edited after creation.
* Login and multiple users (F7, Release 2).
* Home inventory (F10, Release 3). The data model exists, but no API endpoints or user interface will be implemented in Release 1.
* Achievements, recurring missions and streaks.
* Editing or reopening missions from the interface.
* Failed or archived missions from the interface, and automatic expiration.
* Notifications and reminders.
* Syncing changes made offline.
* Multilanguage, the system is in English at the moment.

## Constraints and Assumptions
* **Users:** A single user and no authentication in Release 1.
* **Hosting:** managed free-tier services. Neon (PostgreSQL) for the database, and Render for the API and the frontend. The API may suspend after inactivity, so the first load can take up to about one minute.
* **echnology:** Angular (PWA), ASP.NET Core Web API, Entity Framework Core, PostgreSQL.
* **Timebox:** MVP built in 15 days by one person.
* **Devices:** Desktop.
* **Character:** After creation, the character's appearance cannot be edited and the character cannot be deleted.


## Success Criteria 
_**Evaluation period:** 30 days, from february 1st to March 2nd_
* At least 5 yearly goals created, each with 3 or more steps, within the first 3 days.
* Missions completed on at least 20 of the 30 days.
* At least one level-up reached.
* No data loss during the period.
* First load after inactivity within 90 seconds; later loads within 3 seconds.
* A prioritized list of findings produced at the end of the period.

## Business Rules

### 1. Character
| ID | Rule |
| :--- | :--- |
| RN-01	| A user can create only one character. Attempts to create another are rejected. (API, UI) |
| RN-02	| The name must be 2 to 30 characters long; leading and trailing spaces are trimmed. (API, UI) |
| RN-03	| The avatar consists of body, hair, outfit, accessory, skin color and hair color. The API validates the color format (hexadecimal #RRGGBB); only the UI restricts choices to the catalog: 3 body types, 5 hairstyles, 4 outfits, 4 accessories, 6 skin tones and 7 hair colors. (API, UI) |
| RN-04	| Every character starts at level 1 with 0 XP and five attributes (Health, Finance, Knowledge, Social and Home), each at level 1 with 0 XP. (API) |

### 2. Experience (XP) and levels
| ID | Rule |
| :--- | :--- |
| RN-05	| A mission's XP reward depends only on its difficulty: Easy 10, Medium 30, Hard 75, Epic 200. It cannot be customized. (API) |
| RN-06	| Level = ⌊√(XP ÷ 100)⌋ + 1. Total XP required: level 2 = 100, level 3 = 400, level 4 = 900, level 5 = 1,600. (API) |
| RN-07	| When a mission is completed, its XP is added to the character's total XP and to the attribute matching the mission's category. Each attribute levels up with the same formula, independently. (API) |
| RN-08	| XP and levels never decrease. |
| RN-09	| Each time the character levels up, the UI shows a full-screen celebration. (UI) |
| RN-10	| Goals and steps each grant their own XP when completed. Completing a goal with three steps grants the XP of the three steps plus the XP of the goal. (API) |
| RN-11	| XP and level calculations are performed by the server. (API) |

### 3. Missions and goals
| ID | Rule |
| :--- | :--- |
| RN-12 | A mission has a title (3 to 100 characters), an optional description (up to 500), a category (one of the five attributes), a difficulty (Medium by default) and an optional end date. (API) |
| RN-13	| A goal is a mission with no parent. A step is a mission that belongs to a goal. (API) |
| RN-14	| A step cannot have its own steps (one level only). A step can only be added to an active goal. (API) |
| RN-15 | A step added from the Goals screen inherits its goal's category. (UI) |
| RN-16	| Statuses: Active, Completed, Failed and Archived. Release 1 uses only Active and Completed. |
| RN-17 | Only an active mission can be completed. A second attempt is rejected, so XP cannot be earned twice for the same mission. (API) |
| RN-18 | A goal cannot be completed while it has active steps. A goal with no active steps (none created, or all completed or deleted) can be completed. (API, UI) |
| RN-19	| A completed mission cannot be reopened or undone. |
| RN-20	| Only active missions can be edited, and changing the difficulty recalculates the XP. The API supports this, but the UI does not offer it yet. |
| RN-21	| A goal or step can be deleted in any status. Deleting a goal also deletes its steps. Deleting never removes XP already earned. (API, UI) |
| RN-22	| The end date is informational: when it passes, the mission is highlighted in red as overdue, with no other consequence. (UI) |
| RN-23 | End dates are stored in UTC and displayed as calendar dates, without time. |

### 4. Progress
| ID | Rule |
| :--- | :--- |
| RN-24	| A goal's progress = completed steps ÷ total steps. A goal without steps shows 0% until it is completed, then 100%. (UI) |
| RN-25	| The annual summary counts completed goals, not steps: completing steps does not move it until the goal itself is completed. It is also shown per category. (UI) |
| RN-26	| Mission lists can be filtered by status and category (Missions screen) and by status (Goals screen). (UI) |

### 5. Access, data and availability
| ID | Rule |
| :--- | :--- |
| RN-27	| There is no authentication. The system assumes a single user, and all data belongs to a fixed owner. Anyone with the API URL can read and modify the data. |
| RN-28	| The app can be installed as a PWA. Offline, it shows the last data loaded (cached for up to one day) but cannot create, complete or delete anything. |
| RN-29 |The services run on free tiers and may be suspended after inactivity; the first load after a pause can take up to about one minute. |

## Privacy and Security
* **Data stored:** character name (nickname), avatar choices, and the title, description, category, difficulty and dates of missions. No email or real identity is collected. Users should avoid entering sensitive personal information in free-text fields.
* **Controls:** all traffic uses HTTPS; database credentials are kept in environment variables, not in the repository; the API accepts browser requests only from the frontend's origin.
* **Known limitation:** there is no authentication in Release 1. Anyone who knows the API URL could read or modify the data, so the URL must not be shared. Login is planned for Release 2.

## Risks

| Risk | Mitigation |
| :--- | :---: |
| Unauthenticated API: anyone with the URL can read or change data	| Do not share the URL; restrict CORS to the frontend; add login in Release 2 |
| The user stops using the app (low engagement) | Keep daily use under a few taps; review XP balance after the first month |
| Free-tier limits or policy changes (cold starts, quotas, plan changes) | Keep the architecture portable; export periodic backups |
| No automatic backups | Manual database dumps; automate them in Release 2 |
| XP balance feels unfair or unmotivating | Review the XP formula and rewards after the test month |
| Scope creep before completion | New ideas go to the backlog, not Release 1 |
| One person covers all roles | Time-box one role at a time |