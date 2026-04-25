<div align="center">
  <img src="assets/hero.png" alt="Job Search Agent Hero" width="100%" />
  
  # 🚀 AI-Powered Job Search Automation

  *An intelligent, automated pipeline that finds jobs, scores them against your resume, and generates custom cover letters natively in Word (.docx) format.*
</div>

## 📌 Overview

The **Job Search Agent** is a fully automated n8n workflow designed to streamline the career hunt. It periodically fetches the latest job listings, evaluates them against a custom resume framework using Large Language Models, and automatically drafts high-quality cover letters for the best matches (80%+ score).

All job opportunities and their statuses are synced directly to a Notion Database for an elegant kanban-style application tracker.

## 🏗 Architecture

```mermaid
graph TD
    A[Cron Trigger] -->|Every 24h| B(SerpAPI Job Scraper)
    B --> C{New Jobs?}
    C -- Yes --> D[LLM Resume Scorer]
    D --> E{Match > 80%?}
    E -- Yes --> F[Notion DB Sync]
    F --> G[LLM Cover Letter Gen]
    G --> H[Save .docx to Local]
    E -- No --> I[Discard]
    C -- No --> J[End]
```

## ✨ Key Features
- **Automated Scraping**: Regularly fetches new jobs tailored to specific roles (e.g., Data Analyst in Australia).
- **Intelligent Scoring**: Uses OpenAI to evaluate how well your resume fits the job description.
- **Notion Integration**: Automatically populates a beautiful Notion board with job links, salaries, and match scores.
- **Native Cover Letters**: Automatically generates `.docx` cover letters perfectly tailored to the job description and your experience.

## 🛠 Setup & Installation

1. **Prerequisites**: You must have [n8n](https://n8n.io/) installed locally or hosted.
2. **Clone the Repository**:
   ```bash
   git clone <your-repo-url>
   cd job-search-agent
   ```
3. **Environment Variables**:
   Copy the example environment file and fill in your keys:
   ```bash
   cp .env.example .env
   ```
   *(Ensure you add your OpenAI API Key, SerpAPI Key, and Notion Integration Token).*
4. **Import Workflows**:
   Open n8n and import the JSON files located in the `workflows/` directory.
5. **Activate**:
   Turn the workflows on, and watch your Notion database fill with highly-matched jobs!

## 💡 Example Output

When a job is a high match, the agent generates a custom cover letter locally:
```text
Filename: Cover_Letter_Data_Analyst_TechCorp.docx
Status: Success
Match Score: 92%
```

---

<div align="center">
  <i>Built with ❤️ by Prafful, with some assistance from Antigravity.</i>
</div>
