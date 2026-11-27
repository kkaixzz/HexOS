# Security policy

Thank you for helping keep HexOS and its users safe.

## Supported versions

| Version | Supported |
| --- | --- |
| `main` and the latest release (0.1.x) | Yes |
| Anything older | No |

The live app at [os.hexos.rf.gd](https://os.hexos.rf.gd/) always runs the latest published build.

## Reporting a vulnerability

**Please do not open a public issue, discussion or pull request for a security problem.**

Use GitHub's private vulnerability reporting:

1. Go to the [Security tab](https://github.com/kkaixzz/HexOS/security) of this repository.
2. Choose **Report a vulnerability**, or open [the report form](https://github.com/kkaixzz/HexOS/security/advisories/new) directly.
3. Describe the problem as clearly as you can.

If the form is not available to you, open a public issue that says only that you need to report a security problem privately. **Do not include any details.** The maintainer will arrange a private way to continue.

### What to include

- What is affected: the starter browser in this repository, the live app, or the documentation
- Steps to reproduce, or a proof of concept
- The impact you think it has
- Browser and operating system, if relevant
- Whether you want to be credited

### What not to include

- Real passwords, keys, tokens or personal data belonging to other people
- Access to, or data from, accounts that are not yours

## What to expect

This is a small project run by one maintainer, so these are goals and not guarantees:

| Step | Target |
| --- | --- |
| Acknowledge your report | Within 7 days |
| First assessment | Within 14 days |
| Fix or mitigation plan | Shared once the issue is confirmed |
| Public disclosure | After a fix is available, coordinated with you |

## Scope

In scope:

- Code in this repository (`index.html`, `src/`)
- The live app at os.hexos.rf.gd, within the rules below

Out of scope:

- Sites that cannot be embedded in the starter browser. This is a known limitation, see [#1](https://github.com/kkaixzz/HexOS/issues/1)
- Problems in third-party websites opened inside the starter browser
- Denial-of-service testing, spam, or social engineering of members or staff
- Reports that only describe missing best-practice headers with no demonstrated impact

## Safe harbour

If you act in good faith, do not access or change other people's data, do not disrupt the service, and give us a reasonable time to fix the issue before sharing it, we will not take action against you for your research.

## Good practice for contributors

- Never commit secrets. Secret scanning and push protection are enabled for this repository.
- Dependency alerts and automated security updates are enabled, and Dependabot checks for updates weekly.
- Build page content with `textContent`, not `innerHTML`.
