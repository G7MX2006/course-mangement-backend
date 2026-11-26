# Module structure

All imports use ES Modules and explicit `.js` extensions.

- `src/database/models`: Mongoose models.
- `src/middleware`: authentication, role authorization, global error handler.
- `src/modules/<module>`: routes -> controller -> service -> repository -> model.
- `src/modules/lessons/youtube.js`: backend-side YouTube URL parsing.

No payment or order modules are included. All courses are free.
