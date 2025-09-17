# ploog-technical-test
This is a test about implementing a full-stack feature for Registration/Login. I chose NodeJS for the back-end and ReactJS for front-end, but I was stuck on the initial setup for the backend so I didn't have enough time to implement the front-end.

## Backend
I wrote this in typescript and below are the technologies I used for the backend:
- NodeJS/ExpressJS
- MySQL (database)
- TypeORM (Object-relational mapping for querying and manipulating the database using an object-oriented paradigm, also you write less sql)
- Bcrypt (Hashing password)
- JWT (Authentication)
- Docker (Containerize the backend)

## Setup
Here are the steps for setting up this project:
- Install [Docker](https://www.docker.com/) 
- Clone this repository
```
git clone https://github.com/August268/plogg-technical-test.git
```
- Open this project in your preferred IDE, use the terminal to change the current directory to the "backend" folder (you can use a terminal outside of your IDE as well, just make sure change the current directory to this project)
```
cd backend
```
- Run this in the terminal to create a docker container for the backend and database
```
docker compose up -d
```

## Sidenotes
- There should have been steps for setting up the front-end as well but I haven't implemented it so I left it out.
- Since I haven't implemented the front-end and time was up the essence, I haven't tested the backend APIs to see if it is working correctly.
- The reason I chose these technologies was because I participated in a project as a backend developer in the past and one of the feature I implemented was similar to this test. I didn't take part in setting up the backend so I wanted to try it in this test, which was why it took a lot time for me to correctly set up.
- It was stressful but a lot of fun, I learned a lot taking this test and I hope that I can have more opportunities like this one to broaden my skills in the future.
