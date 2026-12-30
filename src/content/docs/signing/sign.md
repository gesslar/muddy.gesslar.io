---
title: Sign a Package
description: Sign the mpackage you build with an SSH key, publish your fingerprint, and say where your key is published.
---

**muddy** can sign the package it builds, so that anyone who downloads it can
check two things: that it came from you, and that nobody changed it on the way.
It signs with an SSH key, using the `ssh-keygen` that already ships with
Windows, macOS and Linux. If you push to GitHub over SSH, you have a key
already.

```shell
# Sign with a private key file
muddy --sign ~/.ssh/id_ed25519

# ...or with a public key file, when ssh-agent holds the private half
muddy --sign ~/.ssh/id_ed25519.pub
```

A signed package carries two extra files. Mudlet installs the package as usual
and takes no notice of them.

```text
MyPackage.mpackage
├── config.lua
├── MyPackage.xml
├── ...
└── META-INF/
    ├── manifest.json    the SHA-256 of every other file in the package
    └── signature.sig    your key's signature of manifest.json
```

A few things worth knowing:

- **Asking for a signature means getting one.** If the key is missing, locked
  with nobody to type the passphrase, or otherwise unusable, the build fails
  and writes no package. A release never goes out quietly unsigned.
- **Nothing signs unless you ask.** Without `--sign` the build is exactly what
  it always was, so a contributor who clones your project builds it without
  your key.
- **Watch mode does not sign.** Those builds are for your own Mudlet.
- **Unpack leaves the signature behind.** It describes the package that was
  released, and a rebuild is a different package.

## Publish your fingerprint

A signature is only useful if people know which key to expect. Print your key's
fingerprint and put it somewhere your users already trust: your README, your
website, a release page.

```shell
ssh-keygen -lf ~/.ssh/id_ed25519.pub
# 256 SHA256:Lz7OAUFOXcr3bM77ZlxiRcXyPyxzMbeqPmmTcRN7Jgk you@example (ED25519)
```

The `SHA256:...` part is the fingerprint. Whether you use one key for
everything you publish or a key for each project is up to you. The build also
prints the fingerprint of the key it signs with.

## Say where your key is published

A package holds the key that signed it, and nothing about whose key that is.
If you publish your public key at an address, you can have the package name
that address:

```shell
muddy --sign ~/.ssh/id_ed25519 --public-key-url https://example.org/keys.pub
```

The address goes into the manifest, so your signature covers it and nobody can
change it afterwards. It tells a person or a program checking the package where
to look: fetch the address, and see whether the key that signed the package is
one of the keys listed there.

- **Any `https://` address you control works.** A file on your own website, or
  a key file in a repository. A code host's page for your account, such as
  `https://github.com/<you>.keys`, works only for a key you also log in with:
  GitHub leaves keys added for signing alone off that page.
- **The file is one public key per line**, the way `ssh-keygen` writes a `.pub`
  file. Listing more than one lets you change keys: packages signed with the
  old one keep passing while it stays listed.
- **The address is a claim, and the address is what gets judged.** A forger can
  sign a package with a key of their own and name an address of their own. What
  they cannot do is put their key at yours.

[`muddy verify`](/signing/verify/) shows the address a package names, and does
not fetch it on the package's say-so. Whose key to expect is for the person
checking to say. [`muddy signer`](/signing/signer/) is the command that follows
the address, and it reports what it finds without calling the package verified.
