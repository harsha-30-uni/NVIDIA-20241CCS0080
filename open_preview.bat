@echo off
echo Opening BoxOffice India Preview in Google Chrome...
start chrome "C:\Users\Student\.gemini\antigravity\scratch\box-office-india\preview.html"
if %errorlevel% neq 0 (
    echo Opening in default browser instead...
    start "" "C:\Users\Student\.gemini\antigravity\scratch\box-office-india\preview.html"
)
