# Advent of Code 2025 - TypeScript

TypeScript 기반 Advent of Code 2025 솔루션 레포지토리입니다.

## 프로젝트 구조

```
.
├── src/
│   ├── day01/          # 각 날짜별 솔루션
│   │   ├── index.ts
│   │   ├── index.spec.ts
│   │   └── input.txt
│   ├── utils/          # 유틸리티 함수들
│   └── types/          # 타입 정의
└── scripts/            # 개발 도구 스크립트
    └── create-day.ts   # 새로운 day 구조 생성
```

## 시작하기

### 설치

```bash
pnpm install
```

## 사용법

### 새로운 Day 생성

```bash
DAY=01 pnpm create-day
```

이 명령어는 다음을 생성합니다:
- `src/day01/index.ts` - 솔루션 템플릿
- `src/day01/index.spec.ts` - 테스트 템플릿
- `src/day01/input.txt` - 빈 입력 파일

### 입력 데이터 추가

1. https://adventofcode.com/2025/day/1/input 방문
2. 페이지의 입력 데이터 전체를 복사
3. `src/day01/input.txt` 파일에 붙여넣기

### 솔루션 실행

```bash
DAY=01 pnpm day
```

### 테스트 실행

```bash
# 단일 실행
pnpm test

# Watch 모드
pnpm test:watch
```

## 기술 스택

- **Runtime**: Node.js with tsx
- **Language**: TypeScript
- **Testing**: Vitest
- **Package Manager**: pnpm

## 개발

각 날짜의 솔루션은 `src/dayXX/` 디렉토리에 작성합니다:

- `index.ts`: 메인 솔루션 코드
- `index.spec.ts`: 테스트 코드
- `input.txt`: 입력 데이터
