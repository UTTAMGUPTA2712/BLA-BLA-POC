# Rules Service

## Table of Contents
- [Overview](#overview)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Database Setup](#database-setup)
- [Running the Project](#running-the-project)
- [Running with Docker](#running-with-docker)
- [Api Documentation](#api-documentation)
- [Architecture of the service](#architecture-of-the-service)

## Overview
This microservice allows the management of assignment rules by means of filters for advisors, roles, registrations.

## Getting Started
These instructions will help you set up and run the Rules service on your local machine or server.

### Prerequisites
- Node.js and npm installed
- A database system (PostgreSQL)

### Installation
To install this project, follow these steps:

1. Clone the repository: 
    ```bash
    git clone https://github.com/UTTAMGUPTA2712/BackEnd-Setup-Node-Js.git
    ```

2. Navigate into the project directory: 
    ```bash
    cd rules-service
    ```

3. Install dependencies: 
    ```bash
    npm install
    ```

4. Create a `.env` file in the root of the project and populate it with the necessary environment variables, check `.env.dev` for reference. 

## Database Setup

1. Create the database:
    ```bash
    npm run db:create
    ```

2. Run the migrations:
    ```bash
    npm run up
    ```

3. If needed, you can also roll back migrations:
    ```bash
    npm run undo
    ```

4. If needed, you can roll back all migrations:
    ```bash
    npm run undo:all
    ```

5. If needed, you can drop the database:
    ```bash
    npm run db:drop
    ```

## Running the Project

1. Run the project: 
    ```bash
    npm start
    ```

The application should now be running at `http://localhost:8080`.

## Running with Docker

1. Build the Docker image and run Docker container: 
    ```bash
    docker compose up
    ```

With Docker, the application should also be running at `http://localhost:8080`.

## Api Documentation

1. Check out openapi.yaml file

## Architecture of the service

Docker compose used to create the containers:

- Rules ([Alpine](https://www.alpinelinux.org/), [NodeJs](https://nodejs.org/en), [Express](https://expressjs.com/)).
- [RabbitMq ](https://www.rabbitmq.com/).
- [Postgres](https://www.postgresql.org/docs/).
