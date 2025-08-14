# JSReport Studio

JSReport server application for generating reports from templates.

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd jsreport-studio
```

2. Install dependencies:
```bash
npm install
```

### Configuration

#### Environment Variables Setup

1. Copy the example environment file:
```bash
copy .env.example .env
```

2. Edit `.env` file with your configuration:
```env
JSREPORT_PORT=3000
JSREPORT_USERNAME=admin
JSREPORT_PASSWORD=your_secure_password
```

#### Configuration Files

The application uses both environment variables and `jsreport.config.json`:

- **Environment Variables** (recommended for sensitive data):
  - `JSREPORT_PORT`: Server port (default: 5488)
  - `JSREPORT_USERNAME`: Admin username
  - `JSREPORT_PASSWORD`: Admin password
  - `JSREPORT_REPORT_TIMEOUT`: Report generation timeout

- **jsreport.config.json**: Static configuration for storage, extensions, etc.

### Running the Application

Start the development server:
```bash
npm start
```

Or run directly with Node.js:
```bash
node server.js
```

The application will be available at `http://localhost:5488` (or the configured port).

### Environment Variables

You can override configuration using environment variables:
- `httpPort`: Server port
- `NODE_ENV`: Environment mode (development, production)

Example:
```bash
$env:httpPort=3000; npm start
```

## Project Structure

- `server.js` - Main application entry point
- `jsreport.config.json` - JSReport configuration
- `package.json` - Node.js dependencies and scripts
- `data/` - JSReport data storage (templates, settings)
- `logs/` - Application logs

## License

This project is licensed under the MIT License.
