# BFHL API - Chitkara Qualifier 1

## Live URLs

- Health Check:
  https://bfhl-api-p98v.onrender.com/health

- BFHL API:
  https://bfhl-api-p98v.onrender.com/bfhl

## Endpoints

### GET /health
Returns API status.

### POST /bfhl
Accepts exactly one of the following keys:

- fibonacci: number
- prime: number[]
- lcm: number[]
- hcf: number[]
- AI: string

### Example Requests

```json
{ "fibonacci": 7 }
