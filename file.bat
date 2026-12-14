@echo off

if not exist ".git" (
    echo not initialized
    echo.
) else (
    echo already initialized
    echo.
)

pause