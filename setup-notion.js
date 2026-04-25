const fs = require('fs');
const https = require('https');

const NOTION_API_KEY = "ntn_b49677106603LVikH5CF1T5ojX7qkGhkzYBEFXcD4DjbAf";
const PAGE_ID = "347128193fc480d0b560d7cf3e9d5416";
const NOTION_VERSION = '2022-06-28';
const CONTACTS_DB_ID = "34712819-3fc4-810c-9fcf-d86c64de3285";

async function createDatabase(title, properties) {
    return new Promise((resolve, reject) => {
        const data = JSON.stringify({
            parent: { type: 'page_id', page_id: PAGE_ID },
            title: [{ type: 'text', text: { content: title } }],
            properties: properties
        });

        const req = https.request({
            hostname: 'api.notion.com',
            path: '/v1/databases',
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${NOTION_API_KEY}`,
                'Content-Type': 'application/json',
                'Notion-Version': NOTION_VERSION
            }
        }, (res) => {
            let body = '';
            res.on('data', chunk => body += chunk);
            res.on('end', () => {
                if (res.statusCode >= 200 && res.statusCode < 300) {
                    resolve(JSON.parse(body));
                } else {
                    reject(new Error(`API Error ${res.statusCode}: ${body}`));
                }
            });
        });

        req.on('error', reject);
        req.write(data);
        req.end();
    });
}

async function run() {
    try {
        console.log("Creating Jobs Database...");
        const jobsDb = await createDatabase("Job Pipeline", {
            "Job Title": { title: {} },
            "Company": { rich_text: {} },
            "Location": { rich_text: {} },
            "Status": {
                select: {
                    options: [
                        { name: "Inbox", color: "gray" },
                        { name: "Scored", color: "blue" },
                        { name: "Applied", color: "green" },
                        { name: "Rejected", color: "red" }
                    ]
                }
            },
            "Match Score": { number: { format: "number" } },
            "Rationale": { rich_text: {} },
            "Job Link": { url: {} },
            "Cover Letter": { rich_text: {} },
            "Referred By": {
                relation: {
                    database_id: CONTACTS_DB_ID,
                    type: "single_property",
                    single_property: {}
                }
            }
        });
        console.log("Jobs DB ID:", jobsDb.id);
        
        fs.appendFileSync('.env', `NOTION_JOBS_DB_ID="${jobsDb.id}"\n`);
        console.log("Databases created successfully!");

    } catch (err) {
        console.error("Failed:", err.message);
    }
}

run();
