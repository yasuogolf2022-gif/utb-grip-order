@echo off
cd /d "%~dp0"
echo UTB order system is starting...
echo.
echo Customer page:
echo http://localhost:4321/
echo.
echo Staff admin page:
echo http://localhost:4321/admin.html
echo.
echo Keep this window open while using the system.
echo To stop, press Ctrl + C, then press Y.
echo.
"C:\Users\PC_User\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" ".\server.js"
echo.
echo The system stopped. Press any key to close this window.
pause > nul
