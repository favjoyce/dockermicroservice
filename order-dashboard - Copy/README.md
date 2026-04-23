# OrderService Dashboard

React frontend for the `order-service` + `customer-service` Spring Boot microservices.

## Project structure

```
src/
├── data/
│   ├── api.js          # All fetch calls to /api/customers & /api/orders
│   └── mockData.js     # Seed data used when no backend is configured
├── hooks/
│   └── useStore.js     # Global state + actions (add/fetch customers & orders)
├── components/
│   ├── Badge.jsx       # StatusBadge, EndpointPill, MonoId
│   ├── CustomerCard.jsx
│   ├── MetricCard.jsx
│   ├── Modal.jsx       # Modal, Field, Input, Select
│   └── OrdersTable.jsx
├── pages/
│   ├── CustomersPage.jsx           # GET/POST /api/customers
│   ├── OrdersPage.jsx              # GET/POST /api/orders
│   └── CustomerWithOrdersPage.jsx  # GET /api/customers/{id}/with-orders
├── styles/
│   └── globals.css
├── App.jsx
└── index.js
```

## Getting started

```bash
npm install
npm start
```

## Connect to Spring Boot

Copy `.env.example` to `.env` and set your backend URL:

```
REACT_APP_API_URL=http://localhost:8080
```

The app auto-detects the env var. With it set, all calls go to your real backend.
Without it, the app runs on mock data.

## API surface covered

| Method | Endpoint                            | Page                        |
|--------|-------------------------------------|-----------------------------|
| GET    | /api/customers                      | Customers tab               |
| POST   | /api/customers                      | New Customer modal          |
| GET    | /api/customers/{id}/with-orders     | Customer drill-down view    |
| GET    | /api/orders                         | Orders tab                  |
| GET    | /api/orders?customerId={id}         | Customer order filter       |
| POST   | /api/orders                         | New Order modal             |
