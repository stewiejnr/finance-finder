# Finance Finder

A lightweight, mobile-first starting point for Jamaican businesses exploring Development Bank of Jamaica (DBJ) financing. Open `index.html` in a browser, or serve this folder with `python3 -m http.server 8000`.

The finder runs entirely in the browser; it does not save or submit answers. Suggestions use the selected sector, purpose and amount. Collateral guidance is informational, not an eligibility decision. Results link to DBJ for current programme details, approved financial institutions and next steps.

Programme descriptions and advertised limits are based on the [DBJ homepage](https://dbankjm.com/), [DBJ loans page](https://dbankjm.com/loans/) and [M5 Energy Loan page](https://dbankjm.com/dbj-energy-loan/). Verify these sources regularly: programme terms and availability may change. The tool is independent and is not affiliated with DBJ.

## Deployment

The GitHub Actions workflow deploys the three static application files to `/var/www/html/finance-finder` over SSH on pushes to `main`. It can also be started manually from the Actions tab. It follows the SCP deployment used by `entrarit-web`; no build or Node.js installation is needed.

Configure these Actions secrets in this repository (secrets in another repository are not shared automatically):

- `SSH_HOST`: the deployment server hostname or IP address.
- `SSH_USERNAME`: the SSH account with permission to write to `/var/www/html/finance-finder`.
- `SSH_KEY`: the account's private SSH key.
- `SSH_PORT`: optional SSH port; defaults to 22.

Create the destination directory and give the SSH account write access before deploying. Configure the web server to serve that directory; the application uses relative asset paths and can be served under `/finance-finder/`. The deployment overwrites the three application files but does not remove other files in the destination.
