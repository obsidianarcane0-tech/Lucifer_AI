LUCIFER AI V2 — OpenAI-connected Netlify project

IMPORTANT
- This is source code, not a compiled Android APK.
- OpenAI API usage is billed separately from ChatGPT. Check API billing/credits and set a spending limit.
- Never paste your API key into app.js, index.html, chat messages, screenshots, or a public Git repository.
- The key is read only by the Netlify serverless function from the OPENAI_API_KEY environment variable.

SETUP
1. Create an OpenAI API key at https://platform.openai.com/api-keys. Save it privately; the full key is shown only once.
2. In Netlify, open your LUCIFER site.
3. Go to Site configuration (or Project configuration) > Environment variables.
4. Add variable:
   Key: OPENAI_API_KEY
   Value: paste your secret key
5. Save. Trigger a new deploy so the function receives the variable.
6. Deploy this entire project folder as a Netlify site (the folder must contain index.html, netlify.toml, and netlify/functions/chat.js). Do not upload only index.html.
7. Open the deployed site and ask a question in the text box or supported voice input.

IF YOU USED NETLIFY DROP
For serverless functions, deploy the full project using Netlify CLI or connect a Git repository. The simplest reliable route is to upload this project to a GitHub repository, then in Netlify choose Add new project > Import an existing project, connect the repository, and deploy. Configure OPENAI_API_KEY in Netlify environment variables and redeploy.

SAFETY
- Do not share the API key with anyone, including ChatGPT.
- If the key is exposed, revoke it and create a new one.
- Enable usage alerts/spend limits in the OpenAI platform.
