# Déploiement Automatisé de Kubernetes, Prometheus, Grafana et MinIO avec Ansible

Ce guide explique comment installer et configurer automatiquement Kubernetes (k3s ou minikube), ainsi que les services principaux comme Prometheus, Grafana et MinIO sur un serveur VPS en utilisant Ansible. Il inclut également la gestion de la sauvegarde et de la restauration de la base de données.

## Table des Matières

- Prérequis
- Étape 1 : Réinitialiser le Serveur VPS
- Étape 2 : Installer Ansible sur la Machine de Contrôle
- Étape 3 : Configurer l'Inventaire Ansible
- Étape 4 : Créer le Playbook Ansible
- Étape 5 : Exécuter le Playbook Ansible
- Étape 6 : Accéder aux Services Déployés
- Étape 7 : Sauvegarde et Restauration de la Base de Données
- Notes Importantes
- Optionnel : Utiliser un Ingress Controller

---

## Prérequis

- **Serveur VPS** fonctionnant sous **Ubuntu 20.04** ou **22.04**.
- **Accès SSH** avec privilèges sudo au serveur VPS.
- Une **machine de contrôle** (votre ordinateur local ou le serveur lui-même) avec **Ansible** installé.
- **Clé SSH** configurée pour l'authentification sans mot de passe.

## Étape 1 : Réinitialiser le Serveur VPS

Avant de commencer, réinitialisez votre serveur VPS pour repartir sur une base propre. Cela garantira qu'il n'y a pas de configurations ou de fichiers résiduels qui pourraient interférer avec l'installation.

1. **Accéder à votre panneau de contrôle VPS** :

   - Utilisez l'interface fournie par votre hébergeur pour réinitialiser le serveur au système d'exploitation souhaité (Ubuntu 20.04 ou 22.04).

2. **Mettre à jour le système** :
   - Connectez-vous au serveur via SSH :
     ```bash
     ssh votre_utilisateur@adresse_ip_du_serveur
     ```
   - Mettez à jour les paquets :
     ```bash
     sudo apt update && sudo apt upgrade -y
     ```

## Étape 2 : Installer Ansible sur la Machine de Contrôle

Sur votre machine de contrôle, installez Ansible. Si vous envisagez d'exécuter Ansible directement depuis le serveur VPS, vous pouvez installer Ansible sur ce serveur.

1. **Installer Ansible** :

   ```bash
   sudo apt update
   sudo apt install -y ansible
   ```

2. **Vérifier l'installation** :
   ```bash
   ansible --version
   ```

## Étape 3 : Configurer l'Inventaire Ansible

Créez un répertoire pour votre projet Ansible et configurez l'inventaire.

1. **Créer le répertoire du projet** :

   ```bash
   mkdir -p ~/ansible-deployment
   cd ~/ansible-deployment
   ```

2. **Créer le fichier d'inventaire `hosts.ini`** :

   ```ini
   [servers]
   vps ansible_host=ADRESSE_IP_DU_SERVEUR ansible_user=VOTRE_UTILISATEUR ansible_ssh_private_key_file=~/.ssh/id_rsa ansible_become=true
   ```

   - **ADRESSE_IP_DU_SERVEUR** : Remplacez par l'adresse IP de votre serveur VPS.
   - **VOTRE_UTILISATEUR** : Le nom d'utilisateur utilisé pour la connexion SSH (souvent `root` sur les VPS fraîchement installés).
   - Assurez-vous que la clé privée `~/.ssh/id_rsa` correspond à celle configurée sur le serveur.

3. **Vérifier la connectivité Ansible avec le serveur** :

   ```bash
   ansible all -i hosts.ini -m ping
   ```

   - Si tout est configuré correctement, vous devriez voir une réponse `"pong"`.

## Étape 4 : Créer le Playbook Ansible

Créez un fichier nommé `deploy_kubernetes.yml` dans le répertoire du projet avec le contenu suivant :

