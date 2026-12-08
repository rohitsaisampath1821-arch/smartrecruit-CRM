# SmartRecruit CRM

SmartRecruit CRM is a recruitment management web application designed to help recruiters organize candidate information and manage the early stages of the hiring process through a simple dashboard.

The project is built as a React frontend with Tailwind CSS. In the current prototype, candidate records are stored in the browser's `localStorage`, allowing the application to retain data between page refreshes on the same browser.

## Features

- **Recruiter login interface:** A dedicated login screen for accessing the CRM prototype.
- **Dashboard:** A central overview with quick actions and recruitment-related information.
- **Candidate management:** Add, view, and manage candidate records.
- **Candidate list:** Browse saved candidates in one place.
- **Candidate profile:** Open an individual candidate profile using their candidate ID.
- **Browser-based persistence:** Candidate data is stored in `localStorage` in the current prototype.
- **Responsive interface:** A modern interface styled with Tailwind CSS.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React |
| Language | JavaScript / JSX |
| Styling | Tailwind CSS |
| Routing | React Router (if configured in the project) |
| Data persistence | Browser `localStorage` |
| Development environment | Node.js, npm, Visual Studio Code |

## Project Structure

The structure below represents the planned/current frontend organization. Adjust file names and folders to match the files in your repository.

```text
smartrecruit-crm/
│
├── public/
│   └── assets/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   └── CandidateCard.jsx
│   │
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── AddCandidate.jsx
│   │   ├── Candidates.jsx
│   │   ├── CandidateList.jsx
│   │   └── CandidateProfile.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── package-lock.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
```

### Folder and file overview

- `public/` – Static files served directly by the application.
- `src/assets/` – Images, icons, and other frontend assets.
- `src/components/` – Reusable interface elements such as navigation, sidebars, and candidate cards.
- `src/pages/` – Main application screens.
- `Login.jsx` – Login screen.
- `Dashboard.jsx` – Main recruiter dashboard.
- `AddCandidate.jsx` – Form for adding a candidate.
- `Candidates.jsx` / `CandidateList.jsx` – Candidate browsing and listing screens.
- `CandidateProfile.jsx` – Displays details for a selected candidate.
- `App.jsx` – Application routes and main component structure.
- `main.jsx` – React application entry point.
- `index.css` – Global styles and Tailwind CSS directives.
- `package.json` – Project scripts and JavaScript dependencies.

## Installation and Setup

### 1. Clone the repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd smartrecruit-crm
```

Replace `<YOUR_REPOSITORY_URL>` with the URL of your GitHub repository.

### 2. Install Node.js and npm

Install the LTS version of Node.js from:

https://nodejs.org/

npm is normally installed together with Node.js.

Verify the installation:

```bash
node -v
npm -v
```

If the commands are not recognized in Windows, restart the terminal or Visual Studio Code after installing Node.js and check that the Node.js installation directory is included in your system `PATH`.

### 3. Install project dependencies

Run this command from the project root directory, where `package.json` is located:

```bash
npm install
```

This reads the dependencies listed in `package.json` and installs them into the `node_modules/` directory.

### 4. Start the development server

```bash
npm run dev
```

Open the local URL printed in the terminal. For a Vite project, it is commonly:

```text
http://localhost:5173
```

### 5. Build for production

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Candidate Data Storage

The current prototype uses the browser's `localStorage` to save candidate records.

Example:

```javascript
localStorage.setItem("candidates", JSON.stringify(candidates));

const savedCandidates = JSON.parse(
  localStorage.getItem("candidates") || "[]"
);
```

Candidate records may contain fields such as:

- Candidate name
- Phone number
- Email address
- Applied role

The exact fields depend on the form and data model implemented in the application.

**Storage limitation:** `localStorage` is specific to the browser and device being used. It is not a shared database, and data may be lost if browser storage is cleared. A production CRM should use a backend API, database, authentication, and appropriate access controls.

## Available Application Screens

| Screen | Purpose |
|---|---|
| Login | Provides the login interface |
| Dashboard | Displays the recruiter dashboard and quick actions |
| Add Candidate | Collects candidate details |
| Candidates | Provides access to candidate records |
| Candidate List | Displays saved candidate information |
| Candidate Profile | Shows an individual candidate's details |

## Future Enhancements

- Backend API integration.
- Database storage using MySQL or PostgreSQL.
- Secure authentication and role-based access.
- Resume upload and parsing.
- Candidate search, filtering, and sorting.
- Job posting and job-to-candidate matching.
- Recruitment pipeline and Kanban board.
- Interview scheduling and candidate status tracking.

## Running the Project in Visual Studio Code

1. Open Visual Studio Code.
2. Select **File → Open Folder** and choose the `smartrecruit-crm` project folder.
3. Open the integrated terminal.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the localhost address shown in the terminal.

## Contributors

Add the project contributor names and responsibilities here.

## License

Add the license selected for this project. Without a license, others are not automatically granted permission to reuse or distribute the code.
