@REM echo step 1: docker stop
@REM docker stop blog-admin-web
@REM
@REM echo step 2: docker remove
@REM docker rm blog-admin-web
@REM
@REM echo step 3: docker image remove
@REM docker rmi blog-admin-web
@REM
@REM echo step 4: docker image create
@REM docker build -t blog-admin-web .
@REM
@REM echo step 5: docker run
@REM docker run -d -p 21020:80 --name blog-admin-web blog-admin-web

@echo off
chcp 65001 >nul

echo step 1: docker stop
docker stop blog-admin-web 2>nul
if %ERRORLEVEL% neq 0 (
    echo blog-admin-web 컨테이너가 존재하지 않거나 이미 중지되었습니다.
)

echo step 2: docker remove
docker rm blog-admin-web 2>nul
if %ERRORLEVEL% neq 0 (
    echo blog-admin-web 컨테이너가 이미 제거되었거나 존재하지 않습니다.
)

echo step 3: docker image remove
docker rmi blog-admin-web 2>nul
if %ERRORLEVEL% neq 0 (
    echo blog-admin-web 이미지를 찾을 수 없거나 이미 삭제되었습니다.
)

echo step 4: docker-compose up --build -d
docker-compose up --build -d