```yaml
- name: Déployer Kubernetes et les services associés
  hosts: servers
  become: true
  vars:
    k3s_version: v1.25.0+k3s1
    grafana_admin_password: 'grafana'
    minio_access_key: 'minioadmin'
    minio_secret_key: 'minioadmin'

  tasks:
    - name: Mettre à jour le système
      apt:
        update_cache: yes
        upgrade: yes
      tags: update

    - name: Installer les dépendances
      apt:
        name:
          - curl
          - wget
          - gnupg
          - software-properties-common
        state: present
      tags: dependencies

    - name: Installer k3s
      shell: |
        curl -sfL https://get.k3s.io | INSTALL_K3S_VERSION="{{ k3s_version }}" sh -
      args:
        executable: /bin/bash
      tags: k3s

    - name: Attendre que k3s soit opérationnel
      pause:
        seconds: 30
      tags: k3s

    - name: Copier le fichier kubeconfig
      copy:
        src: /etc/rancher/k3s/k3s.yaml
        dest: ~/.kube/config
        remote_src: yes
      tags: k3s

    - name: Remplacer l'adresse IP dans kubeconfig
      replace:
        path: ~/.kube/config
        regexp: '127.0.0.1'
        replace: '{{ ansible_host }}'
      tags: k3s

    - name: Installer Helm
      get_url:
        url: https://get.helm.sh/helm-v3.10.1-linux-amd64.tar.gz
        dest: /tmp/helm.tar.gz
      tags: helm

    - name: Extraire Helm
      unarchive:
        src: /tmp/helm.tar.gz
        dest: /tmp/
        remote_src: yes
      tags: helm

    - name: Déplacer l'exécutable Helm
      command: mv /tmp/linux-amd64/helm /usr/local/bin/helm
      tags: helm

    - name: Ajouter les repositories Helm
      shell: |
        helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
        helm repo add grafana https://grafana.github.io/helm-charts
        helm repo add minio https://charts.min.io/
        helm repo update
      args:
        executable: /bin/bash
      tags: helm

    - name: Déployer Prometheus avec Helm
      shell: |
        helm install prometheus prometheus-community/prometheus \
          --namespace monitoring --create-namespace
      args:
        executable: /bin/bash
      tags: prometheus

    - name: Déployer Grafana avec Helm
      shell: |
        helm install grafana grafana/grafana \
          --namespace monitoring \
          --set admin.password="{{ grafana_admin_password }}"
      args:
        executable: /bin/bash
      tags: grafana

    - name: Copier le fichier de valeurs MinIO
      copy:
        dest: /tmp/minio-values.yaml
        content: |
          mode: standalone
          replicas: 1

          resources:
            requests:
              memory: 256Mi
              cpu: 100m
            limits:
              memory: 512Mi
              cpu: 200m

          service:
            type: NodePort
            nodePort: 32002

          accessKey: "{{ minio_access_key }}"
          secretKey: "{{ minio_secret_key }}"
          console:
            basePath: "/console"
      tags: minio

    - name: Déployer MinIO avec Helm
      shell: |
        helm install minio minio/minio \
          --namespace storage --create-namespace \
          -f /tmp/minio-values.yaml \
          --timeout 600s
      args:
        executable: /bin/bash
      tags: minio

    - name: Copier le fichier Ingress pour MinIO
      copy:
        dest: /tmp/minio-ingress.yaml
        content: |
          apiVersion: networking.k8s.io/v1
          kind: Ingress
          metadata:
            name: minio-ingress
            namespace: storage
            annotations:
              nginx.ingress.kubernetes.io/rewrite-target: /$2
              nginx.ingress.kubernetes.io/use-regex: "true"
          spec:
            rules:
              - http:
                  paths:
                    - path: /console(/|$)(.*)
                      pathType: Prefix
                      backend:
                        service:
                          name: minio
                          port:
                            number: 9001
                    - path: /(.*)
                      pathType: Prefix
                      backend:
                        service:
                          name: minio
                          port:
                            number: 9000
      tags: minio
 
    - name: Appliquer l'Ingress pour MinIO
      shell: |
        kubectl apply -f /tmp/minio-ingress.yaml
      args:
        executable: /bin/bash
      tags: minio
  
    - name: Créer le script de sauvegarde de la base de données
      copy:
        dest: /usr/local/bin/backup_db.sh
        mode: '0755'
        content: |
          #!/bin/bash
          TIMESTAMP=$(date +"%F")
          BACKUP_DIR="/backup/$TIMESTAMP"
          mkdir -p $BACKUP_DIR
          kubectl exec -n database -it $(kubectl get pods -n database -l app=database -o jsonpath="{.items[0].metadata.name}") -- \
            /usr/bin/mysqldump -u etnair_user --password=etnair_pass --all-databases > $BACKUP_DIR/db_backup.sql
      tags: backup

    - name: Planifier la sauvegarde quotidienne
      cron:
        name: 'Sauvegarde quotidienne de la base de données'
        minute: '0'
        hour: '2'
        job: '/usr/local/bin/backup_db.sh'
      tags: backup
```

