# ⚓ One Piece Anime & Manga Portal

A full-featured anime and manga streaming/reading platform with a One Piece pirate-themed UI. Built with React, Node.js, TypeScript, and tRPC.

## 🏴‍☠️ Features

### Frontend
- **Home Page:** Hero banner, trending anime carousel, popular manga section, features showcase
- **Anime Catalog:** Grid layout with search, filtering by status, pagination, Wanted poster card design
- **Anime Detail Page:** Title, description, genres, studio, rating, episode list, real-time countdown timer to next episode
- **Video Player:** Multiple source support (AniDUB, AniLibria, Crunchyroll) with subtitle/dubbing options
- **Manga Catalog:** Grid layout with search and filtering
- **Manga Reader:** Chapter list and page-by-page viewer
- **User Profile:** Watchlist, reading history, user preferences
- **Admin Panel:** Content management for anime and manga entries
- **Responsive Design:** Optimized for mobile, tablet, and desktop

### Backend
- **tRPC API:** Type-safe RPC procedures for all operations
- **Authentication:** Manus OAuth integration
- **Authorization:** Role-based access control (admin/user)
- **Database:** MySQL/TiDB with Drizzle ORM
- **Watchlist System:** Track anime and manga
- **Reading History:** Track manga reading progress

### Design
- **Pirate Theme:** Dark navy (#001a33) and gold (#FFD700) color scheme
- **Wanted Poster Cards:** Anime and manga displayed as wanted posters
- **Pirate Elements:** Skull, compass, anchor icons in navigation
- **Custom Fonts:** Pirata One for headings
- **Animations:** Smooth hover effects and transitions

## 🚀 Getting Started

### Prerequisites
- Node.js 22.13.0+
- pnpm 10.4.1+
- MySQL/TiDB database

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/one-piece-anime-site.git
   cd one-piece-anime-site
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file with:
   ```
   DATABASE_URL=mysql://user:password@localhost:3306/anime_db
   JWT_SECRET=your_jwt_secret_key
   VITE_APP_ID=your_manus_app_id
   OAUTH_SERVER_URL=https://api.manus.im
   VITE_OAUTH_PORTAL_URL=https://manus.im
   ```

4. **Run database migrations**
   ```bash
   pnpm db:push
   ```

5. **Start development server**
   ```bash
   pnpm dev
   ```

   The app will be available at `http://localhost:3000`

## 📁 Project Structure

```
client/
  src/
    pages/          # Page components
    components/     # Reusable UI components
    lib/           # tRPC client setup
    index.css      # Global styles with pirate theme
    App.tsx        # Route definitions
    main.tsx       # React entry point

server/
  routers.ts       # tRPC procedure definitions
  db.ts           # Database query helpers
  _core/          # Core server infrastructure

drizzle/
  schema.ts       # Database schema
  migrations/     # SQL migration files

shared/
  types.ts        # Shared TypeScript types
  const.ts        # Constants
```

## 🎨 Design System

### Colors
- **Primary Background:** `#001a33` (Dark Navy)
- **Accent:** `#FF6B35` (Pirate Red/Orange)
- **Gold:** `#FFD700` (Wanted Poster Gold)
- **Secondary:** `#6A4C93` (Purple)

### Typography
- **Headings:** Pirata One (pirate-themed font)
- **Body:** System fonts (sans-serif)

### Components
- **Wanted Poster Card:** Anime/manga displayed with "WANTED" label
- **Pirate Navigation:** Skull logo, compass icon, anchor elements
- **Responsive Grid:** Mobile-first design with breakpoints

## 🔐 Authentication

The app uses Manus OAuth for authentication. Users can:
- Register and login via Manus
- Create a personal watchlist
- Track reading progress
- Access admin features (if admin role)

## 🧪 Testing

Run the test suite:
```bash
pnpm test
```

Tests include:
- API procedure tests (12 tests)
- Authentication tests
- Authorization tests

## 📊 Database Schema

### Tables
- **anime:** Anime titles with metadata
- **manga:** Manga titles with metadata
- **episodes:** Anime episodes with air dates
- **chapters:** Manga chapters with release dates
- **videoSources:** Video sources (AniDUB, AniLibria, Crunchyroll)
- **mangaPages:** Manga page images
- **userWatchlist:** User's anime watchlist
- **userReadingHistory:** User's manga reading progress

## 🚢 Deployment

### Using Manus
The project is ready to deploy on Manus platform. Click the "Publish" button in the Management UI.

### Using External Hosting
For external hosting (Vercel, Netlify, Railway, etc.):

1. **Build the project**
   ```bash
   pnpm build
   ```

2. **Deploy**
   - Frontend: Deploy `dist/` folder
   - Backend: Deploy Node.js server from `dist/index.js`

## 📝 API Documentation

### Anime Procedures
- `anime.list` - Get paginated anime list
- `anime.search` - Search anime by title
- `anime.getById` - Get anime details
- `anime.create` - Create new anime (admin only)

### Manga Procedures
- `manga.list` - Get paginated manga list
- `manga.getById` - Get manga details

### Episodes & Sources
- `episodes.getByAnimeId` - Get episodes for anime
- `videoSources.getByEpisodeId` - Get video sources for episode

### Watchlist
- `watchlist.add` - Add anime to watchlist
- `watchlist.remove` - Remove from watchlist
- `watchlist.getByUser` - Get user's watchlist

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🏴‍☠️ Credits

Built with ❤️ for anime and manga enthusiasts. Inspired by One Piece's pirate adventure theme.

## 📞 Support

For issues, questions, or suggestions, please open an issue on GitHub or contact the development team.

---

**Embark on an epic journey through the world of anime and manga!** ⚓
