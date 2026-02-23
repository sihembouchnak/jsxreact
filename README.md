# Movie App - React Hooks Checkpoint

A modern movie application built with React and React Hooks, featuring movie management, filtering, and rating capabilities.

## 📋 Project Overview

This is a complete React Hooks checkpoint project that demonstrates:
- Component-based architecture
- React Hooks (useState)
- State management
- Event handling
- Filtering and searching
- Responsive design

## 🎯 Features

### 1. **MovieCard Component**
- Displays individual movie information
- Shows movie poster, title, description, and rating
- Delete button to remove movies from the list
- Hover effects for better UX

### 2. **MovieList Component**
- Displays a responsive grid of movie cards
- Shows a message when no movies are found
- Handles empty states gracefully

### 3. **Filter Component**
- Filter by movie title (search)
- Filter by minimum rating (0-10)
- Real-time filtering as you type or adjust sliders
- Visual feedback showing current rating selection

### 4. **AddMovieForm Component**
- Toggle form to add new movies
- Input fields for:
  - Movie title (required)
  - Description (required)
  - Poster URL (required)
  - Rating (0-10)
- Form validation
- Clear form after successful submission

## 📊 Movie Attributes

Each movie object contains:
```javascript
{
  id: number,
  title: string,
  description: string,
  posterURL: string (URL to movie poster),
  rating: number (0-10)
}
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Start the development server:**
```bash
npm run dev
```

3. **Open your browser and navigate to:**
```
http://localhost:5173
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── MovieCard.jsx       # Individual movie card component
│   ├── MovieCard.css       # Movie card styles
│   ├── MovieList.jsx       # Movie list container
│   ├── MovieList.css       # Movie list styles
│   ├── Filter.jsx          # Filter component for title and rating
│   ├── Filter.css          # Filter styles
│   ├── AddMovieForm.jsx    # Add movie form component
│   └── AddMovieForm.css    # Form styles
├── App.jsx                 # Main application component
├── App.css                 # Main app styles
├── main.jsx                # React entry point
└── index.css               # Global styles

index.html                  # HTML entry point
package.json               # Project dependencies
vite.config.js             # Vite configuration
```

## 🎨 Design Features

- **Modern Gradient Background**: Purple gradient for visual appeal
- **Responsive grid layout**: Adapts to different screen sizes
- **Smooth animations**: Hover effects and transitions
- **Professional styling**: Clean and modern UI design
- **Mobile-friendly**: Works seamlessly on mobile, tablet, and desktop

## 🔧 Technologies Used

- **React 18.2**: UI library with Hooks
- **Vite**: Next-generation frontend build tool
- **CSS3**: Modern styling with flexbox and grid

## 📝 Usage Example

### Adding a Movie
1. Click the "+ Add New Movie" button
2. Fill in the form fields:
   - Title
   - Description
   - Poster URL
   - Rating (optional, default is 5)
3. Click "Add Movie"

### Filtering Movies
1. **By Title**: Type in the search box to filter by movie name
2. **By Rating**: Adjust the slider to show only movies with minimum rating

### Removing Movies
1. Click the "Remove" button on any movie card to delete it

## 🎓 Learning Outcomes

By completing this project, you'll learn:
- ✅ How to create reusable React components
- ✅ How to use React Hooks (useState)
- ✅ How to manage component state
- ✅ How to handle events (click, onChange, etc.)
- ✅ How to implement filtering logic
- ✅ How to create responsive layouts
- ✅ CSS styling best practices

## 📌 Requirements Met

- ✅ Created MovieCard component
- ✅ Created MovieList component
- ✅ Created Filter component (title and rating)
- ✅ Implemented movie attributes (title, description, posterURL, rating)
- ✅ Users can add new movies
- ✅ Users can filter movies by title and rating
- ✅ Professional and responsive UI

## 🔗 GitHub Submission

Push this repository to GitHub with the checkpoint name as requested:

```bash
git init
git add .
git commit -m "Initial commit: Movie App checkpoint"
git branch -M main
git remote add origin <your-repository-url>
git push -u origin main
```

## 📞 Support

For any questions or issues, please refer to the resources provided in the checkpoint instructions.

---

**Made with ❤️ for GOMYCODE Students**
