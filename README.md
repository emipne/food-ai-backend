# Food AI Backend

TypeScript Express backend with JWT authentication and PostgreSQL.

## Quick Start

### Local Development
```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
# Edit .env with your database credentials

# Run in development mode
npm run dev

# Or run once
npx ts-node src/server.ts
```

### Build for Production
```bash
npm run build
npm start
```

## API Endpoints

- `GET /health` - Health check
- `POST /auth/register` - User registration
- `POST /auth/login` - User login  
- `GET /auth/me` - Get current user (requires JWT)

## Environment Variables

- `PORT` - Server port (default: 3000)
- `JWT_SECRET` - JWT signing secret
- `DATABASE_URL` - PostgreSQL connection string

## Railway Deployment

This app is ready for Railway deployment with:
- Build command: `npm run build`
- Start command: `npm start`
- Add PostgreSQL service and set `DATABASE_URL` environment variable