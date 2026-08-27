# Railway deployment

This repository is deployed as two Railway services:

- `writtes-api`: root directory `server`, using `server/Dockerfile`
- `writtes-web`: root directory `client`, using `client/Dockerfile`

## Deploy the API

1. Create a Railway project and deploy this repository as a service.
2. Set the service root directory to `/server`.
3. Add all required server variables from the list below. Do not commit their values.
4. Generate a Railway domain temporarily and check `https://<api-domain>/health`.

Required server variables:

```text
MONGO_DB_URL
ACCESS_TOKEN_SECRET
ACCESS_TOKEN_EXPIRY
REFRESH_TOKEN_SECRET
REFRESH_TOKEN_EXPIRY
VERIFICATION_TOKEN_SECRET
VERIFICATION_TOKEN_EXPIRY
GOOGLE_AUTH_CLIENT_ID
GOOGLE_AUTH_CLIENT_SECRET
IMAGEKIT_PRIVATE_API_KEY
IMAGEKIT_PUBLIC_API_KEY
IMAGEKIT_URL_END_POINT
RESEND_VERIFICATION_MAIL_API_KEY
CLIENT_ORIGIN
```

Railway supplies `PORT` automatically. The API listens on it and on `0.0.0.0`.

## Deploy the web app

1. Add a second service from the same repository.
2. Set its root directory to `/client`.
3. Set these variables before deploying, using the API's public HTTPS domain:

```text
VITE_USERS_API_BASE_URL=https://api.example.com/v1/users
VITE_POSTS_API_BASE_URL=https://api.example.com/v1/posts
VITE_GOOGLE_AUTH_CLIENT_ID=<same client ID used by the API>
```

These `VITE_*` values are embedded during the client image build, so redeploy the web service after changing them.

## Custom domains

Use the same parent domain for both services so secure `SameSite=Strict` authentication cookies work across the web and API subdomains:

- Web service: `writtes.com` (and optionally `www.writtes.com`)
- API service: `api.writtes.com`

For each Railway service, open **Settings > Networking > Custom Domains > Add Custom Domain**. Enter the domain and copy the DNS record Railway shows. At your domain registrar, add that record exactly, remove conflicting records, and wait for DNS propagation. Railway will mark the domain verified and provision HTTPS automatically.

After the web domain is verified, set the API service variable to:

```text
CLIENT_ORIGIN=https://writtes.com
```

If `www.writtes.com` is also used to open the app, include both origins comma-separated. Update the client API variables to `https://api.writtes.com/v1/users` and `https://api.writtes.com/v1/posts`, then redeploy the web service.

Finally, add the production web origin and API callback URL to Google OAuth's authorized JavaScript origins/redirect settings, and test registration, login, logout, image upload, and a page refresh.
