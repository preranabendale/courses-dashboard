# Course Listing Portal

##  Objective

Create a Course Portal using:

- Node.js
- Express
- EJS
- Routing
- Passing data via object/array
- Route parameters

---

##  Folder Structure

express_day_3/
│
├── views/
│ ├── home.ejs
│ ├── courses.ejs
│ ├── course-details.ejs
│ └── about.ejs
│
├── views/partials/
│ ├── navbar.ejs
│ └── footer.ejs
│
├── public/ (for static files like images)
├── app.js
└── .gitignore

---

## Pages Description

### Home Page (`home.ejs`)
- Show title: **Course Portal**
- Display total number of courses
- Navigation links: Home, Courses, About

### Courses Page (`courses.ejs`)
- Loop through courses array
- Display:
  - Course Name
  - Duration
  - Fees
- Link to course details: `/course/<%= course.id %>`

### Course Details Page (`course-details.ejs`)
- Use route parameter (`:id`)
- Find course by id
- Display all details (name, duration, fees, description)
- Add Back button to `/courses`

### About Page (`about.ejs`)
- Simple static page
- 4–5 lines about the portal

### Partials
- `navbar.ejs` → navigation links
- `footer.ejs` → footer content
