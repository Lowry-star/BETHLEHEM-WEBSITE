# Deploying The Church of Pentecost — Bethlehem District Website to cPanel

This application compiles to a static HTML/CSS/JS bundle that runs directly on standard cPanel shared hosting (`public_html/`) with no Node.js server required in production.

## 1. Build the Production Bundle
Run:
```bash
npm install
npm run build
```
Vite creates the `dist/` directory containing `index.html`, bundled `assets/`, `.htaccess`, and `contact-handler.php`.

## 2. Upload to cPanel
1. Compress the **contents** inside `dist/` (not the `dist` folder itself) into a `.zip` file.
2. Log into **cPanel -> File Manager** and open `public_html/` (or a subdirectory if hosting on a sub-path).
3. Click **Upload**, select your `.zip`, and click **Extract**.
4. Ensure hidden files are visible in File Manager **Settings -> Show Hidden Files (dotfiles)** so `.htaccess` is verified in `public_html/`.

## 3. Optional Email & Giving Setup
- **Form Emails**: Edit `contact-handler.php` and set `$to` to your district email account created in cPanel **Email Accounts**, then submit form payloads to `./contact-handler.php`.
- **Online Giving**: Connect your Ghana Mobile Money (MTN MoMo / Telecel Cash) or Paystack / Hubtel merchant link in `src/components/ConnectPage.tsx`.
