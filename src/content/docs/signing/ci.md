---
title: Sign in CI
description: Sign a release build on GitHub Actions with a key stored as a secret.
---

Store a private key with no passphrase as a secret, write it to a file that
only the job can read, and point `--sign` at it. On GitHub Actions:

```yaml
- name: Build and sign the package
  env:
    SIGNING_KEY: ${{ secrets.SIGNING_KEY }}
  run: |
    umask 077
    printf '%s\n' "$SIGNING_KEY" > "$RUNNER_TEMP/signing-key"
    npx --yes @gesslar/muddy --sign "$RUNNER_TEMP/signing-key"
    rm "$RUNNER_TEMP/signing-key"
```

Consider a key made only for signing releases, so the one in CI is not also the
one that logs into your servers:

```shell
ssh-keygen -t ed25519 -N "" -C "" -f release-signing-key
```
