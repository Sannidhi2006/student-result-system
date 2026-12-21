# Student Result System — Project Information Report

> **Purpose:** Verified project facts for use in a software engineering assignment or report. This document separates implemented evidence from recommendations or missing evidence. It must not be presented as containing work that has not been completed.

## Project Identity

- Project name: Student Result System / BMSIT&M Student Academic Portal
- Institution branding: BMS Institute of Technology & Management
- Application type: Student result and academic performance web system
- Stack: HTML, CSS, vanilla JavaScript, Node.js, Express, MySQL
- Architecture: Three-tier client/server architecture with a relational database
- Repository: https://github.com/Sannidhi2006/student-result-system.git
- Branch verified locally: `master`
- Verified commits: 6
- Verified recent commits:
  - `e1f7d31` Fix result table names
  - `41ee622` Fix MySQL table names
  - `20f061e` Connect frontend to Railway backend
  - `e225c3c` Fix Railway server port
  - `7f77858` Fix backend Railway deployment
- Contributor shown in Git history: Sannidhi Kamath
- Local server: `http://127.0.0.1:5000`
- Backend entry point: `backend/server.js`
- Frontend entry point: `frontend/index.html`
- Database environment: MySQL 8.0, database name `student_system`

## 1. Introduction

The Student Result System is a web application that allows an enrolled student to enter a University Seat Number (USN), department, and semester and view published academic results. The Express backend authenticates the student against MySQL, creates a time-limited JWT, and returns course-wise marks and grades for the authenticated student.

The frontend presents a login screen and a dashboard containing student identity, SGPA, aggregate percentage, course count, pass/fail counts, course grades, declared dates, search, print support, animated counters, and loading states.

### 1.1 Problem Statement

Students need a single, understandable interface to access semester result data. Manual or departmental processes may require students to locate result sheets or depend on direct administrative access. The system reduces this friction by:

1. Providing an online login interface.
2. Verifying USN, department, and semester.
3. Returning only the matching student's result records.
4. Summarizing marks, grade points, credits, passes, and arrears.
5. Supporting a browser-print grade card and course filtering.

The underlying system does not replace the role of the examination authority or officially publish new results.

### 1.2 Objectives

- Authenticate a student using USN, department, and semester.
- Issue a JWT after successful identity matching.
- Protect the result API with bearer-token verification.
- Retrieve course code, name, credits, marks, grade, result date, and remarks.
- Calculate aggregate percentage, SGPA, passed courses, failed courses, total credits, and earned credits in the browser.
- Display pass/fail status where a mark of at least 40 is treated as pass.
- Provide responsive login and dashboard interfaces.
- Support course search and printing/downloading of a grade card through the browser print dialog.
- Separate frontend presentation, API routing, and database access.

### 1.3 Scope

**Included:**

- Student login page.
- Authenticated dashboard.
- Course result table.
- USN/department/semester validation.
- JWT-based session authorization.
- Local and hosted deployment configuration.
- MySQL database integration.
- Animated UI counters and loading feedback.
- Search and print actions.

**Not implemented or not verified:**

- Student password authentication. The current login uses USN, department, and semester, not a password.
- Role-based administration portal for faculty or examination staff.
- Data-entry screens for adding students, courses, or marks.
- Password reset or account recovery.
- Public HTTPS security configuration within the repository.
- Automated test suite; `npm test` currently contains no real tests.
- Database migration file. The repository's `database/schema.sql` is empty, although the live MySQL database has the required tables.
- Verified contribution board or task board.

### 1.4 Stakeholders

| Stakeholder | Interest and interaction |
|---|---|
| Students | Login and view their own result records |
| Examination department | Controls official publication and result data |
| Faculty | Could assist with course and academic data, but no faculty interface is implemented |
| Database administrator | Maintains MySQL schema and data |
| Developer | Implements and maintains frontend, backend, database integration, and deployment |
| Project evaluator | Reviews requirements, design, implementation, process, and professional considerations |

## 2. Requirements

### 2.1 Functional Requirements

