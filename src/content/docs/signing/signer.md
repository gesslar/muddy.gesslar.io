---
title: See Who Signed a Package
description: Report which key signed an mpackage, and whether that key is published where the package says.
---

[`verify`](/signing/verify/) needs you to say whose key to expect. When you
have nothing to go on but the package, `signer` reports what the package says
of itself, and tests it:

```shell
muddy signer MyPackage.mpackage
# Signed by the key SHA256:Lz7OAUFOXcr3bM77ZlxiRcXyPyxzMbeqPmmTcRN7Jgk (ssh-ed25519)
# The signature matches the manifest.
# All 5 files match the manifest.
# The package says that key is published at https://example.org/keys.pub
# That address lists the key.
# MyPackage.mpackage was signed by whoever publishes at example.org. Whether
# that is the publisher you expect is yours to judge.
```

It fetches the address the package names and looks for the signing key there.
A forger can sign a package and name an address, but only an address of their
own, so the name in the last line is the thing to read. `signer` never calls a
package verified. It exits with `0` when the package is intact and its key is
where it says, or when the package names no address at all.

## JSON output

For a script, `--json` prints the same findings and nothing else:

```shell
muddy signer MyPackage.mpackage --json
```

```json
{
  "file": "MyPackage.mpackage",
  "signed": true,
  "intact": true,
  "fingerprint": "SHA256:Lz7OAUFOXcr3bM77ZlxiRcXyPyxzMbeqPmmTcRN7Jgk",
  "keyType": "ssh-ed25519",
  "publicKeyUrl": "https://example.org/keys.pub",
  "publicKeyHost": "example.org",
  "listed": true,
  "listedFingerprints": ["SHA256:Lz7OAUFOXcr3bM77ZlxiRcXyPyxzMbeqPmmTcRN7Jgk"],
  "errorMessage": null
}
```

`errorMessage` is `null` exactly when the command exits with `0`. Otherwise it
says in a sentence what is wrong, such as "The address the package names could
not be read. The server answered 404." A `null` anywhere else means muddy could
not find out. `listed` is `null` when the package names no address or the
address could not be read, and `signed` and `intact` are `null` when the file
could not be read as a package at all.

:::caution
A script that reads `publicKeyUrl` here and hands it straight back to `verify`
has checked nothing, since a forger's package names the forger's address.
Compare it with an address you already trust.
:::
