# Adaptive Quiz Application

A dynamic quiz application that personalizes learning experiences by adapting to user skill levels through an intelligent rating system.

## Core Features

### 1. User Profile System
- Individual topic-based ratings (0-1000 scale)
- Global rating aggregation from subject ratings
- Monthly rating history tracking
- Profile customization (name, email, profile picture)
- Progress visualization through interactive charts
- Questions solved tracking per subject
- Visual progress bars for each subject (0-150 questions)
- Rating history graphs for each subject and global rating

### 2. Advanced Rating System
- Dynamic rating calculation based on:
  - Current user rating (0-1000)
  - Question difficulty ratings
  - Performance score (correct answers / total questions)
  - Rating difference impact
- Adaptive rating adjustments:
  - Base K-factor of 32
  - Aggressive scaling for large rating differences (8x multiplier)
  - Minimum 30% rating change when difference > 200
  - Expected performance bounded between 30-70%
  - Protected against rating manipulation
  - Rating changes capped between current and target ratings
  - Performance-based scaling for rating updates

### 3. Quiz System
- Three main subjects with distinct visual themes:
  - Algebra (Purple theme)
  - Geometry (Blue theme)
  - Calculus (Green theme)
- Question selection algorithm:
  - Minimum rating: max(0, userRating - 100)
  - Maximum rating: userRating + 200
  - Random selection within range
- Real-time performance tracking
- Detailed completion analytics:
  - Score summary
  - Average rating of correctly solved questions
  - Rating changes
  - Performance metrics

### 4. Question Database
Questions are categorized by difficulty levels:
- Algebra:
  - Level 1-200: Basic operations, simple equations
  - Level 201-400: Intermediate algebra, polynomials
  - Level 401-600: Advanced concepts, complex problems
- Geometry:
  - Level 1-100: Basic shapes and angles
  - Level 101-300: Intermediate geometry, proofs
  - Level 301-500: Advanced geometric concepts
- Calculus:
  - Level 1-200: Derivatives
  - Level 201-400: Integrals
  - Level 401-600: Limits and critical points

## Technical Implementation

### Project Structure

## Technologies Used
- React 18.2.0
- React Router DOM 6.22.3
- Vite 5.1.6
- Tailwind CSS 3.4.1
- PostCSS 8.4.35
- Autoprefixer 10.4.18

## Development Features
- Hot Module Replacement (HMR)
- ESModule support
- Tailwind CSS configuration
- Responsive design
- Local storage for data persistence

## Future Enhancements
1. Live Contests
   - Real-time competition
   - Global leaderboard
   - Time-based scoring

2. Advanced Analytics
   - Performance trends
   - Topic mastery tracking
   - Weak area identification

3. Social Features
   - Friend challenges
   - Study groups
   - Achievement sharing

4. Content Management
   - Question contribution system
   - Peer review process
   - Dynamic difficulty adjustment

## Contributing
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request


"dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.22.3"
},
"devDependencies": {
    "@vitejs/plugin-react": "^4.2.1",
    "autoprefixer": "^10.4.18",
    "postcss": "^8.4.35",
    "tailwindcss": "^3.4.1",
    "vite": "^5.1.6"
}

## License
This project is licensed under the MIT License - see the LICENSE.md file for details 