| ID | Requirement | Evidence |
|---|---|---|
| FR-01 | Student enters USN, department, and semester | `frontend/index.html` |
| FR-02 | System validates that required values are present and semester is 1–8 | `frontend/app.js` |
| FR-03 | Backend matches the student in MySQL | `POST /login` in `backend/routes.js` |
| FR-04 | Successful login returns JWT and student profile fields | `POST /login` |
| FR-05 | JWT expires after one hour | `jwt.sign(..., { expiresIn: "1h" })` |
| FR-06 | Result endpoint requires a Bearer token | `GET /student-result` |
| FR-07 | Dashboard returns courses for the token's student ID | SQL join across `results` and `courses` |
| FR-08 | Display course code, name, credits, marks, grade, date, and remarks | Query and dashboard table |
| FR-09 | Calculate and animate total courses, passes, failures, SGPA, and percentage | `frontend/app.js` |
| FR-10 | Determine pass at marks greater than or equal to 40 | `marks >= 40` |
| FR-11 | Search results by course code or name | Live search input |
| FR-12 | Print or save the grade card using the browser print dialog | `downloadBtn` handler |
| FR-13 | Log out and clear browser session values | `localStorage.clear()` |

### 2.2 Non-Functional Requirements

- **Usability:** Floating labels, responsive layout, search, status badges, print view, and toast feedback.
- **Responsiveness:** CSS media queries and a horizontally responsive table wrapper.
- **Performance:** Direct API calls and client-side filtering/summary calculations.
- **Security:** JWT bearer verification, parameterized SQL values, environment variables, and one-hour JWT expiry.
- **Maintainability:** Separation of server startup, routing, database configuration, HTML, CSS, and JavaScript.
- **Availability:** Express listens on `process.env.PORT || 5000` and MySQL connection configuration is externalized.
- **Compatibility:** Browser-native HTML/CSS/JavaScript and Node.js/CommonJS modules.
- **Presentation:** Dark glassmorphism design, custom variables, responsive animations, and Google Fonts.

### 2.3 Assumptions

- MySQL is running and the configured database `student_system` is available.
- The database contains `students`, `departments`, `courses`, `results`, and optional `faculty` tables.
- `marks_obtained` is stored on a 0–100 scale.
- A student is identified by the USN, department name, and semester combination.
- Marks of 40 or more indicate pass status.
- One browser session belongs to one student.
- The examination authority declares results through the database.
- The local deployment is trusted; production secrets must be replaced and protected.

## 3. Selected Process Model

### 3.1 Selected Model

**Recommended and most accurate description:** incremental development supported by iterative Git commits and local feature testing.

The repository history shows backend deployment fixes, table-name fixes, frontend integration, and result-table fixes. These indicate progressive implementation and correction rather than one complete upfront implementation. This project can be described as **incremental/iterative development**, not strictly as Scrum or pure waterfall because no verified sprint records or formal phase documents are present.

### 3.2 Phases / Iterations

1. Requirements analysis: identify student login and result-view workflow.
2. Database setup: create departments, students, courses, results, and faculty data.
3. Backend setup: Express server, CORS, JSON middleware, MySQL connection.
4. Authentication: student lookup and JWT creation.
5. Result API: authorization, student-result query, and percentage calculation.
6. Frontend construction: login page and dashboard.
7. UI refinement: responsive CSS, glassmorphism, counters, table badges, print card.
8. Integration: replace hosted API assumptions with same-origin Express routes.
9. Deployment testing: Railway configuration and local MySQL verification.
10. End-to-end verification: login and result retrieval tested with real database data.

### 3.3 Justification

Incremental development is suitable because each component can be developed and demonstrated independently: database, login API, result API, login UI, dashboard UI, and print view. Iteration also allows defects found during integration or deployment to be corrected in subsequent commits. The model is lower risk than a strict waterfall model for a small web project because database/API contracts and UI behavior can change during implementation.

## 4. Project Plan

### 4.1 Work Breakdown Structure

1. Project initiation
   1. Problem analysis
   2. Stakeholder identification
   3. Technology selection
2. Database design
   1. Departments table
   2. Students table
   3. Courses table
   4. Results table
   5. Faculty table
3. Backend implementation
   1. Express setup
   2. Environment configuration
   3. MySQL connection
   4. Login route
   5. JWT handling
   6. Student-result route
