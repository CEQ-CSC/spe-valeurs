# CEQ — Outil d'évaluation de la valeur
## Science participative de l'eau — Collectif Eau Québec

Outil bilingue (FR/EN) d'évaluation de la valeur globale des projets de science participative de l'eau, développé pour le **Collectif Eau Québec (G3E-EWAG)**.

---

## Fonctionnalités

- **7 étapes** de saisie guidée (Profil, Portée, Données, Engagement, Impacts, Valeur économique, Résultats)
- **Score qualitatif** sur 100 (5 dimensions pondérées)
- **Valeur économique** calculée selon la méthodologie Water Rangers / SROI :
  - Valeur du bénévolat
  - Valeur de remplacement des données
  - Coûts évités
  - Services écosystémiques
  - Formation / renforcement des capacités
- **ROI & SROI** (retour sur investissement social)
- **Swing weighting** (pondération MCDA inspirée de Water Rangers)
- **Recommandations** automatiques personnalisées
- **Bilingue** FR/EN instantané sans perte de données
- **Graphiques interactifs** (radar + barres Chart.js)

---

## Déploiement Vercel

### 1. Prérequis
- Node.js ≥ 18
- Compte [Vercel](https://vercel.com) lié à GitHub

### 2. Installation locale
```bash
npm install
npm run dev
# → http://localhost:3000
```

### 3. Déploiement sur Vercel

**Option A — Via Vercel CLI**
```bash
npm install -g vercel
vercel login
vercel --prod
```

**Option B — Via GitHub (recommandé)**
1. Pousser ce dossier sur un repo GitHub
2. Aller sur [vercel.com/new](https://vercel.com/new)
3. Importer le repo
4. Vercel détecte automatiquement Next.js
5. Cliquer **Deploy**

Les paramètres `vercel.json` sont déjà configurés.

---

## Structure du projet

```
ceq-valeur/
├── src/
│   ├── pages/
│   │   ├── index.jsx          ← Page principale (orchestrateur)
│   │   └── _app.jsx           ← App wrapper Next.js
│   ├── components/
│   │   ├── ui.jsx             ← Composants UI réutilisables
│   │   ├── Steps.jsx          ← Étapes 1-5
│   │   ├── StepEconomic.jsx   ← Étape 6 (valeur économique)
│   │   └── StepResults.jsx    ← Étape 7 (résultats complets)
│   ├── lib/
│   │   ├── translations.js    ← Contenu bilingue FR/EN
│   │   ├── scoring.js         ← Moteur de calcul (qualitatif + économique)
│   │   └── defaultData.js     ← Valeurs par défaut
│   └── styles/
│       └── globals.css        ← Styles CEQ (identité visuelle)
├── public/                    ← Assets statiques (favicon, images)
├── package.json
├── next.config.js
├── vercel.json
└── README.md
```

---

## Méthodologie

### Score qualitatif (sur 100)
| Dimension | Poids max |
|---|---|
| Qualité scientifique | 25 pts |
| Mobilisation citoyenne | 25 pts |
| Impacts & influence | 25 pts |
| Portée territoriale | 15 pts |
| Transparence des données | 10 pts |

### Valeur économique (SROI — Water Rangers)
Inspirée de la [boîte à outils Water Rangers](https://businesscase.waterrangers.com/) :
- **Valeur bénévolat** = Heures × Taux horaire de remplacement
- **Valeur données** = Observations × Coût professionnel équivalent
- **Coûts évités** = Traitement eau + Santé publique + Surveillance gouvernementale
- **Services écosystémiques** = Valeur documentée
- **Formation** = Coût équivalent de formation professionnelle
- **ROI** = (Bénéfices − Investissement) / Investissement × 100
- **SROI** = Bénéfices totaux / Investissement

### Swing weighting (MCDA)
Méthode de pondération multi-critères permettant aux parties prenantes d'attribuer une importance relative à chaque catégorie de bénéfice, sur une échelle 0–100.

---

## Contact
**Collectif Eau Québec / G3E-EWAG**  
collectif@g3e-ewag.ca  
https://www.g3e-ewag.ca/collectif-eau-quebec/
