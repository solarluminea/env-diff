# @solarluminea/env-diff

CLI to diff `.env` files — instantly find missing or empty variables between environments.

## Install

```bash
npm install -g @solarluminea/env-diff
```

## Usage

```bash
env-diff .env .env.example
```

**Output:**
```
⚠  Only in .env:
   - DATABASE_URL

⚠  Only in .env.example:
   - STRIPE_KEY

○  Empty in .env (set in .env.example):
   - REDIS_URL
```

Exits with code `1` if missing variables are found — perfect for CI pipelines:

```yaml
- name: Validate env
  run: env-diff .env.example .env.production
```

## Programmatic use

```js
const { diff } = require('@solarluminea/env-diff');
const result = diff('.env', '.env.example');
// { onlyInA: [...], onlyInB: [...], emptyInA: [...], emptyInB: [...] }
```

## License

MIT
