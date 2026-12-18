# Retry Delay Budget

Calculate capped exponential retry delays and the total retry window.

![Sample run from Retry Delay Budget](docs/demo.webp)

## Run

Install Node.js 22 or newer. Run these commands from the repository root.

```sh
node app.mjs sample.json
```

Replace `sample.json` with a JSON file following the same structure. The app prints a JSON report to standard output.

retries counts additional attempts after the first. Each delay grows by factor up to capMs. attemptMs is an upper bound per attempt. The schedule omits jitter and service-side rate limits.

## Verify

Run `python check.py` with Python 3.11 or newer after the build step when applicable. The check verifies the bundled scenario and confirms that an invalid input returns an error.

## Report field `attemptStartsMs`

Show the elapsed start time of every attempt including the first, assuming each consumes its full budget. JSON input supports UTF-8 with or without a byte order mark.
