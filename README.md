# Hello DevOps

Egyszerű „Hello World” weboldal a DevOps gyakorló feladathoz.

## Build

Előfeltétel: Node.js 22

```
npm ci
npm run build
```

A build ellenőrzi a `src/index.html` fájlt, és a kész oldalt a `dist/index.html` fájlba írja.

## Docker

Image buildelése:

```
docker build -t hello-devops:v1 .
```

Futtatás:

```
docker run -p 8080:8080 hello-devops:v1
```

Az oldal ezután elérhető: http://localhost:8080