### Détails et Personnalisation

- **Variables à personnaliser** :

  - `grafana_admin_password` : Remplacez `"VotreMotDePasseGrafana"` par le mot de passe que vous souhaitez pour l'administrateur Grafana.
  - `minio_access_key` et `minio_secret_key` : Remplacez les valeurs par vos propres identifiants pour MinIO.
  - Dans le script de sauvegarde (`backup_db.sh`), remplacez `VotreMotDePasseBDD` par le mot de passe de votre base de données.

- **Tags** : Des tags ont été ajoutés pour vous permettre d'exécuter des parties spécifiques du playbook si nécessaire (par exemple, `--tags k3s` pour n'exécuter que l'installation de k3s).

## Étape 5 : Exécuter le Playbook Ansible

Depuis le répertoire du projet, exécutez :

```bash
ansible-playbook -i hosts.ini deploy_kubernetes.yml
```

- **Optionnel** : Vous pouvez exécuter des parties spécifiques du playbook à l'aide des tags :
  ```bash
  ansible-playbook -i hosts.ini deploy_kubernetes.yml --tags grafana
  ```

## Étape 6 : Accéder aux Services Déployés

### Kubernetes (k3s)

- **Configuration de `kubectl`** :
  - Le playbook copie le fichier `k3s.yaml` dans `/root/.kube/config`.
  - Pour utiliser `kubectl` depuis votre machine de contrôle, copiez le fichier depuis le serveur :
    ```bash
    scp votre_utilisateur@adresse_ip_du_serveur:/root/.kube/config ~/.kube/config
    ```
  - Remplacez `adresse_ip_du_serveur` et `votre_utilisateur` par vos informations.

### Grafana

- **URL** : `http://adresse_ip_du_serveur:30000`
- **Identifiants** :
  - **Utilisateur** : `admin`
  - **Mot de passe** : Le mot de passe que vous avez défini dans le playbook (`grafana_admin_password`)

### MinIO

- **URL** : `http://adresse_ip_du_serveur:9000`
- **Identifiants** :
  - **Utilisateur** : La valeur de `minio_access_key` (par défaut `minioadmin`)
  - **Mot de passe** : La valeur de `minio_secret_key` (par défaut `minioadmin`)

### Prometheus

- **URL** : `http://adresse_ip_du_serveur:9090`

**Note** : Les services sont exposés via des NodePorts par défaut. Les ports peuvent être consultés via :

```bash
kubectl get svc -n monitoring
kubectl get svc -n storage
```

## Étape 7 : Sauvegarde et Restauration de la Base de Données

### Sauvegarde

Le playbook a installé un script de sauvegarde automatique qui s'exécute quotidiennement à 2h du matin.

- **Emplacement des sauvegardes** : `/backup/YYYY-MM-DD/db_backup.sql`

### Restauration

Pour restaurer une sauvegarde :

1. **Copier le fichier de sauvegarde dans le pod de la base de données** :

   ```bash
   kubectl cp /backup/YYYY-MM-DD/db_backup.sql -n database $(kubectl get pods -n database -l app=database -o jsonpath="{.items[0].metadata.name}"):/
   ```

2. **Exécuter la restauration** :
   ```bash
   kubectl exec -n database -it $(kubectl get pods -n database -l app=database -o jsonpath="{.items[0].metadata.name}") -- \
     /usr/bin/mysql -u root --password=VotreMotDePasseBDD < /db_backup.sql
   ```

Remplacez `VotreMotDePasseBDD` par le mot de passe réel de votre base de données.

## Notes Importantes

