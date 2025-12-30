# Broken Link Checker Action

Ensure the quality of your documentation and web content by automatically detecting broken links. This GitHub Action scans your Markdown files (and others) for dead hyperlinks and reports them directly in your Pull Requests.

## Features

-   **Automatic Scanning**: Recursively checks files for broken links.
-   **Markdown Support**: Specifically designed for `.md` files but configurable for others.
-   **Detailed Reports**: Outputs a list of broken URLs and their locations.
-   **Configurable**: Ignore specific patterns or localhost URLs.

## Usage

Create a workflow file (e.g., `.github/workflows/link-check.yml`):

```yaml
name: Check Links
on: [push, pull_request]

jobs:
  link-checker:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Link Checker
        uses: ./
        with:
          path: '.'
          config: '.github/link-check-config.json'
```

## Inputs

| Input | Description | Default |
| :--- | :--- | :--- |
| `path` | Directory or file pattern to scan | `.` |
| `config` | Path to optional JSON config file | `null` |

## Contact

Developed for Anunzio International by Anzul Aqeel.
Contact +971545822608 or +971585515742.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.


---
### 🔗 Part of the "Ultimate Utility Toolkit"
This tool is part of the **[Anunzio International Utility Toolkit](https://github.com/anzulaqeel-anunzio/ultimate-utility-toolkit)**.
Check out the full collection of **180+ developer tools, scripts, and templates** in the master repository.

Developed for Anunzio International by Anzul Aqeel.
