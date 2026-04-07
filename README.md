# meercatch-new

사용자 화면을 구성한 React 기반 프로젝트입니다.

## 목차

- assets
- components
- dist
- guide (클로드 프롬포트 요청 md)
- layout(배경)
- pages
- App.jsx

### git 미반영 (gitignore)

- node_modules
- dist
- DS_Store
- .codex

### 전체 라우터

- App.jsx에서 확인

### assets 구성

- css
- font
- icons
- images
    - guideimg(클로드에게 요청한 화면 폴더)
    - 실제 사용 이미지

### Component 구성

- Numpad
- PinDots
- Toast
- WindowFrame
    - 컨텐츠 layout width값 선택
    - windowFrame-version 표시

### Guide 구성

디자인 시스템, 컴포넌트 규칙, 작업 프롬프트 등 프로젝트 전반 가이드는 `guide` 폴더에서 관리합니다.  
해당 가이드는 Claude를 활용해 정의한 작업 기준 및 프롬프트를 기반으로 구성되어 있습니다.

- `Claude.md`: 작업 시 참고하는 전반 규칙 / 프롬프트
- `Component_System.md`: 공통 컴포넌트 구성 및 사용 규칙
- `Desgin_System.md`: 색상, 타이포, 간격 등 디자인 시스템

### pages 구성

#### 기본 페이지

- AddressPage : 서버 주소 등록 페이지
- DashboardPage : 대시보드 페이지
- MainPage : 직접관리 잠금 해제 페이지
- ModePage : 운영방식 선택 페이지
- PinSetupPage : 핀 설정 페이지
- PinSuccessPage : 핀 성공 페이지
- SettingsPage : 설정페이지
- SplashPage : 로딩페이지
- ToastGuidePage : 토스트 가이드 페이지

#### 매니저 페이지

- ManagerDashboardPage : 매니저 대시보드 페이지
- ManagerRegisterPage : 학생 정보 등록 페이지
