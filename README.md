# darts-checkout

This project was built by [Stefan Klinkusch](https://sklinkusch.vercel.app) with help of GitHub Copilot. It features a calculator to find a fast combination to checkout a certain number of points on a Darts board. The
last dart has to be thrown into a double field (D1,...,D20,Bull).

## Cloning the repository, installing dependencies

Be sure to use nodeJS v26 (lts/lithium) for the installation. In this example, nvm is used to fulfill this requirement. A configuration file is included in the repository.

```bash
git clone git@github.com:sklinkusch/darts-checkout.git
cd darts-checkout
nvm use lts/lithium
npm ci
```

## Running the project locally

```bash
npm run dev
```

Open a browser at [http://localhost:5173](http://localhost:5173).

## Building the project

```bash
npm run build
```

## Running tests

There are three types of tests in the project: unit tests, integration tests, and end-to-end tests.

### Running unit tests

```bash
npm run test:unit
```

### Running integration tests

```bash
npm run test:integration
```

### Running end-to-end tests

```bash
npm run test:e2e
```

## Deploying the app

```bash
npm run deploy
```
