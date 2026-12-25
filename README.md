# Monitoring

- 2021~2023년 민원 데이터로 지역별 신고 분포를 살펴보는 대화형 지도입니다.
- Explore the distribution of civil complaints across Korea from 2021 to 2023.

## 불법주정차 신고 비교 · Compare illegal parking and stopping reports

- [연도별 지도 열기](https://ycanns.github.io/Monitoring/parking-2023.html) · [Open the map in English](https://ycanns.github.io/Monitoring/parking-2023.html?lang=en)
- 연도를 선택하거나 4초 간격으로 재생하세요. 1 km 격자를 누르면 세 해의 신고 건수 구간을 한눈에 볼 수 있습니다.
- Pick a year or play the series at four seconds per year. Select a 1 km cell to see all three annual ranges together.
- **연간 신고 건수 · Annual reports per cell** · 1–4 · 5–19 · 20–49 · 50–99 · 100–299 · 300–499 · 500–999 · 1,000+
- 각 연도의 원자료에서 분류명에 ‘주차’가 포함된 신고를 기존 지도에 표시된 격자별로 다시 집계했습니다. 같은 색은 어느 연도든 같은 건수 구간을 뜻합니다.
- We counted reports whose category contains “주차” (parking) within the grid cells shown on each original map. Each color represents the same count range every year.
- 표시 격자는 2021년 14,494개, 2022년 14,450개, 2023년 20,486개입니다. ‘미표시’는 해당 연도의 원본 지도에 없는 칸으로, 0건을 의미하지 않습니다.
- The maps cover 14,494 cells in 2021, 14,450 in 2022 and 20,486 in 2023. “Not mapped” means the cell was absent from that year’s map. Its report count is unknown.
- 행정경계는 2023년 지도 기준입니다. 비교 지도에는 개별 신고 정보 없이 격자와 연도별 건수 구간만 표시됩니다.
- Administrative boundaries use the 2023 map. The comparison shows grid cells and annual count ranges without individual reports.

## 시각화 바로가기 · Interactive maps

| 시각화 구분 | 2021 | 2022 | 2023 | AI 버전 (2023) |
|---|---|---|---|---|
| `FLAG` | [2021년 지도](https://ycanns.github.io/Monitoring/FLAG_2021_MAP.html) | [2022년 지도](https://ycanns.github.io/Monitoring/FLAG_2022_MAP.html) | [2023년 지도](https://ycanns.github.io/Monitoring/FLAG_2023_MAP.html) | [2023년 AI 지도](https://ycanns.github.io/Monitoring/FLAG_2023_MAP_AI.html) |
| `HOLE` | [2021년 지도](https://ycanns.github.io/Monitoring/HOLE_2021_MAP.html) | [2022년 지도](https://ycanns.github.io/Monitoring/HOLE_2022_MAP.html) | [2023년 지도](https://ycanns.github.io/Monitoring/HOLE_2023_MAP.html) | [2023년 AI 지도](https://ycanns.github.io/Monitoring/HOLE_2023_MAP_AI.html) |
| `MTRL` | [2021년 지도](https://ycanns.github.io/Monitoring/MTRL_2021_MAP.html) | [2022년 지도](https://ycanns.github.io/Monitoring/MTRL_2022_MAP.html) | [2023년 지도](https://ycanns.github.io/Monitoring/MTRL_2023_MAP.html) | [2023년 AI 지도](https://ycanns.github.io/Monitoring/MTRL_2023_MAP_AI.html) |
| `PARK_ALL` | [2021년 지도](https://ycanns.github.io/Monitoring/parking-2023.html?year=2021) | [2022년 지도](https://ycanns.github.io/Monitoring/parking-2023.html?year=2022) | [2023년 지도](https://ycanns.github.io/Monitoring/parking-2023.html?year=2023) | — |

### 이용 안내 · Notes

- 표의 분류명은 저장소의 파일 식별자입니다. AI 버전은 파일명에 `_AI`가 붙은 별도 지도이며 `PARK_ALL`은 AI 버전이 없습니다.
- The table uses the original file identifiers. Maps with `_AI` in their filenames are separate AI versions. There is no AI version for `PARK_ALL`.
- [원본 지도](docs/)는 파일당 약 78~83 MB입니다. 원본 `PARK_ALL` 파일은 연도별 범례가 다르므로 연도 간 비교에는 위 표의 링크를 사용하세요.
- [Original maps](docs/) are about 78–83 MB each. The original `PARK_ALL` files use different breaks for each year. Use the table links for comparisons.
