Multilingual Text Translation and Summarization System

A web app that allows users to translate text between multiple languages using a local LibreTranslate server and summarize text using Hugging Face's sshleifer/distilbart-cnn-12-6.

Features

Translate text offline via LibreTranslate
Summarize long text with DistilBART
Upload txt files or enter text directly
Option to translate, summarize, or both

Tech Stack:

Frontend: React + Vite
Backend: Python, Streamlit, Flask
Translation: LibreTranslate (local)
Summarization: sshleifer/distilbart-cnn-12-6
Libraries: torch, sentencepiece, nltk, PyPDF2, python-docx, rouge-score

Setup
Clone repo & create virtual environment

git clone <repo-url>
cd <repo-folder>
python -m venv .venv
source .venv/Scripts/activate  # Windows
pip install -r requirements.txt


Download summarization model locally
python predownload_models.py

Run LibreTranslate locally via Docker
docker run -p 5000:5000 libretranslate/libretranslate

Run backend & frontend

streamlit run app_streamlit.py
npm install
npm run dev

Usage
Enter text or upload document
Select Translate / Summarize / Both
Click Run for output