# SAP UI5 Product Catalog App

A Product Catalog application built with SAP UI5, connected to the Northwind OData V2 service. Mock data support is included so create operations can be tested locally.

## Features

- Product list with name, category, price, units in stock and supplier
- Search products by name
- Filter products by stock status: In Stock, Low Stock, Out of Stock
- Sort products by price
- Stock status shown with color coding
- Create a new product using mock data
- Fiori Launchpad preview with SAP shell header

## Technologies

- SAP UI5
- OData V2 (Northwind service)
- SAP Fiori Tools
- Mock Server

## How to Run

Install dependencies:

```bash
npm install
```

Run with Northwind data:

```bash
npm start
```

Run with mock data (Create works here):

```bash
npm run start-mock
```

Run Fiori Launchpad preview:

```bash
npm run start-local
```