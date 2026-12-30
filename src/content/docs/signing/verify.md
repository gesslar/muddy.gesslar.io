---
title: Verify a Package
description: Check a signed mpackage's signature, its contents, and who signed it.
---

```shell
muddy verify MyPackage.mpackage --fingerprint SHA256:Lz7OAUFOXcr3bM77ZlxiRcXyPyxzMbeqPmmTcRN7Jgk
```

`verify` passes, and exits with `0`, only when all of these hold:

1. The signature matches the manifest.
2. Every file the manifest lists is there, with the same content.
3. The package holds no file the manifest does not list.
4. The key that signed it has the fingerprint you gave.

The fourth is the one that matters most. Anyone can sign a package with a key
of their own, and it will pass the first three. So without `--fingerprint`,
`verify` tells you which key signed the package and that its files are intact,
and then fails, because nobody has said whose key to expect. Get the
fingerprint from the publisher, and not from the package.

## Name an address instead

If the publisher lists their public keys at an address, you can name the
address instead of a fingerprint:

```shell
muddy verify MyPackage.mpackage --public-key-url https://example.org/keys.pub
```

`verify` fetches that page and passes the package only when the key that signed
it is one of the keys listed there. The address must be `https://`, and so must
every address it redirects through. Like the fingerprint, it has to come from
you: an address you recognise as the publisher's. Given both options, both must
hold.

When you have nothing to go on but the package, use
[`muddy signer`](/signing/signer/).

## Check one without muddy

The signature is a plain OpenSSH signature, so `ssh-keygen` can check it and
show the key that made it. Comparing the files against the manifest is the part
`muddy verify` adds.

```shell
unzip -q MyPackage.mpackage -d pkg && cd pkg
ssh-keygen -Y check-novalidate -n mpackage -s META-INF/signature.sig < META-INF/manifest.json
# Good "mpackage" signature with ED25519 key SHA256:Lz7OAUFO...
```