- **Sécurité** :

  - **Mots de passe en clair** : Pour une utilisation en production, évitez de stocker des mots de passe en clair dans les scripts ou les playbooks. Utilisez Ansible Vault pour chiffrer les informations sensibles.
  - **Exposition des services** : L'utilisation de NodePorts expose directement les services sur des ports élevés. Pour une meilleure sécurité, envisagez l'utilisation d'un Ingress Controller avec TLS.

- **Personnalisation** :
  - **Namespaces** : Les services sont déployés dans les namespaces `monitoring` (pour Prometheus et Grafana) et `storage` (pour MinIO). Vous pouvez les modifier selon vos besoins.
  - **Sauvegarde de la base de données** : Le script de sauvegarde est adapté pour une base de données MySQL. Si vous utilisez un autre SGBD, adaptez le script en conséquence.

## Optionnel : Utiliser un Ingress Controller

Pour améliorer la sécurité et la flexibilité de l'exposition des services, vous pouvez utiliser un Ingress Controller.

### Installer l'Ingress Controller NGINX

```bash
kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v1.2.0/deploy/static/provider/baremetal/deploy.yaml
```

### Configurer les Ingress pour les Services

#### Ingress pour Grafana

Créez un fichier nommé `grafana-ingress.yaml` avec le contenu suivant :

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: grafana-ingress
  namespace: monitoring
spec:
  rules:
    - host: grafana.votre-domaine.com
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: grafana
                port:
                  number: 3000
```

Appliquez la configuration :

```bash
kubectl apply -f grafana-ingress.yaml
```

#### Ingress pour MinIO

Créez un fichier nommé `minio-ingress.yaml` avec le contenu suivant :

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: minio-ingress
  namespace: storage
spec:
  rules:
    - http:
        paths:
          - path: /api
            pathType: Prefix
            backend:
              service:
                name: minio
                port:
                  number: 9000
```

Appliquez la configuration :

```bash
kubectl apply -f minio-ingress.yaml
```

### Configurer le DNS

Pointez les sous-domaines `grafana.votre-domaine.com` et `minio.votre-domaine.com` vers l'adresse IP de votre serveur VPS.

### Configurer TLS avec Cert-Manager (Optionnel)

Pour sécuriser les connexions avec HTTPS, installez et configurez Cert-Manager.

1. **Installer Cert-Manager** :

   ```bash
   kubectl apply -f https://github.com/jetstack/cert-manager/releases/download/v1.8.0/cert-manager.yaml
   ```

2. **Configurer un Issuer ou ClusterIssuer** pour Let's Encrypt.

3. **Mettre à jour les Ingress** pour utiliser les annotations TLS.

---

# Conclusion

En suivant ce guide, vous avez automatisé l'installation et la configuration de Kubernetes, Prometheus, Grafana et MinIO sur votre serveur VPS à l'aide d'Ansible. Vous avez également mis en place un système de sauvegarde automatique pour votre base de données.

N'hésitez pas à personnaliser les configurations pour répondre à vos besoins spécifiques et à renforcer la sécurité de votre déploiement en production.

---

# Contact

Pour toute question ou assistance supplémentaire, n'hésitez pas à me contacter.

---

# Historique du Projet

- **Version 1.0** : Création du playbook Ansible pour déployer les services principaux.
- **Version 1.1** : Ajout de la gestion des sauvegardes de la base de données.
- **Version 1.2** : Inclusion des instructions pour l'utilisation d'un Ingress Controller.

# Crédit

Projet réalisé avec l'aide d'un assistant IA.

# Liens Utiles

- [Documentation Ansible](https://docs.ansible.com/)
- [K3s - Lightweight Kubernetes](https://k3s.io/)
- [Helm Charts](https://artifacthub.io/packages/search?kind=0)
- [Prometheus Community Helm Charts](https://github.com/prometheus-community/helm-charts)
- [Grafana Helm Charts](https://github.com/grafana/helm-charts)
- [MinIO Helm Chart](https://github.com/bitnami/charts/tree/master/bitnami/minio)

---

**Note** : Ce guide est fourni à titre d'exemple et peut nécessiter des ajustements en fonction de votre environnement et de vos besoins spécifiques.
