# TODO - Movie details navigation

- [ ] Add `react-router-dom` dependency
- [ ] Update `src/main.jsx` to wrap app in `BrowserRouter`
- [ ] Refactor `src/App.jsx` to add routes: `/` (home) and `/movie/:id` (details)
- [ ] Create `src/component/MovieDetails.jsx` to render description + embedded trailer and a back button
- [ ] Update `src/component/MovieCard.jsx`:
  - [ ] Card click navigates to `/movie/{id}`
  - [ ] Keep “Watch Trailer” modal behavior without interfering (stopPropagation)
- [ ] Run dev server and test:
  - [ ] Click card -> details page
  - [ ] Back -> home
  - [ ] Added movies also work
  - [ ] Watch trailer button still opens modal