4. Frontend implementation
   1. Login page
   2. Dashboard structure
   3. CSS design system
   4. API integration
   5. Counters and search
   6. Print grade card
5. Integration and verification
   1. Local server testing
   2. Database testing
   3. Browser login testing
   4. Dashboard testing
6. Deployment and documentation
   1. Railway deployment configuration
   2. Project documentation

### 4.2 Task Allocation

No verified team/task-allocation record was found. Git history identifies Sannidhi Kamath as the only visible contributor, but this does not prove individual task ownership for every file. The report should state: “A formal Trello/OpenProject board was not found in the repository. Individual task allocation is therefore not documentable from the current evidence.”

### 4.3 Schedule

No formal baseline schedule, Gantt chart, or sprint dates were found in the repository. The known commit dates are 4 September 2026. It is not possible to accurately assign durations or planned-versus-actual dates without project records.

### 4.4 Milestones and Risks

| Milestone | Status from evidence |
|---|---|
| Database available | Verified: 5 required data tables exist locally |
| Backend starts | Verified on port 5000 |
| Login API works | Verified end-to-end with a real database student |
| Dashboard result API works | Verified with authenticated API call |
| Frontend served locally | Verified at `/index.html` |
| Automated tests | Not implemented |

| Risk | Likelihood | Mitigation |
|---|---|---|
| Database unavailable | Medium | Check MySQL service and environment variables |
| Invalid/expired JWT | Medium | Display an authentication error and re-login |
| Incorrect marks or grades | Medium | Validate data at entry time and audit against official records |
| Exposed database credentials | Medium | Keep `.env` out of Git and use deployment secrets |
| SQL injection | Low with parameterized queries | Continue using placeholders and validate inputs |
| Broken print layout | Medium | Test browser print preview and responsive CSS |
| Stale deployment configuration | Medium | Use same-origin APIs and verify `/server` health |

## 5. Software Design

### 5.1 DFD Level 0

```mermaid
flowchart LR
    Student[Student] -->|USN, department, semester| System[Student Result System]
    System -->|Verified identity, course results, summary| Student
    Exam[Examination Authority] -->|Result and student data| Database[(MySQL Database)]
    Database -->|Result records| System
```

### 5.2 DFD Level 1

```mermaid
flowchart LR
    Student -->|Login details| P1[Validate and Authenticate]
    P1 -->|Lookup| D1[(Students and Departments)]
    D1 -->|Student record| P1
    P1 -->|JWT| Student
    Student -->|JWT + result request| P2[Retrieve Student Results]
    P2 -->|Verify token| P3[Authorize Request]
    P3 -->|Student ID| P2
    P2 -->|Student ID query| D2[(Results and Courses)]
    D2 -->|Marks, grade, credits| P2
    P2 -->|Course data and percentage| Student
```

### 5.3 DFD Level 2 – Login and Result Processing

```mermaid
flowchart TD
    A[Receive login payload] --> B[Trim and uppercase USN/dept]
    B --> C{Fields valid?}
    C -->|No| D[Return validation error]
    C -->|Yes| E[Query student, department, semester]
    E --> F{Student exists?}
    F -->|No| G[Return invalid details]
    F -->|Yes| H[Sign JWT with student ID]
    H --> I[Return JWT and profile]
    I --> J[Receive result request]
    J --> K[Verify Bearer JWT]
    K --> L[Read student ID from token]
    L --> M[Join results with courses]
    M --> N[Calculate percentage and return JSON]
```

### 5.4 Data Dictionary

**Live database structure verified locally:**

| Table | Column | Type | Constraints / Notes |
|---|---|---|---|
| students | student_id | int | PRIMARY KEY, auto increment; 5 rows |
| students | usn | varchar(20) | NOT NULL, UNIQUE |
| students | name | varchar(100) | NOT NULL |
| students | dept_id | int | Foreign key to departments |
| students | semester | int | Semester value |
| departments | dept_id | int | PRIMARY KEY, auto increment; 4 rows |
| departments | dept_name | varchar(50) | NOT NULL, UNIQUE |
| courses | course_id | int | PRIMARY KEY, auto increment; 4 rows |
| courses | course_code | varchar(20) | NOT NULL, UNIQUE |
| courses | course_name | varchar(100) | NOT NULL |
| courses | credits | int | NOT NULL |
| results | result_id | int | PRIMARY KEY, auto increment; 12 rows |
| results | student_id | int | Foreign key to students |
| results | course_id | int | Foreign key to courses |
| results | marks_obtained | int | Marks record |
| results | grade | varchar(2) | Grade label |
| results | result_date | date | Declaration date |
| results | remarks | varchar(100) | Optional remarks |
| faculty | faculty_id | int | PRIMARY KEY, auto increment; 4 rows |
| faculty | faculty_name | varchar(100) | NOT NULL |
| faculty | course_id | int | Foreign key to courses |

