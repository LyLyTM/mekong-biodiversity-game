# 🌿 Người Gác Đồng Bằng — Mekong Biodiversity Game

Game HTML5 giáo dục đa dạng sinh học Đồng bằng sông Cửu Long (ĐBSCL), một file `index.html` tự chứa, chơi offline, không thư viện ngoài, không thu thập dữ liệu. Thiết kế để upload lên [Nimble Fox](https://nimblefox.ai/upload) dạng HTML5/ZIP và phát triển tiếp bằng credit Nimble Fox.

## Cách chơi

- Mỗi lượt một loài hiện lên (24 loài ĐBSCL: sếu đầu đỏ, tràm, sen hồng, cá tra, cá linh, bọ rùa, ong mật, tôm càng xanh…), kèm tên khoa học và gợi ý.
- Chọn đúng sinh cảnh của loài: **🌳 Rừng tràm** (phím 1), **🌾 Đồng lúa** (phím 2) hoặc **🌊 Sông nước** (phím 3). Chạm nút trên cảm ứng cũng được.
- Đúng liên tiếp nhân điểm combo (×1 đến ×5, mỗi câu đúng 100 điểm × combo) và hiện một sự thật thú vị về loài.
- Sai mất 1 trong 3 mạng và mất combo. Mỗi 6 câu đúng lên 1 cấp; đạt cấp 5 với đủ 30 câu đúng trong 90 giây là thắng.
- Âm thanh bằng WebAudio (không file ngoài), kỷ lục lưu localStorage nếu trình duyệt cho phép.

## Chạy local

Mở trực tiếp `index.html` trong trình duyệt, hoặc:

```bash
python3 -m http.server 8000
# mở http://localhost:8000
```

Kiểm thử logic:

```bash
node tests/logic.test.js
```

## Đóng gói upload Nimble Fox

Game là một file HTML5 tự chứa, đúng chuẩn sandbox Nimble Fox: không mạng, không tài nguyên ngoài, hỗ trợ bàn phím/chuột/cảm ứng, dung lượng vài chục KB (giới hạn 2 GB).

```bash
zip mekong-biodiversity-game.zip index.html
```

Sau đó vào https://nimblefox.ai/upload, chọn bản dựng **Trò chơi web**, thả file ZIP, đặt tiêu đề “Người Gác Đồng Bằng”, bổ sung mô tả/ảnh bìa và quyền chơi. Lưu ý sandbox: game không gọi mạng được; điểm kỷ lục qua localStorage có thể không bền giữa các phiên tùy trình phát, game đã xử lý an toàn khi không lưu được.

## Kế hoạch phát triển bằng credit Nimble Fox

1. Mở rộng bộ loài từ 24 lên 100+ loài ĐBSCL theo dữ liệu Biosphere Wiki, thêm ảnh minh họa và âm thanh môi trường.
2. Thêm màn chơi theo mùa (nước nổi, mùa khô), chế độ nhớ loài (memory), chế độ bảo vệ sinh cảnh (chặn loài ngoại lai, trồng rừng tràm).
3. Nâng đồ họa: cảnh nền rừng tràm/đồng lúa/sông nước chuyển theo cấp, hiệu ứng combo, nhân vật người gác.
4. Bản Unity WebGL nếu cần 3D, theo hướng dẫn build của Nimble Fox (tắt nén, tắt đa luồng).
5. Dùng làm nền cho **Slapjam #4 (29–31/12/2026)**: khi chủ đề jam công bố, đổi cơ chế/chủ đề trên khung game này hoặc dựng game mới bằng credit Nimble Fox, giữ nguyên pipeline đóng gói đã kiểm chứng.

## English summary

**Guardian of the Delta** is a self-contained HTML5 educational game about Mekong Delta biodiversity. Sort 24 species into their habitats (melaleuca forest, rice field, river) against a 90-second clock, build combos, level up to 5 to win. No network, no external assets, keyboard/mouse/touch, WebAudio sound. Zip `index.html` and upload at https://nimblefox.ai/upload. Future work with Nimble Fox credits: more species, seasonal levels, richer art, and a Slapjam #4 entry.
