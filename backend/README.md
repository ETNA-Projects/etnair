# ETNAir-API

docker-compose down -v
docker-compose up --build

connexion pgAdmin 8080

## pgadmin : 
admin@etnair.com
admin

adresse api

localhost:3000

docker exec -it etnair_postgres psql -U etnair_user -d etnair_db

Pour configué un nouveau server-base dans pgadmin (faire la connexion)
user : etnair_user
password : etnair_pass
name : etnair_db
port : 5432

docker build -t maxymc/etnair-api:latest .
docker tag maxymc/etnair-api:latest maxymc/etnair-api:latest
docker push maxymc/etnair-api:latest
kubectl set image deployment/express-api express-api=maxymc/etnair-api:latest  kubectl get pods -l app=express-api

kubectl logs -l app=express-api


Guide de Déploiement : API Express + PostgreSQL sur Kubernetes avec Nginx
Prérequis
Un VPS avec Kubernetes installé (par exemple, Minikube ou K3s).
Une application Express et PostgreSQL dockerisée.
Nginx installé sur le VPS pour configurer le reverse proxy.
Accès à l'IP publique de votre VPS.
kubectl installé et configuré pour communiquer avec votre cluster Kubernetes.
Étape 1 : Préparer votre application Dockerisée
Dockerfile pour votre API Express
Dockerfile
Copier le code
FROM node:18

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000
CMD ["npm", "start"]
Dockerfile pour PostgreSQL
Vous pouvez utiliser l'image officielle de PostgreSQL dans Kubernetes. Aucune modification nécessaire si vous l'utilisez comme conteneur standard.

Étape 2 : Déployer l'API et la base de données PostgreSQL dans Kubernetes
Déploiement de PostgreSQL (postgres-deployment.yaml)
yaml
Copier le code
apiVersion: apps/v1
kind: Deployment
metadata:
  name: postgres
spec:
  replicas: 1
  selector:
    matchLabels:
      app: postgres
  template:
    metadata:
      labels:
        app: postgres
    spec:
      containers:
        - name: postgres
          image: postgres:latest
          ports:
            - containerPort: 5432
          env:
            - name: POSTGRES_DB
              value: "mydb"
            - name: POSTGRES_USER
              value: "user"
            - name: POSTGRES_PASSWORD
              value: "password"
Service pour PostgreSQL (postgres-service.yaml)
yaml
Copier le code
apiVersion: v1
kind: Service
metadata:
  name: postgres
spec:
  selector:
    app: postgres
  ports:
    - protocol: TCP
      port: 5432
      targetPort: 5432
  clusterIP: None  # Pour la communication interne entre les pods
Déploiement de l'API Express (express-deployment.yaml)
yaml
Copier le code
apiVersion: apps/v1
kind: Deployment
metadata:
  name: express-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: express-api
  template:
    metadata:
      labels:
        app: express-api
    spec:
      containers:
        - name: express-api
          image: votre-image-express:latest  # Remplacez par l'image de votre API
          ports:
            - containerPort: 3000
          env:
            - name: DB_HOST
              value: "postgres"
            - name: DB_USER
              value: "user"
            - name: DB_PASS
              value: "password"
            - name: DB_NAME
              value: "mydb"
Service pour l'API Express (express-service.yaml)
yaml
Copier le code
apiVersion: v1
kind: Service
metadata:
  name: express-api
spec:
  selector:
    app: express-api
  ports:
    - protocol: TCP
      port: 80
      targetPort: 3000
      nodePort: 30142  # Port externe sur votre VPS
  type: NodePort
Appliquer les fichiers de configuration
bash
Copier le code
kubectl apply -f postgres-deployment.yaml
kubectl apply -f postgres-service.yaml
kubectl apply -f express-deployment.yaml
kubectl apply -f express-service.yaml
Étape 3 : Configurer Nginx comme reverse proxy
Installer Nginx sur votre VPS
bash
Copier le code
sudo apt update
sudo apt install nginx
Configurer Nginx pour rediriger le trafic vers votre service Kubernetes via NodePort
Ouvrez le fichier de configuration Nginx :

bash
Copier le code
sudo nano /etc/nginx/sites-available/default
Ajoutez la configuration suivante :

nginx
Copier le code
server {
    listen 80;
    server_name example.com;  # Remplacez par votre domaine ou l'IP publique de votre VPS

    location / {
        proxy_pass http://<VPS_IP>:30142;  # Remplacez <VPS_IP> par l'IP publique de votre VPS
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
Remplacez <VPS_IP> par l'IP publique de votre VPS (par exemple, 85.31.237.14).

Redémarrer Nginx
bash
Copier le code
sudo systemctl restart nginx
Étape 4 : Vérifier l'accès à l'API
Accédez à l'API via l'IP publique de votre VPS dans un navigateur ou en utilisant curl :

bash
Copier le code
curl http://<VPS_IP>  # Remplacez par l'IP publique de votre VPS
Étape 5 : Sécuriser le site avec SSL (optionnel)
Installer Certbot pour Let's Encrypt
bash
Copier le code
sudo apt install certbot python3-certbot-nginx
Générer un certificat SSL pour votre domaine
bash
Copier le code
sudo certbot --nginx -d example.com  # Remplacez example.com par votre domaine
Vérifier l'accès via HTTPS
Accédez à votre domaine via https://example.com.









Commande accéder contenair

kubectl get pods

kubectl exec -it express-api-5bff994994-vps56 -- /bin/bash


migration

npx prisma migrate dev