`database/schema.sql` is empty and cannot be cited as a data-definition source. The table structure above comes from querying the live MySQL database.

### 5.5 Sequence Diagram

```mermaid
sequenceDiagram
    participant S as Student Browser
    participant F as Frontend JS
    participant E as Express Server
    participant R as Routes
    participant DB as MySQL

    S->>F: Enter USN, department, semester
    F->>E: POST /login
    E->>R: Pass request body
    R->>DB: Match student and department
    DB-->>R: Student record or no match
    R-->>F: JWT and profile or failure
    F->>S: Redirect to dashboard
    S->>F: Open dashboard
    F->>E: GET /student-result with Bearer JWT
    E->>R: Verify JWT
    R->>DB: Join results and courses
    DB-->>R: Result rows
    R-->>F: Result JSON and percentage
    F->>S: Render counters and table
```

### 5.6 Architecture Diagram

```mermaid
flowchart TB
    subgraph Client[Browser]
        Login[index.html]
        Dashboard[dashboard.html]
        JS[app.js]
        CSS[style.css]
    end

    subgraph Server[Node.js + Express]
        Static[Static file middleware]
        API[Routes: /login, /student-result]
        JWT[JWT verify/sign]
    end

    subgraph Data[MySQL]
        Tables[students, departments, courses, results, faculty]
    end

    Login --> JS
    Dashboard --> JS
    CSS --> Login
    CSS --> Dashboard
    JS -->|HTTP fetch| API
    Static --> Login
    Static --> Dashboard
    API --> JWT
    API --> Tables
```

## 6. Tools and Collaboration

### 6.1 Technology and Tool Evidence

| Tool | Use in project | Verified evidence |
|---|---|---|
| Node.js 24.18.0 | Run backend | Verified locally |
| npm 11.16.0 | Dependency management | Verified locally |
| Express 5.2.1 | HTTP server and routing | `backend/package.json`, `server.js` |
| MySQL 8.0 | SQL database | Live `student_system` database |
| mysql2 3.24.3 | Node-to-MySQL connection | `backend/db.js` |
| jsonwebtoken 9.0.3 | Sign and verify JWT | `backend/routes.js` |
| dotenv 17.4.2 | Environment variables | `server.js`, `db.js` |
| cors 2.8.6 | Cross-origin middleware | `backend/server.js` |
| HTML5 | Login and dashboard views | `frontend/*.html` |
| CSS3 | Responsive theme and animations | `frontend/style.css` |
| Vanilla JavaScript | API calls, counters, filtering, print | `frontend/app.js` |
| Railway | Hosted backend history/configuration references | Git commits and previous hosted API URL |
| VS Code | Development environment | Workspace context |
| GitHub | Remote repository | Origin URL |
| MySQL 8.0 | Local database service | Verified running |

### 6.2 Trello / OpenProject

No Trello or OpenProject board, export, or board URL is present in the workspace. This section must remain as: **No collaboration board evidence was supplied or found**. Do not invent task cards, sprint dates, or team assignments.

### 6.3 GitHub Repository

Verified repository: https://github.com/Sannidhi2006/student-result-system.git

Verified facts:

- Active local branch: `master`
- Commit count: 6
- Visible author in commit history: Sannidhi Kamath
- Deployment and database integration commit names were found
- Working tree has modified backend/package files and frontend/app.js and an untracked `.env` file

For contribution evidence, do not use the local Git status as proof of a merged team contribution. It shows local/uncommitted changes. For an assignment, attach GitHub's commit history, network graph, repository contributors page, and commit diffs if publicly accessible.

## 7. Ethical and Professional Considerations

