# Site Les Ateliers du 9 (lesateliersdu9.fr)

## Règles de travail (à suivre à chaque fois)

Ce dossier est modifié par plusieurs personnes : Stan d'un côté, Les Ateliers du 9 de l'autre.

1. **Avant toute modification** : lancer `git pull --ff-only` sur `main`, pour partir de la dernière version.
2. Si le pull est refusé, ou s'il reste des changements pas encore envoyés : ne rien effacer
   (pas de `reset --hard`, pas de `clean`). Montrer ces changements à la personne et lui demander quoi faire.
3. **Avant d'envoyer** : `npm run build` doit réussir.
4. **Un push sur `main` met le site en ligne** en 1 à 2 minutes. Dire en une phrase simple ce qui va changer
   et demander l'accord avant de pousser.
5. **Ne jamais forcer un push** (`--force`) : cela peut effacer le travail de l'autre. Si le push est refusé,
   refaire un pull, puis pousser.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
