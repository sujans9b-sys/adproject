@echo off
echo ==============================================
echo  Starting School System Backend (Spring Boot)
echo ==============================================
cd /d "%~dp0backend"
mvn spring-boot:run
pause