### 7.1 Issues

- **Privacy:** Student USNs and result records are personal academic data.
- **Authorization:** The result endpoint should be enforced per student; the JWT currently carries `student_id` and the server retrieves results for that ID.
- **Credential exposure:** Database password and JWT secret are environment configuration and must never be committed or displayed.
- **Academic integrity:** Unauthorized modification or publication of grades could harm students.
- **Availability:** Incorrect connectivity or stale backend deployment may prevent legitimate access.
- **Data accuracy:** Marks and grades must match official examination records.
- **Unencrypted local/development setup:** Development HTTP should not be treated as a production security boundary.

### 7.2 Impact

- Disclosure could expose academic performance and identity.
- Incorrect authorization could disclose another student's record.
- Wrong grades or summary calculations could cause academic or administrative decisions based on false information.
- Weak secrets could allow forged JWTs.
- Poor availability could prevent students from obtaining timely results.

### 7.3 Mitigation

- Keep `.env` out of version control.
- Use a strong, unique JWT secret and rotate it if exposed.
- Use HTTPS in deployment.
- Continue parameterized database queries.
- Add server-side input validation and consistent HTTP status codes.
- Apply rate limiting and login auditing in production.
- Return only authorized fields for the logged-in student.
- Add role-based access for future faculty/examination administration.
- Add automated tests for login, invalid credentials, expired/invalid tokens, result filtering, and calculations.
- Back up MySQL data and restrict database privileges.
- Present the system as a result-viewing interface, not an official result publication authority.

## 8. Conclusion

### 8.1 Summary

The project implements a functional local student-result portal with a responsive frontend, Express API, JWT authentication, and MySQL persistence. The login flow accepts USN, department, and semester, creates a one-hour JWT, and retrieves course records belonging to the matched student. The dashboard calculates pass/fail counts, SGPA, aggregate percentage, and credit summaries, while also providing search and print actions.

### 8.2 Limitations

- No password field or password hashing is implemented.
- No administrative interface exists.
- No real automated test suite exists.
- `database/schema.sql` does not contain reproducible schema/seed statements.
- There is no verified Trello/OpenProject board or formal task schedule.
- No formal API documentation is present.
- No database migration system is present.
- The frontend stores profile and JWT data in `localStorage`.
- The print-grade-card implementation uses DOM copying and browser print rather than server-generated PDF.
- Grade-point logic is client-side and is not stored or validated by the database API.
- The repository's top-level package.json is not configured with a run script for the complete application.

### 8.3 Verified Testing Summary

- Backend `/server` endpoint: returned `Student Result Server Running`.
- Frontend login page: HTTP 200.
- Database connection: successfully connected to `student_system`.
- Database tables: `students`, `departments`, `courses`, `results`, and `faculty` found.
- Verified login sample: USN `1BY24CS001`, department `CSE`, semester `4` successfully authenticated.
- Verified result API: 4 result records returned; aggregate percentage 85.00.
- Dashboard browser verification: student Rahul, 4 courses, 4 passed, 0 failed, SGPA 8.93, 85.00% displayed.

## Sources and References

Use only appropriate sources in the final report:

1. Node.js Documentation, https://nodejs.org/docs/latest/api/
2. Express.js Documentation, https://expressjs.com/
3. MySQL 8.0 Reference Manual, https://dev.mysql.com/doc/refman/8.0/en/
4. mysql2 Package Documentation, https://sidorares.github.io/node-mysql2/docs
5. JSON Web Token Official Site, https://jwt.io/
6. OWASP Application Security Verification Standard, https://owasp.org/www-project-application-security-verification-standard/
7. OWASP Top 10, https://owasp.org/www-project-top-ten/
8. MDN Web Docs: HTML, https://developer.mozilla.org/docs/Web/HTML
9. MDN Web Docs: CSS, https://developer.mozilla.org/docs/Web/CSS
10. MDN Web Docs: JavaScript, https://developer.mozilla.org/docs/Web/JavaScript
11. Railway Documentation, https://docs.railway.com/
12. GitHub Documentation, https://docs.github.com/

For institutional facts such as VTU affiliation or BMSIT&M academic rules, add official BMSIT&M/VTU documentation and verify the exact current source before publication.
