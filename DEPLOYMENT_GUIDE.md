# HostPinnacle Deployment Guide for CTK Website

This guide explains how to deploy your Django + React application to HostPinnacle's cPanel using the "Setup Python App" tool.

> **Important**: You do NOT need to run Node.js or `npm` on the server. The frontend has been pre-built into static files that Django will serve directly.

---

## 1. Prepare Environment

1.  Log in to your **cPanel**.
2.  Go to **File Manager**.
3.  If you have existing files in your domain's folder (e.g., `public_html`), back them up and delete them to avoid conflicts.
    *   *Note: If you are deploying to a subdomain, create a new folder for it.*

## 2. Create Python Application

1.  Go to the **Software** section in cPanel and click **Setup Python App**.
2.  Click **Create Application**.
3.  **Python Version**: Select **3.9** or **3.10** (recommended).
4.  **Application Root**: Type `ctk_app`.
    *   *This is the folder where your code will live.*
5.  **Application URL**: Select your domain (e.g., `ctk.com`).
6.  **Startup File**: Leave blank (it will auto-detect `passenger_wsgi.py`).
7.  **Application Entry Point**: Leave blank.
8.  **Passenger Log File**: `passenger.log` (optional).
9.  Click **CREATE**.

## 3. Upload Code

1.  Go back to **File Manager**.
2.  Phone the folder `ctk_app` (or whatever you named the Application Root).
3.  **Upload** the `project_deploy.zip` file provided.
4.  **Extract** the zip file inside `ctk_app`.
5.  **Verify Structure**:
    Inside `ctk_app`, you should see:
    *   `passenger_wsgi.py` (File)
    *   `requirements.txt` (File)
    *   `backend/` (Folder)
    *   `frontend/` (Folder)
    *   ...other files...

    *If `passenger_wsgi.py` is inside `backend/`, MOVE it to the main `ctk_app` folder.*

## 4. Install Dependencies

1.  Return to **Setup Python App** in cPanel.
2.  Click the **Edit** (pencil) icon next to your app.
3.  Scroll down to **Configuration files**.
4.  Type `backend/requirements.txt` (or just `requirements.txt` if you moved it) and click **Add**.
    *   *Note: My zip has `requirements.txt` inside `backend/`.*
5.  Click **Run Pip Install**.
    *   Wait for it to complete. Returns "Module installed successfully".

## 5. Configure Environment

Scroll to **Environment variables** section and add:

| Name | Value |
|------|-------|
| `SECRET_KEY` | `django-insecure-prod-key-change-me` (Use a random long string) |
| `DEBUG` | `False` |
| `ALLOWED_HOSTS` | `yourdomain.com,www.yourdomain.com` |
| `CORS_ALLOWED_ORIGINS` | `https://yourdomain.com,https://www.yourdomain.com` |
| `DATABASE_URL` | *Optional: Use standard SQLite default, or provide MySQL URL* |
| `NODE_ENV` | `production` |
| `CLOUDINARY_CLOUD_NAME` | Your Cloudinary cloud name (or use default) |
| `CLOUDINARY_API_KEY` | Your Cloudinary API key (or use default) |
| `CLOUDINARY_API_SECRET` | Your Cloudinary API secret (or use default) |

## 6. Finish

1.  Scroll to the top and click **RESTART**.
2.  Visit your website URL.

---

## Troubleshooting

-   **500 Internal Server Error**: Check `passenger.log` in File Manager.
-   **Static Files Missing (CSS/JS)**:
    -   Django handles this with `whitenoise`. ensured strictly that `DEBUG = False` is set.
-   **Database**:
    -   Default uses `sqlite3`. Ensure the `db.sqlite3` file in `backend/` has **Write Permissions** (chmod 664 or 666).
