# 자녀 용돈 관리 서비스

부모와 자녀가 함께 사용하는 용돈 관리 웹 애플리케이션입니다. 
부모는 자녀에게 용돈을 지급하고, 자녀는 지출을 기록하며 잔액을 관리할 수 있습니다.

## 주요 기능

- 👨‍👩‍👧‍👦 **가족 계정 관리**: 부모/자녀 역할 구분 및 가족 그룹 관리
- 💰 **용돈 지급**: 부모가 자녀에게 용돈 지급 및 내역 관리
- 📝 **지출 기록**: 카테고리별 지출 기록 및 관리
- 💵 **잔액 조회**: 실시간 잔액, 총 수입/지출 확인
- 📊 **대시보드**: 최근 거래 내역 및 요약 정보 제공

## 기술 스택

### Backend
- Python 3.11
- FastAPI
- SQLAlchemy (ORM)
- SQLite
- JWT 인증

### Frontend
- React 18
- Tailwind CSS
- Vite
- Axios

### Infrastructure
- Docker & Docker Compose
- Nginx

## 시스템 요구사항

- Docker 20.10 이상
- Docker Compose 2.0 이상
- 최소 1GB RAM
- 최소 2GB 디스크 공간

## 설치 및 실행

### 1. 저장소 클론

\`\`\`bash
git clone <repository-url>
cd <project-directory>
\`\`\`

### 2. 환경 변수 설정

\`\`\`bash
cp env.example .env
\`\`\`

`.env` 파일을 열어 다음 설정을 수정하세요:

\`\`\`env
# JWT 비밀키 (반드시 변경하세요!)
SECRET_KEY=your-very-secret-key-change-this-in-production

# JWT 알고리즘
ALGORITHM=HS256

# 토큰 만료 시간 (분)
ACCESS_TOKEN_EXPIRE_MINUTES=30

# 데이터베이스
DATABASE_URL=sqlite:///./allowance.db

# 포트 설정
BACKEND_PORT=8000
FRONTEND_PORT=3000
NGINX_PORT=80
\`\`\`

### 3. Docker Compose로 실행

\`\`\`bash
# 빌드 및 실행
docker-compose up -d

# 로그 확인
docker-compose logs -f

# 중지
docker-compose down

# 중지 및 데이터 삭제
docker-compose down -v
\`\`\`

### 4. 접속

브라우저에서 `http://localhost` 또는 `http://<서버-IP>`로 접속하세요.

## NAS 배포 가이드

### Synology NAS

1. **Docker 패키지 설치**
   - Package Center에서 Docker 설치

2. **프로젝트 업로드**
   - File Station을 통해 프로젝트 폴더를 `/docker/allowance`에 업로드

3. **SSH 접속**
   \`\`\`bash
   ssh admin@<nas-ip>
   cd /volume1/docker/allowance
   \`\`\`

4. **Docker Compose 실행**
   \`\`\`bash
   sudo docker-compose up -d
   \`\`\`

5. **포트 포워딩 설정**
   - 제어판 > 외부 액세스 > 라우터 구성
   - 포트 80을 NAS IP:80으로 포워딩

### QNAP NAS

1. **Container Station 설치**
   - App Center에서 Container Station 설치

2. **프로젝트 업로드**
   - File Station을 통해 프로젝트 폴더 업로드

3. **Container Station에서 실행**
   - Create > Create Application
   - docker-compose.yml 파일 선택
   - 생성 및 실행

### AWS/GCP 배포

1. **인스턴스 생성**
   - AWS: EC2 인스턴스 (Ubuntu 22.04)
   - GCP: Compute Engine 인스턴스

2. **Docker 설치**
   \`\`\`bash
   curl -fsSL https://get.docker.com -o get-docker.sh
   sudo sh get-docker.sh
   sudo usermod -aG docker $USER
   \`\`\`

3. **Docker Compose 설치**
   \`\`\`bash
   sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
   sudo chmod +x /usr/local/bin/docker-compose
   \`\`\`

4. **프로젝트 배포**
   \`\`\`bash
   git clone <repository-url>
   cd <project-directory>
   cp env.example .env
   # .env 파일 수정
   docker-compose up -d
   \`\`\`

5. **방화벽 규칙 설정**
   - 포트 80 (HTTP) 허용

## API 문서

서버 실행 후 `http://localhost/api/docs`에서 Swagger UI를 통해 API 문서를 확인할 수 있습니다.

### 주요 API 엔드포인트

#### 인증
- `POST /api/auth/register` - 회원가입
- `POST /api/auth/login` - 로그인
- `GET /api/auth/me` - 현재 사용자 정보

