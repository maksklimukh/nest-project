# Calendar Backend

NestJS backend for calendar application.

## Installation

```bash
npm install
```

## Running the app

```bash
# development
npm run start:dev

# production mode
npm run start:prod
```

## API Endpoints

### Authentication
- POST `/auth/register` - Register new user
- POST `/auth/login` - Login user
- GET `/auth/me` - Get current user (requires auth)

### Events
- GET `/events` - Get all events (requires auth)
- POST `/events` - Create event (requires auth)
- GET `/events/:id` - Get event by id (requires auth)
- PATCH `/events/:id` - Update event (requires auth)
- DELETE `/events/:id` - Delete event (requires auth)

