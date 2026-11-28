# EU VAT & LEI Validator: code examples

> **Two ways to get the data**
> - **Use it in code or automations:** run the Apify Actors from [kyb-api-toolkit on Apify](https://apify.com/kyb-api-toolkit). You pay per result.
> - **Just want the file:** the UK new-company list is a ready CSV/Excel download, $19: [buy it](https://excel1min.gumroad.com/l/uk-companies-list). A free 50-company sample is [here](https://excel1min.gumroad.com/l/uk-companies-sample) (Gumroad asks for an email).
>
> Pick the Actor if you need fresh or repeated runs. Pick the file if you want it once, right now.

Validate EU VAT numbers live against the European Commission VIES registry, and validate or search LEI codes via GLEIF.

**Subscribe on RapidAPI (free plan: 100 requests/month): https://rapidapi.com/ahmedsaidmorsy206/api/eu-vat-and-lei-validator**

## Quick start

1. Open the link above and subscribe to the BASIC (free) plan.
2. Copy your key from the RapidAPI Endpoints tab and export it:

```bash
export RAPIDAPI_KEY="your-key-here"
```

3. Run an example:

```bash
# Python
pip install -r requirements.txt
python example.py

# JavaScript (Node 18+)
node example.mjs
```

Every request sends two headers: `x-rapidapi-host: eu-vat-and-lei-validator.p.rapidapi.com` and `x-rapidapi-key: <your key>`.

## Endpoints

Base URL: `https://eu-vat-and-lei-validator.p.rapidapi.com`

| Endpoint | Purpose |
|---|---|
| `GET /vat/validate?number=FR40303265045` | Validate one VAT number (country prefix required). |
| `POST /vat/batch` | Up to 20 VAT numbers. Body: `{"numbers": [...]}` |
| `GET /lei/validate?lei=...` | Validate a 20-character LEI and return entity details. |
| `GET /lei/search?q=...&limit=...&country=DE` | Search LEI records by name. |
| `POST /lei/batch` | Up to 20 LEI codes. Body: `{"leis": [...]}` |

## Postman

Import [`vat.postman_collection.json`](vat.postman_collection.json) into Postman, set the `RAPIDAPI_KEY` collection variable, and send the requests.

## Plans

| Plan | Price | Requests / month |
|---|---|---|
| BASIC | Free | 100 |
| PRO | $9.99 | 2,500 |
| ULTRA | $29 | 15,000 |
| MEGA | $79 | 75,000 |

All plans have a hard limit. Current plans and prices are on the [RapidAPI listing](https://rapidapi.com/ahmedsaidmorsy206/api/eu-vat-and-lei-validator).

## Notes

VAT results come live from VIES. If a member state service is down, the response reports it in a status field instead of an HTTP error.

## KYB & Compliance bundle

These three APIs work well together:

- [Sanctions Screening API](https://rapidapi.com/ahmedsaidmorsy206/api/sanctions-screening-api4)
- [UK Company KYB API](https://rapidapi.com/ahmedsaidmorsy206/api/uk-company-kyb-api)

## License

MIT
