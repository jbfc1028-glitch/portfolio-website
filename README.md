
# My Portfolio Website

## 프로젝트 소개

HTML, CSS, JavaScript를 사용하여 제작한 개인 포트폴리오 웹사이트입니다.
PC와 모바일 환경에서 사용할 수 있도록 반응형 웹으로 제작했습니다.

## 배포 주소

https://jbfc1028-glitch.github.io/portfolio-website/

## 사용 기술

- HTML5
- CSS3
- JavaScript
- Git / GitHub
- GitHub REST API
- GitHub Pages

## 주요 기능

- 시맨틱 HTML 구조
- 반응형 웹 디자인
- Flexbox 및 Grid 레이아웃
- 모바일 햄버거 메뉴
- 부드러운 스크롤 이동
- 스크롤에 따른 헤더 스타일 변경
- 맨 위로 이동하는 버튼
- 다크 모드 및 localStorage를 활용한 설정 저장
- IntersectionObserver를 활용한 스크롤 애니메이션
- 문의 폼 유효성 검사
- GitHub API를 활용한 프로젝트 목록 표시
- API 로딩, 오류, 재시도 및 빈 상태 처리

## 반응형 디자인 기준

- 모바일: 768px 미만
- 태블릿: 768px 이상
- 데스크톱: 1024px 이상

Mobile First 방식으로 구현했습니다.

## 스크롤 기능 설정

- 헤더 스타일 변경: 60px 이상
- 맨 위로 이동 버튼 표시: 300px 이상
- IntersectionObserver threshold: 0.2
- 애니메이션 시간: 0.6초

## 실행 방법

1. 저장소를 clone 합니다.
2. VS Code에서 프로젝트 폴더를 엽니다.
3. index.html을 브라우저 또는 Live Server로 실행합니다.

## 실행 화면

### 데스크톱

![Desktop](images/desktop.png)

### 모바일

![Mobile](images/mobile.png)

### 다크 모드

![Dark Mode](images/dark-mode.png)

## 참고 사항

- 외부 프레임워크 없이 순수 HTML, CSS, JavaScript로 구현했습니다.
- 문의 폼은 입력값 검증 기능이며 실제 이메일은 전송되지 않습니다.
- GitHub API를 통해 공개 저장소 정보를 가져옵니다.

## 개발자

- 이름: 이정빈
- GitHub: https://github.com/jbfc1028-glitch
