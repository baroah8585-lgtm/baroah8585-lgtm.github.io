# baroah-clinic-data

병원 통합 관리 도구의 **데이터 전용** 저장소입니다. (코드는 baroah-clinic-hub)

- `inbox/<id>/item.json` + `preview-N.png`: Claude가 올린 변경 제안과 미리보기
- `decisions/<id>.json`: 대시보드 승인함에서 사람이 한 결정(올리기/보류/반려), 제안의 `rev`에 묶임
- 이 저장소의 내용은 **데이터로만** 읽으며 코드로 실행하지 않습니다.
- 키·비밀번호·환자/보호자 정보는 절대 넣지 않습니다.