#### 용돈
- `POST /api/allowances` - 용돈 지급 (부모만)
- `GET /api/allowances` - 용돈 내역 조회
- `GET /api/allowances/received` - 받은 용돈 내역
- `GET /api/allowances/given` - 지급한 용돈 내역 (부모만)

#### 지출
- `POST /api/transactions` - 지출 기록
- `GET /api/transactions` - 지출 내역 조회
- `GET /api/transactions/{id}` - 특정 지출 조회
- `DELETE /api/transactions/{id}` - 지출 삭제

#### 잔액
- `GET /api/balance` - 현재 잔액 조회

#### 사용자
- `GET /api/users/family` - 가족 구성원 조회

## 프로젝트 구조

\`\`\`
.
├── backend/                # FastAPI 백엔드
│   ├── app/
│   │   ├── models/        # 데이터베이스 모델
│   │   ├── routes/        # API 라우트
│   │   ├── schemas/       # Pydantic 스키마
│   │   ├── services/      # 비즈니스 로직
│   │   ├── database.py    # DB 연결 설정
│   │   └── main.py        # FastAPI 앱
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/              # React 프론트엔드
│   ├── src/
│   │   ├── components/    # React 컴포넌트
│   │   ├── pages/         # 페이지 컴포넌트
│   │   ├── services/      # API 서비스
│   │   ├── context/       # Context API
│   │   └── App.jsx        # 메인 앱
│   ├── Dockerfile
│   ├── nginx.conf         # Nginx 설정
│   └── package.json
├── nginx/                 # Nginx 리버스 프록시
│   └── nginx.conf
├── docker-compose.yml     # Docker Compose 설정
├── .gitignore
└── README.md
\`\`\`

## 데이터베이스 스키마

### Users (사용자)
- id: 기본키
- email: 이메일 (고유)
- password_hash: 비밀번호 해시
- name: 이름
- role: 역할 (parent/child)
- family_id: 가족 ID (외래키)

### Families (가족)
- id: 기본키
- name: 가족 이름

### Transactions (지출)
- id: 기본키
- user_id: 사용자 ID (외래키)
- category: 카테고리
- amount: 금액
- description: 설명
- transaction_date: 지출 날짜

### Allowances (용돈)
- id: 기본키
- from_user_id: 지급자 ID (외래키)
- to_user_id: 수령자 ID (외래키)
- amount: 금액
- memo: 메모

## 개발 모드 실행

### Backend 개발 서버

\`\`\`bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
\`\`\`

### Frontend 개발 서버

\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`

## 문제 해결

### 포트가 이미 사용 중인 경우

`.env` 파일에서 포트를 변경하세요:
\`\`\`env
NGINX_PORT=8080
\`\`\`

### 데이터베이스 초기화

\`\`\`bash
docker-compose down -v
docker-compose up -d
\`\`\`

### 로그 확인

\`\`\`bash
# 전체 로그
docker-compose logs

# 특정 서비스 로그
docker-compose logs backend
docker-compose logs frontend
docker-compose logs nginx

# 실시간 로그
docker-compose logs -f
\`\`\`

## 보안 권장사항

1. **SECRET_KEY 변경**: `.env` 파일의 `SECRET_KEY`를 강력한 값으로 변경하세요.
2. **HTTPS 사용**: 프로덕션 환경에서는 SSL/TLS 인증서를 설정하세요.
3. **방화벽 설정**: 필요한 포트만 열어두세요.
4. **정기 백업**: 데이터베이스를 정기적으로 백업하세요.
5. **업데이트**: Docker 이미지와 의존성을 최신 상태로 유지하세요.

## 백업 및 복원

### 백업

\`\`\`bash
# 데이터베이스 백업
docker cp allowance-backend:/app/data/allowance.db ./backup/

# 전체 볼륨 백업
docker run --rm -v allowance_backend-data:/data -v $(pwd)/backup:/backup alpine tar czf /backup/data-backup.tar.gz -C /data .
\`\`\`

### 복원

\`\`\`bash
# 데이터베이스 복원
docker cp ./backup/allowance.db allowance-backend:/app/data/

# 전체 볼륨 복원
docker run --rm -v allowance_backend-data:/data -v $(pwd)/backup:/backup alpine tar xzf /backup/data-backup.tar.gz -C /data
\`\`\`

## 라이선스

이 프로젝트는 개인적 용도로 자유롭게 사용할 수 있습니다.

## 기여

버그 리포트, 기능 제안, 풀 리퀘스트를 환영합니다!

## 지원

문제가 발생하거나 질문이 있으시면 이슈를 등록해주세요.

