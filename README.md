# Site Web Officiel — CONMIX SARL & Conmixture

Site vitrine statique moderne (HTML5 / CSS3 / JavaScript Vanilla, zéro dépendance backend), aligné sur la **Plaquette Métier CONMIX 2026** et intégrant l'univers **Conmixture**.

## Structure du dossier

```text
conmix-website/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   ├── images/        # Photos officielles optimisées + logo + QR GPS
│   └── docs/          # Plaquette_Metier_CONMIX.pdf
├── robots.txt
├── sitemap.xml
└── README.md
```

## Déploiement rapide sur `www.conmix-sarl.com`

### Option 1 : Hébergement classique (cPanel / LWS / OVH / Hostinger)
1. Connectez-vous à votre **cPanel** → **Gestionnaire de fichiers** → dossier `public_html/`.
2. Téléversez l'archive `.zip` du site et cliquez sur **Extraire**.
3. Vérifiez que `index.html`, `css/`, `js/` et `assets/` se trouvent bien à la racine de `public_html/`.
4. Activez le certificat SSL (HTTPS / Let's Encrypt) dans cPanel.

### Option 2 : Netlify ou Vercel (gratuit & ultra-rapide)
1. Glissez-déposez le dossier `conmix-website/` sur [Netlify Drop](https://app.netlify.com/drop) ou importez-le depuis un dépôt GitHub sur Vercel.
2. Connectez votre nom de domaine `www.conmix-sarl.com` dans les réglages DNS.

## Personnalisation ultérieure
- **Liens Facebook exacts** : dans `index.html`, remplacez l'URL `https://www.facebook.com/search/top?q=CONMIX%20SARL` par l'URL directe de votre page Facebook CONMIX SARL (et vérifiez `https://m.me/Conmixture`).
- **Projets & études de cas** : modifiez l'objet `CASE_STUDIES` dans `js/main.js`.
- **Plaquette PDF** : remplacez simplement `assets/docs/Plaquette_Metier_CONMIX.pdf` en gardant le même nom de fichier.
