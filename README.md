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
docker build -t devops:v1 .
```

Futtatás:

```
docker run -p 8080:8080 devops:v1
```

Az oldal ezután elérhető: http://localhost:8080

## CI/CD

A `.github/workflows/ci.yml` GitHub Actions pipeline minden Pull Requestnél és a `main` ágra pusholáskor lefut:

1. letölti a kódot (checkout),
2. buildeli az appot (`npm ci`, `npm run build`),
3. buildeli a Docker image-et,
4. csak a `main` ágon: bejelentkezik a Docker Hubra, és pusholja az image-et.

**Registry:** Docker Hub – https://hub.docker.com/r/<zoli23>/hello-devops

**Image:** `<zoli23>/hello-devops`, tagek: `latest` és a commit SHA

Lehúzás és futtatás a registryből:

```
docker pull <zoli23>/hello-devops:latest
docker run -p 8080:8080 <zoli23>/hello-devops:latest
```

Az oldal ezután elérhető: http://localhost:8080