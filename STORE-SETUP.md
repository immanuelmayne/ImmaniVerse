# Store setup (Google Play + Apple App Store)

The `Android app` and `iOS app` workflows turn each store step on automatically once its GitHub secrets exist.
**Never commit keys or paste them into a chat.** Add them only as repository secrets
(GitHub → this repo → Settings → Secrets and variables → Actions, or `gh secret set`).

| App | Value |
|---|---|
| Name | ImmaniVerse |
| Android package / iOS bundle ID | `io.github.immanuelmayne.immaniverse` |

## Google Play
| Secret | What it is |
|---|---|
| `ANDROID_KEYSTORE_BASE64` | Your upload keystore (`.jks`), base64-encoded |
| `ANDROID_KEYSTORE_PASSWORD` | Keystore password |
| `ANDROID_KEY_ALIAS` | Key alias inside the keystore |
| `ANDROID_KEY_PASSWORD` | Key password |
| `PLAY_SERVICE_ACCOUNT_JSON` | Google Cloud service account JSON key with release access in Play Console |

1. Create the upload keystore once and back it up somewhere safe (not in the repo):
   `keytool -genkeypair -v -keystore immaniverse-upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000`
2. Add the four `ANDROID_*` secrets. The next run produces a signed `.aab` artifact.
3. In Play Console, create the app and upload that first `.aab` by hand (Google requires this once).
4. In Google Cloud, create a service account and a JSON key. In Play Console → Users and permissions, invite the service account's email with permission to release to testing tracks.
5. Add `PLAY_SERVICE_ACCOUNT_JSON`. Every push to `main` then uploads a draft release to Internal testing.

## Apple App Store
| Secret | What it is |
|---|---|
| `APPLE_TEAM_ID` | 10-character Team ID (developer.apple.com → Membership details) |
| `ASC_KEY_ID` | App Store Connect API key ID |
| `ASC_ISSUER_ID` | App Store Connect API issuer ID |
| `ASC_KEY_P8_BASE64` | The downloaded `AuthKey_<KEYID>.p8`, base64-encoded |

1. developer.apple.com → Identifiers: register the bundle ID above.
2. App Store Connect → Apps → New App, using that bundle ID.
3. App Store Connect → Users and Access → Integrations → App Store Connect API → Team Keys: create a key with the **Admin** role (cloud signing needs it to create certificates). Download the `.p8` (only possible once) and note the Key ID and Issuer ID.
4. Add the four secrets. Every push to `main` then archives, signs and uploads a build to TestFlight.

PowerShell, base64-encoding a file straight into a secret:
```
[Convert]::ToBase64String([IO.File]::ReadAllBytes("AuthKey_ABC123.p8")) | gh secret set ASC_KEY_P8_BASE64 --repo immanuelmayne/ImmaniVerse
```
