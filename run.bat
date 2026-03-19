@echo off
chcp 65001 >nul
echo 正在启动知识库...
echo 浏览器将自动打开 http://localhost:3000
echo 按 Ctrl+C 停止服务
echo.
cd /d "%~dp0"
npm start
