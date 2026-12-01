# Medical System API

A REST API specification for managing doctors and medical appointments.

This academic project was developed as part of the Professional Foreign Language Practicum course at Zaporizhzhia National University.

## Features

- CRUD operations for doctors and appointments.
- OpenAPI 3.0.3 specification.
- Bearer token authentication scheme.
- Automatically generated TypeScript SDK.
- Request and response examples.

## Documentation

The API documentation is available on GitHub Pages:

https://vistrel.github.io/medical-system-api/

The documentation is built with Zudoku and deployed using GitHub Actions.

## SDK Installation

```bash
cd sdk
npm install
npm run build
```

The SDK was generated using OpenAPI Generator with the typescript-fetch generator.

## Project Structure

- `openapi.yaml` - REST API specification.
- `sdk/` - generated TypeScript client.
- `documentation/` - Zudoku API documentation website.

## Note

This project defines an API contract for educational purposes. No live backend is deployed. All sample records are fictional.

## Author

Vladyslav Bohuslavskyi

Software Engineering student at Zaporizhzhia National University.

- [GitHub](https://github.com/vistrel)
- [Portfolio](https://vladweb.pro/)
