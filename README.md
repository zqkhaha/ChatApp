<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/temp/1

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Create a Supabase project and run the SQL in `supabase/schema.sql` in the SQL editor.
3. Create a public Storage bucket named `chat-images` for message uploads (or add authenticated upload/read policies).
4. Set `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and `VITE_SUPABASE_STORAGE_BUCKET` in [.env.local](.env.local).
5. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
6. Run the app:
   `npm run dev`
