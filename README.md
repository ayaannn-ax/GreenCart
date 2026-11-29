# GreenCart

GreenCart is a full-stack grocery e-commerce project.

- `client/`: React and Vite frontend
- `server/`: Express and MongoDB backend

Create local `.env` files in `client/` and `server/`; environment files are intentionally ignored by Git.

## Deploy

The repository includes a Render Blueprint (`render.yaml`) for the Express API and Vercel configuration in `client/` for the frontend.

1. In Render, create a Blueprint from this repository and provide the requested backend secrets. Use a MongoDB Atlas URI for `MONGODB_URI`. After deploying the frontend, set `CLIENT_URLS` to its exact HTTPS origin; for multiple origins, separate them with commas.
2. In Vercel, import this repository and set the project root to `client`. Set `VITE_BACKEND_URL` to the Render service URL (for example, `https://greencart-api.onrender.com`) and `VITE_CURRENCY` to the desired currency symbol.
3. Configure the Stripe webhook endpoint as `https://<render-service-domain>/stripe` if using Stripe webhooks.

Redeploy after changing environment variables. Never commit `.env` files or paste secrets into source control.
