# AutoClean Backend

Backend API for AutoClean - A file management system for identifying and removing temporary or duplicate files.

## Features

- RESTful API architecture
- TypeScript for type safety
- Express.js framework
- SQL Server database integration
- Comprehensive error handling
- API versioning support
- CORS configuration
- Security middleware (Helmet)
- Request compression

## Prerequisites

- Node.js 18+ 
- SQL Server
- npm or yarn

## Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Copy `.env.example` to `.env` and configure your environment variables:
```bash
cp .env.example .env
```

4. Configure database connection in `.env` file

## Development

Run the development server:
```bash
npm run dev
```

The server will start on `http://localhost:3000` (or the port specified in `.env`)

## Building

Build the project for production:
```bash
npm run build
```

## Running in Production

Start the production server:
```bash
npm start
```

## Testing

Run tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

## Linting

Run ESLint:
```bash
npm run lint
```

Fix linting issues:
```bash
npm run lint:fix
```

## Project Structure

```
src/
├── api/              # API controllers
├── routes/           # Route definitions
├── middleware/       # Express middleware
├── services/         # Business logic
├── utils/            # Utility functions
├── constants/        # Application constants
├── instances/        # Service instances
├── config/           # Configuration
└── server.ts         # Application entry point
```

## API Documentation

### Health Check

```
GET /health
```

Returns server health status and version information.

### API Versioning

All API endpoints are versioned:
- V1: `/api/v1/`

## Environment Variables

See `.env.example` for all available configuration options.

## License

ISC