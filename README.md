# Time & Login Tracker Web App

A simple web application that displays the current time and tracks how many times users have visited the website.

## Purpose

This web app demonstrates:
- Real-time clock display that updates every second
- Persistent visitor/login tracking across sessions
- Basic client-server architecture using Node.js and Express

## Project Structure

### Files and Their Purposes

#### `package.json`
- **Purpose**: Defines the Node.js project configuration and dependencies
- **Contains**: Project metadata, npm scripts, and the Express framework dependency
- **Key Script**: `npm start` command that runs the server

#### `server.js`
- **Purpose**: Backend Node.js server using Express framework
- **Functions**:
  - Serves static files (HTML, CSS, JavaScript)
  - Handles `/api/login` endpoint to track and increment visitor count
  - Reads/writes login count to `login-count.json` for persistence
  - Runs on port 3000 by default

#### `index.html`
- **Purpose**: Main webpage structure
- **Contains**:
  - Page layout with containers for time and login count
  - Links to CSS and JavaScript files
  - Displays current time and total login count

#### `style.css`
- **Purpose**: Visual styling for the web app
- **Features**:
  - Purple gradient background
  - Centered white card layout
  - Responsive design with modern styling
  - Color-coded displays for time (purple) and login count (darker purple)

#### `app.js`
- **Purpose**: Client-side JavaScript that runs in the browser
- **Functions**:
  - Updates time display every second
  - Fetches login count from server on page load
  - Formats time as HH:MM:SS
  - Handles API communication with the server

#### `login-count.json` (auto-generated)
- **Purpose**: Stores the persistent login count
- **Created**: Automatically by `server.js` on first run
- **Format**: JSON file with a single `count` field
- **Note**: This file persists the count even if the server restarts

## Prerequisites

You need Node.js installed on your computer:
1. Download from https://nodejs.org/
2. Install the LTS (Long Term Support) version
3. Verify installation by running: `node --version` and `npm --version`

## How to Start the Web App

### First Time Setup:
1. Open a terminal/command prompt
2. Navigate to the project directory:
   ```
   cd C:\Users\hollm\BBBS
   ```
3. Install dependencies:
   ```
   npm install
   ```

### Starting the Server:
1. Run the start command:
   ```
   npm start
   ```
2. You should see: `Server running at http://localhost:3000`
3. Open your web browser and go to: `http://localhost:3000`

The page will display:
- Current time (updates every second)
- Total login count (increments with each page visit)

## How to Stop the Web App

To stop the server:
1. Go to the terminal where the server is running
2. Press `Ctrl + C` (Windows/Linux) or `Cmd + C` (Mac)
3. The server will shut down

## Usage Notes

- **Login Count**: Increments every time someone loads the page (refreshing counts as a new visit)
- **Persistence**: The login count is saved to `login-count.json` and persists even after stopping the server
- **Reset Count**: To reset the login count, either:
  - Delete the `login-count.json` file, or
  - Edit `login-count.json` and change the count value to 0
- **Port**: The app runs on port 3000. If this port is already in use, you'll need to change the `PORT` value in `server.js`

## Troubleshooting

**Problem**: `npm` command not found
- **Solution**: Install Node.js from https://nodejs.org/

**Problem**: Port 3000 already in use
- **Solution**: Either stop the other application using port 3000, or change the `PORT` constant in `server.js` to another number (e.g., 3001)

**Problem**: Page shows "0" for login count and doesn't update
- **Solution**: Make sure the server is running and check the browser console for errors (F12)

## Future Enhancements

Possible improvements:
- Add user authentication for actual login tracking
- Display unique visitors vs. total visits
- Add date/time of last visit
- Create a dashboard with visit statistics
- Add database support for better data management
