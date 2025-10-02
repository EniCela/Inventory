1. Follow the steps below to run the project locally:

Command that you should use:

Node.js and npm installed => npm install or yarn install

Start the fake API (json-server) => npx json-server --watch db.json --port 5000
This will start the API at http://localhost:5000.

In a new terminal window, run => npm run dev
By default, the app will be available at= > http://localhost:3000

Frontend: http://localhost:3000
Fake API: http://localhost:5000/jobsites 

2. Relating to the task please add answers to the following questions;

   1. How might you make this app more secure?

      There are several improvements that can be made to increase the security of this application:
      Authentication & Authorization => Implement proper login and user management (JWT, OAuth2, or session-based authentication).
      Secure API => Replace json-server with a real backend that validates input
      Data Validation in frontend and backend.
      Always use HTTPS for communication to protect data in transi.
      Store Security, Avoid storing sensitive data directly in localStorage

  2. How would you make this solution scale to millions of records? (Frontend Perspective)

      Pagination & Lazy Loading => Load only a small subset of data at a time (e.g., 20–50 records per page).
      Efficient State Management
      Avoid storing the entire dataset in the frontend state (e.g., Zustand store or React state,here is used Zustand),
      Optimized Rendering => Split large components into smaller ones to avoid unnecessary re-renders.(is implemented here)
