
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

## 시맨틱 HTML 사용 목적

시맨틱 HTML은 각 태그에 의미를 부여하여 웹페이지의
구조를 명확하게 표현하기 위해 사용했습니다.

- header: 페이지 상단 영역을 구성합니다.
- nav: 주요 메뉴와 페이지 이동 링크를 제공합니다.
- main: 페이지의 핵심 콘텐츠를 포함합니다.
- section: 소개, 기술, 프로젝트, 문의 영역을 구분합니다.
- article: 각각의 독립적인 프로젝트 카드를 구성합니다.
- footer: 저작권 및 GitHub 링크를 제공합니다.

시맨틱 태그를 사용하면 스크린리더가 페이지의 구조와
각 영역의 역할을 파악하기 쉬워져 웹 접근성이 향상됩니다.

또한 햄버거 메뉴에 aria-expanded 속성을 사용하여
메뉴의 열림과 닫힘 상태를 보조 기술에 전달합니다.

## Flexbox와 Grid 사용 이유

### Flexbox

Flexbox는 가로 또는 세로 한 방향을 기준으로
요소를 배치하는 1차원 레이아웃 방식입니다.

이 프로젝트에서는 다음 영역에 사용했습니다.

- 네비게이션 메뉴: 메뉴와 버튼을 가로로 정렬
- Hero 영역: 제목과 소개 문구를 세로로 정렬
- Skills 영역: 기술 목록을 배치하고 공간이 부족하면 줄바꿈

한 방향으로 요소를 정렬하고 간격을 조절하기
편리하기 때문에 Flexbox를 사용했습니다.

### Grid

Grid는 행과 열을 동시에 관리할 수 있는
2차원 레이아웃 방식입니다.

이 프로젝트에서는 GitHub 프로젝트 카드 목록에
Grid를 사용했습니다.

auto-fit과 minmax를 활용하여 화면 크기에 따라
프로젝트 카드의 열 개수가 자동으로 조절되도록
구현했습니다.

여러 카드를 행과 열에 맞춰 배치하고 반응형
레이아웃을 구현하기 편리하기 때문에 Grid를 사용했습니다.

## 상태 관리

중앙 STATE 객체를 사용하여 테마, 프로젝트 데이터,
로딩 상태, 오류 상태, 선택한 언어를 통합 관리합니다.

상태가 변경되면 renderProjects() 또는 applyTheme()을
호출하여 화면에 반영합니다.

## 프로젝트 필터링 및 이벤트 위임

filter()를 사용하여 선택한 언어에 해당하는
프로젝트만 화면에 표시합니다.

햄버거 메뉴와 다시 시도 버튼에는 이벤트 위임을
적용하여 불필요한 이벤트 등록을 방지했습니다.

## 개발자

- 이름: 이정빈
- GitHub: https://github.com/jbfc1028-glitch
