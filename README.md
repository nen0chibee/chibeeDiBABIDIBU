# 치비디바비디 부

React + Vite PWA. 서버 없이 동작하는 커미션 안내 페이지입니다.

## 실행

```powershell
npm ci
```
```powershell
npm run dev
```

| 명령 | 하는 일 |
|---|---|
| `npm test` | 계산, 유튜브 주소, 내용 파일 검사 |
| `npm run build` | 타입 검사 후 `dist` 생성 |
| `npm run preview` | 빌드 결과 확인 (PWA는 여기서만 동작) |
| `npm run icons` | `public/icon.svg`로 아이콘 다시 만들기 |
| `npm run art` | `scripts/art/`의 좌표로 배경 그림(SVG) 다시 만들기 |
| `npm run check:release` | 테스트용 내용이 남았는지 확인 |

## 구조

- `content/`: 요청자가 고치는 파일. 규칙은 `content-schema.ts`
- `src/scene/`: 문, 카페 실내, 지하 LP방(SVG)
- `src/panels/`: 메뉴판, LP바(포트폴리오), 주문 편지
- `src/lib/`: 금액 계산, 주문 편지 채우기, 복사

요청자용 안내는 `수정안내.md`에 있습니다.

## 배포 전 확인

- 그림이 본뜬 사진의 사용 권리 확인 (`출처.md`)
- `npm run check:release` 통과 (실제 영상과 안내 문구를 확정하고 `sample: false`)
- `main` 필수 승인을 켜면 요청자는 자기 PR을 승인할 수 없으므로, 혼자 고치려면 우회(bypass) 목록에 추가
- GitHub Pages: 저장소 관리자가 Settings > Pages > Source를 `GitHub Actions`로 설정 (`.github/workflows/deploy.yml`)
- Vercel Hobby 플랜은 비상업적 용도 제한이 있으므로 약관 확인
- Vercel 설정: Framework `Vite`, Build `npm run build`, Output `dist`, 환경변수 없음
