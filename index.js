// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel

/*
 * Developed for Anunzio International by Anzul Aqeel
 * Contact +971545822608 or +971585515742
 */

const core = require('@actions/core');
const markdownLinkCheck = require('markdown-link-check');
const glob = require('glob');
const fs = require('fs');
const path = require('path');

async function run() {
    try {
        const searchPath = core.getInput('path') || '.';
        const configPath = core.getInput('config');
        let config = {};

        if (configPath && fs.existsSync(configPath)) {
            config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
        }

        console.log(`Scanning for markdown files in: ${searchPath}`);

        glob(`${searchPath}/**/*.md`, { ignore: 'node_modules/**' }, (err, files) => {
            if (err) {
                core.setFailed(err.message);
                return;
            }

            console.log(`Found ${files.length} markdown files.`);

            let brokenLinksFound = false;
            let filesProcessed = 0;

            if (files.length === 0) {
                console.log("No markdown files found to check.");
                return;
            }

            files.forEach((file) => {
                const fileContent = fs.readFileSync(file, 'utf8');
                markdownLinkCheck(fileContent, { baseUrl: 'file://' + path.resolve(path.dirname(file)), ...config }, (err, results) => {
                    if (err) {
                        console.error(`Error checking file ${file}:`, err);
                        return;
                    }

                    console.log(`Checking ${file}...`);

                    results.forEach((result) => {
                        if (result.status === 'dead') {
                            console.error(`[BROKEN] ${result.link} in ${file}`);
                            core.error(`Broken link found: ${result.link} in ${file}`);
                            brokenLinksFound = true;
                        } else if (result.status === 'error') { // Some might return error status
                            console.warn(`[WARNING] Could not check ${result.link} in ${file}`);
                        }
                    });

                    filesProcessed++;
                    if (filesProcessed === files.length) {
                        if (brokenLinksFound) {
                            core.setFailed("Broken links were found!");
                        } else {
                            console.log("No broken links found.");
                        }
                    }
                });
            });
        });

    } catch (error) {
        core.setFailed(error.message);
    }
}

run();

// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel
