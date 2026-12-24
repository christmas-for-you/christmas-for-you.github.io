<div align="center">

# Xứ sở Giáng sinh · 3D Christmas Tree

**Thư Giáng sinh gửi bạn · A Christmas Letter to You**

Chạm dấu sáp để mở thư và vào toàn màn hình nếu trình duyệt cho phép. Chọn **Xem anh đã chuẩn bị gì nào ✨** để xem Đêm hội 3D. Nếu trình duyệt từ chối toàn màn hình, thiệp vẫn mở trong cửa sổ hiện tại.

![Three.js](https://img.shields.io/badge/Three.js-r180-black)
![Vite](https://img.shields.io/badge/Vite-7-646CFF)
![MediaPipe](https://img.shields.io/badge/MediaPipe-Hand%20Tracking-0097A7)
![WebGL2](https://img.shields.io/badge/WebGL-2.0-red)
![MIT](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/Node.js-20.19%2B-339933)

[Tiếng Việt](#tiếng-việt) · [English](#english)

<sub>by <a href="https://github.com/oxomkbk">@oxomkbk</a> · <a href="https://human.rlybtd.com/31446.html">Nguồn mã / Code source</a></sub>

</div>

<p align="center">
  <a href="screenshot/01-wonderland-panorama.jpg"><img src="screenshot/01-wonderland-panorama.jpg" alt="Toàn cảnh xứ sở Giáng sinh / Christmas Wonderland panorama" width="100%"></a>
</p>

<p align="center"><sub><b>Toàn cảnh</b> — Cây thông, cung điện băng, vòng quay và đu quay ngựa gỗ<br>Wonderland Panorama — the tree, ice palace, Aurora Ferris wheel and carousel</sub></p>

---
# Tiếng Việt

> Mở lá thư từ Bắc Cực và ngắm đèn trời bay lên giữa đêm tuyết.

## Đêm hội tự động

Ở cảnh cuối, lời tỏ tình hiện từng chữ và ngắt nhẹ ở dấu câu. Sau đó, câu “Mình hẹn hò nhé” được gõ trên một dòng riêng căn giữa. Khi gõ xong, hai nút và bé sóc cổ vũ “Đồng ý đi! Đồng ý đi!” xuất hiện. Khi bật chế độ giảm chuyển động, toàn bộ thư và hai nút hiện ngay, sóc đứng yên.

Khi chọn **Đồng ý**, sóc bật lên, cười tít mắt và giơ bảng. Sửa nội dung bảng tại `#show-thanks figcaption` trong `index.html`. Hai biểu cảm nằm trong `public/ui/squirrel.svg`, với `#happy` dành cho cảnh giơ bảng.

Khi màn trình diễn kết thúc, **Đôi Lời – Hoàng Dũng** tự phát từ giây 10,45 để bỏ khoảng lặng đầu bản thu và tiếp tục sau khi chọn **Đồng ý**. Cảnh cuối giữ nguyên, không chạy lại lời bài hát. Nút bật/tắt nhạc giữ lựa chọn từ bài đầu. Vite tìm tệp `.m4a` chứa `VeJFayj_aZ0` trong `public/audio/` lúc khởi động hoặc build. Nếu thiếu tệp, cảnh cuối vẫn hiện và không có nhạc nền.

Camera đi theo nhạc, từ góc thấp nhìn lên cây thông đến góc cao nhìn xuống ngân hà. Khi sao hội tụ, máy trở về chính diện rồi lướt nhẹ quanh trái tim. Đến đoạn đèn trời, máy hạ thấp, nâng lên để lấy toàn cảnh pháo hoa và dừng ở khung hình cây thông Sương bạc. Bật chế độ giảm chuyển động trên thiết bị để giảm biên độ quay.

Bản mặc định hiển thị lá thư, màn trình diễn và lời tỏ tình cuối. Lời tiếng Anh hiện theo giọng hát ở cạnh dưới màn hình. Khi bài hát kết thúc, chọn **Đồng ý** để hiện lời nhắn cuối. Nút **Từ chối** sẽ né con trỏ hoặc ngón tay khi chạm. Câu trả lời chỉ hiện trên màn hình, không lưu hay gửi đi. Nếu thay bài nhạc, hãy cập nhật lời và mốc thời gian trong `src/lyrics.js`. Bản nhạc hiện tại dài 90 giây. Từ giây 44,5, các ngôi sao gom nhẹ vào giữa. Đúng chữ “So” ở giây 47,5, trái tim hồng bung ra trong 0,25 giây, sáng thêm một nhịp ở giây 61,3 rồi tan vào tháp ánh sáng từ giây 71 đến 73. Ở 95% thời lượng bài nhạc, cây thông tụ lại và chuyển sang màu Sương bạc (`ice`), giữ màu này suốt lời tỏ tình. Ảnh mẫu, camera và phím tắt tương tác đều tắt.

Đặt đoạn nhạc đã cắt vào `public/audio/christmas-tree.mp3` hoặc `public/audio/christmas-tree.m4a` rồi khởi động lại Vite hoặc build lại. MP3 được ưu tiên nếu có cả hai tệp. Đêm hội chạy theo thời lượng nhạc, hoặc trong 60 giây nếu chưa có tệp. Chuyển thẻ sẽ tạm dừng trình diễn.

Để khôi phục bản tương tác, bỏ lớp `viewer-only` khỏi thẻ `body` trong `index.html`. Các ảnh chụp và hướng dẫn tính năng nâng cao bên dưới dành cho bản tương tác.

## ✨ Khám phá xứ sở Giáng sinh

- Cây thông cao 12 m giữa cung điện băng cao 24 m, vòng quay cực quang 14 m, đu quay ngựa gỗ, tàu Bắc Cực, chợ mùa đông, hồ băng và khinh khí cầu. Trên trời có 4.400 ngôi sao, cực quang và xe trượt tuyết.
- Tìm năm món quà dưới gốc cây, thắp đèn ước nguyện và xem sáu màn phép thuật. Mỗi phép có vòng phép, bầu trời, góc máy, hiệu ứng chuyển cảnh, tường ảnh và pháo hoa riêng.
- Đưa ảnh của bạn lên cây thông, xem khung ảnh nổi hoặc trái tim vàng hồng, trình chiếu ảnh và tải bưu thiếp.
- Chọn một trong năm màu cây thông hoặc bật tự đổi giữa ngọc lục bảo, sương bạc, ánh vàng, hồng đào và đa sắc.
- Ngắm cá voi mẹ và con bơi trong cực quang, sáu người bánh gừng nhảy quanh lửa trại, hai tinh linh ném tuyết, cặp sao chổi xoắn quanh cây và ánh sáng lan trên hồ.
- Chạm trời đêm để bắn pháo hoa hoặc nhấn giữ để gom bụi sao. Cảnh có 1.600 hạt bụi sao, tám sao băng, mười cột sáng và 420 đom đóm.
- Nhấn `Tab` để mở trung tâm điều khiển, xem biểu đồ FPS, số lượt vẽ, đổi chất lượng, bật nhạc, lưu bưu thiếp và chọn đường bay.

## 📸 Ảnh chụp màn hình

<table>
  <tr>
    <td width="50%">
      <a href="screenshot/02-aurora-plaza.jpg"><img src="screenshot/02-aurora-plaza.jpg" alt="Quảng trường cực quang" width="100%"></a>
      <br><sub><b>Quảng trường cực quang</b> — Người tuyết, lính chì kẹp hạt dẻ và chợ mùa đông<br>Aurora Plaza — snowmen, nutcracker and the winter market</sub>
    </td>
    <td width="50%">
      <a href="screenshot/03-heart-photo-wall.jpg"><img src="screenshot/03-heart-photo-wall.jpg" alt="3D Trái tim ảnh" width="100%"></a>
      <br><sub><b>3D Trái tim ảnh</b> — Ảnh kỷ niệm kết thành trái tim vàng hồng<br>Heart Photo Wall — memories in a rose-gold 3D heart</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <a href="screenshot/04-floating-gallery.jpg"><img src="screenshot/04-floating-gallery.jpg" alt="Khung ảnh nổi" width="100%"></a>
      <br><sub><b>Khung ảnh nổi</b> — Chạm để phóng to và đổi ảnh<br>Floating Photo Frame — open any memory in high resolution</sub>
    </td>
    <td width="50%">
      <a href="screenshot/05-christmas-letter.jpg"><img src="screenshot/05-christmas-letter.jpg" alt="Thư Giáng sinh" width="100%"></a>
      <br><sub><b>Thư Giáng sinh</b> — Chạm dấu sáp để mở thư<br>A Christmas Letter — break the wax seal and step inside</sub>
    </td>
  </tr>
</table>


## 🎬 Video giới thiệu

[![Xem video giới thiệu](promo/poster.jpg)](promo/christmas-wonderland-2026.mp4)

[▶ Xem hoặc tải video MP4](promo/christmas-wonderland-2026.mp4) · 75 giây · 1024×576 · 60 FPS · khoảng 24 MB

## 🚀 Chạy dự án

Dùng **Node.js 20.19+** và trình duyệt hỗ trợ **WebGL2**. Tính năng camera cần `localhost` hoặc HTTPS.

```bash
git clone https://github.com/oxomkbk/3D-Christmas-Tree.git
cd 3D-Christmas-Tree
npm ci
npm run dev
```

Nếu đã có mã nguồn, chỉ cần chạy hai lệnh cuối trong thư mục dự án. Mở <http://localhost:5173/>, chạm dấu sáp rồi chọn **Xem anh đã chuẩn bị gì nào ✨**.

Để tạo và xem thử bản triển khai, chạy `npm run build` rồi `npm run preview`.

### Deploy lên GitHub Pages

Workflow tại `.github/workflows/deploy.yml` dùng Node.js 22, chạy `npm ci`, build Vite với base `/christmas-for-you/` rồi deploy thư mục `dist` lên GitHub Pages. Workflow tự chạy khi push vào `main`, hoặc chạy thủ công trong tab **Actions → Deploy to GitHub Pages → Run workflow**.

1. Đưa mã nguồn và workflow lên nhánh `main` của repository <https://github.com/christmas-for-you/christmas-for-you>.
2. Trong repository đích, vào **Settings → Pages → Build and deployment → Source**, chọn **GitHub Actions**.
3. Push vào `main` hoặc chạy workflow thủ công. Khi deploy thành công, mở <https://christmas-for-you.github.io/christmas-for-you/>.

Workflow chạy ngay trong repository đích và dùng `GITHUB_TOKEN` có sẵn, không cần tạo PAT. Nếu đang dùng bản clone có remote khác, có thể thêm remote riêng rồi push (không dùng force):

```bash
git remote add christmas https://github.com/christmas-for-you/christmas-for-you.git
git push christmas main
```

Hãy commit các thay đổi trước khi push. Nếu repository đích đã có lịch sử riêng, cần đồng bộ lịch sử trước khi push.

### Truy cập qua mạng LAN

- Trên Windows, `khoi-dong-lan-Windows-admin.bat` chạy với quyền quản trị sẽ mở cổng TCP 5173 và 4173 trên tường lửa. Quy tắc vẫn tồn tại sau khi tắt ứng dụng.
- Trên macOS hoặc Linux, dùng `bash start-lan.sh`.
- Trên điện thoại hoặc máy tính bảng cùng mạng, mở `http://<IP-LAN-của-máy>:5173/`. Trình duyệt có thể chặn camera khi dùng HTTP qua LAN.

## 🎮 Điều khiển

| Thao tác | Phím |
| --- | --- |
| Trung tâm điều khiển | `Tab` |
| Thi triển phép đã chọn | `X` |
| Cất cánh hoặc hạ cánh | `R` |
| Khi bay | `1`–`4` đổi tuyến · `Shift` tăng tốc · `Space` thả quà · `V` đổi góc nhìn · `G` album · `Esc` hạ cánh |
| Xoay và thu phóng | Kéo chuột và cuộn |
| Tường ảnh trái tim | `L` |
| Thả đèn | `W` |
| Album mùa đông | `G` |
| Nhạc Giáng sinh | `B` |
| Đặt lại toàn cảnh | `0` |
| Xem phim | `H` |
| Bảng cử chỉ | `Space` |
| Khám phá | `F` |

Khi khám phá, dùng `WASD` di chuyển, `Shift` chạy, `Space` nhảy, chuột phải ngắm, chuột trái hoặc `J` tấn công, `Q` mở vòng trang bị, `1`–`4` đổi trang bị, `E` tương tác và `Esc` hoặc `F` để thoát.

Trong phòng ảnh, dùng `←` và `→` để chuyển ảnh, `Enter` để phóng to và `Esc` để trở về.

## 🔮 Sáu phép thuật

Chọn phép trong trung tâm rồi nhấn `X`, hoặc nắm tay vẽ hai vòng và xòe năm ngón.

| Phép | Hiệu ứng |
| --- | --- |
| Ngũ hành giáng thế | Vòng phép rộng khoảng 64 m hạ dần, năm rồng bay quanh cột sáng và sao kết thành chữ. |
| Ngai vàng băng giá | Vương miện băng trồi lên giữa bão tuyết, từng ô gương băng nứt ra để lộ ảnh. |
| Mưa sao giữa trời | Sao băng nở hoa trên tuyết, ảnh rơi xuống thành bản đồ sao bên xe trượt tuyết. |
| Phượng hoàng lửa thiêng | Phượng hoàng dang cánh trên cây, lông vũ rực lửa và bướm vàng bay qua tán lá. |
| Quỹ đạo ngân hà | Thiên hà xoắn ốc và các hành tinh có vành xoay trên thung lũng tuyết. |
| Lời thề tình yêu | Bụi sao kết thành trái tim đang đập, cánh hồng rơi và ruy băng gói cây thành món quà. |

## 🛷 Đường bay

Năm chú tuần lộc kéo xe qua vòng sao. Bạn có thể thả quà và chuyển giữa góc lái, góc bám theo hoặc góc quay điện ảnh.

1. **Cây sao** bay xoắn hai vòng quanh cây và xuyên qua trái tim ảnh.
2. **Toàn cảnh** đi từ cây qua đu quay, tháp chuông, phòng ảnh, vòng quay và chợ.
3. **Công viên** bay theo hình số tám quanh vòng quay và ngựa gỗ.
4. **Album sao** bay giữa những tấm ảnh dưới cực quang.

## 🖐️ Mười hai cử chỉ

MediaPipe xử lý hình camera và điểm khớp tay trong trình duyệt trên máy.

| Cử chỉ | Hiệu ứng | Phím |
| --- | --- | --- |
| Xòe bàn tay | Cây hóa thành ngân hà ba nhánh | `1` |
| Nắm tay | Sao tụ về cây | `2` |
| Chụm ngón | Kéo pha lê nổi | `3` |
| Rê bàn tay | Dẫn gió, tuyết và cực quang | `4` |
| Xòe hai tay | Pháo hoa và cực quang | `5` |
| Giữ tay xòe hoặc chạm đúp | Tuyết múa dưới trăng | `6` |
| Giơ ngón trỏ | Xoay góc nhìn | `7` |
| Giơ chữ V | Mở phòng ảnh nổi | `8` |
| Giơ ba ngón | Dựng tháp xoắn kép và thả đèn | `9` |
| Dấu rock | Đèn nhảy theo nhạc, tàu tăng tốc | `0` |
| Dấu OK | Chọn một trong bốn kiểu ánh sáng | `M` |
| Chắp tay | 3.600 ngôi sao tạo thành trái tim | `P` |

## Công nghệ và cấu trúc dự án

Ứng dụng tĩnh dùng Three.js r180, WebGL2, GLSL, Vite 7, MediaPipe và WebAudio. Các hiệu ứng hậu kỳ gồm MSAA, quầng sáng, tia sáng, quang sai, tối góc và hạt phim. Ứng dụng gộp lưới tĩnh, bỏ qua chi tiết nhỏ theo kích thước hiển thị và tự điều chỉnh độ phân giải.

| Tệp | Chức năng |
| --- | --- |
| `index.html` | Giao diện, thư, điều ước, album và bảng điều khiển |
| `src/scene.js` | Máy quay, ánh sáng, chất lượng, đêm hội, phép và xe |
| `src/tree.js` | Cây thông 12 m, dây đèn, biến hình và năm màu cây |
| `src/tree-photos.js` | Khung ảnh nổi và trái tim ảnh |
| `src/environment.js` | Hồ băng, tuyết, địa hình, sương mù và ánh sáng |
| `src/sky-dome.js` | Cực quang, sao, ngân hà và xe trượt tuyết |
| `src/sky-spectacle.js` | Bụi sao, chòm sao, sao băng, cột sáng và đom đóm |
| `src/sky-mountain-decor.js` | Đèn dọc sống núi |
| `src/world-grand-architecture.js` | Cung điện, đèn treo, đèn sen và hiệu ứng nhòe sáng |
| `src/world-expansion.js` | Công viên, chợ, người tuyết, lửa trại và khinh khí cầu |
| `src/world-landmarks.js` | Tàu và địa danh ven đường ray |
| `src/world-fauna.js` | Cáo, chim cánh cụt, thỏ, tuần lộc và cú tuyết |
| `src/winter-festival.js` | Cá voi, bánh gừng, tinh linh, sao chổi và gợn sóng |
| `src/fireworks.js` | Pháo hoa, đuôi sao chổi và hạt nổ |
| `src/five-elements-spell.js` | Trạng thái và ánh sáng của sáu phép |
| `src/spell-modes.js` | Cấu hình phép, bầu trời, chữ, nguyên tố và góc nhìn |
| `src/spell-circle.js` | Vòng phép 2048² |
| `src/spell-world.js` | Cảnh nền từng phép |
| `src/spell-screen.js` | Hiệu ứng chuyển cảnh và sóng xung kích |
| `src/spell-gallery.js` | Tường ảnh cho từng phép |
| `src/spell-flourish.js` | Tuyết, đèn trời, bướm, sao băng và đèn tim |
| `src/spell-showpiece.js` | Bụi kim cương, xe, dải lửa, vòng sao và ruy băng |
| `src/sleigh-ride.js` | Bốn tuyến xe, vòng sao và quà |
| `src/magic-show.js` | Trạng thái của mười hai cử chỉ |
| `src/gestures.js` | Nhận diện tay, cử chỉ và con trỏ |
| `src/gallery.js` | Album, trình chiếu và tải bưu thiếp |
| `src/open-world-player.js` | Nhân vật, góc nhìn và trang bị |
| `src/cinematic-post.js` | Hậu kỳ điện ảnh |
| `src/letter-fx.js` | Tuyết, sao băng và thị sai trên thư |
| `src/audio.js` | Nhạc Giáng sinh và hiệu ứng âm thanh |
| `src/asset-pipeline.js` | Kéo thả mô hình và ánh sáng |
| `src/textures.js` | Vân gỗ, băng, tuyết và trời |
| `src/static-batcher.js` | Gộp lưới tĩnh |
| `src/detail-culler.js` | Ẩn chi tiết nhỏ |
| `public/assets/manifest.json` | Danh sách mô hình và HDRI |
| `public/photos/new/` | Ảnh mặc định |
| `promo/` | Video và ảnh bìa |
| `start-lan.sh` / `khoi-dong-lan-Windows-admin.bat` | Khởi động qua LAN |

## Tùy chỉnh

- Thay ảnh ở `public/photos/new/` và cập nhật tên, nhóm, mô tả trong `src/gallery.js`. Các khung ảnh và tường ảnh sẽ dùng chung dữ liệu này.
- Sửa thư và điều ước trong `letter-card` và `wish-modal` ở `index.html`.
- Đổi ánh sáng trong `MOOD_PRESETS`, màu cây trong `TREE_THEMES`, chất lượng trong `QUALITY_PRESETS` và đường bay trong `ROUTES` hoặc `buildRoutes()`.
- Cấu hình sáu phép trong `src/spell-modes.js` và hiệu ứng trong các tệp `src/spell-*.js`.
- Thay video và ảnh bìa tại `promo/christmas-wonderland-2026.mp4` và `promo/poster.jpg`.
- Kéo tệp `.glb`, `.gltf` hoặc `.hdr` vào cảnh hoặc xem [hướng dẫn nhập mô hình](public/assets/README.md).
- Triển khai thư mục `dist/` sau khi build. Nếu đặt trong đường dẫn con, kiểm tra `base` trong `vite.config.js` và chuyển các đường dẫn tuyệt đối như `/photos/...` sang tương đối.

## Nguồn và giấy phép

[Bài viết và mã nguồn](https://human.rlybtd.com/31446.html) · [Kho tài nguyên AI](https://human.rlybtd.com/)

Mã nguồn theo [giấy phép MIT](LICENSE). Ảnh, phông chữ và tài nguyên bên thứ ba thuộc về tác giả tương ứng.

---

# English

The default view plays a single show with a star heart and no photos. At the end, accepting displays the final message locally. The decline button moves away on hover or touch. Add a trimmed track at `public/audio/christmas-tree.mp3` or `public/audio/christmas-tree.m4a` and restart Vite or rebuild. The silent version lasts 60 seconds. Remove the `viewer-only` body class to restore the interactive features described below.

**Christmas Wonderland · 3D Christmas Tree**

A walk-in, real-time 3D Christmas letter: a 12 m tree, a 24 m ice-crystal palace, six ultimate spells, four sleigh routes, five tree themes, 12 hand-gesture spells and a 75-second promo film. Built entirely with **Three.js + Vite** — no Unreal Engine, no backend, no pre-rendered video.

The in-app interface is in Vietnamese; the experience is fully interactive with a mouse and keyboard.

## Highlights

- **Cinematic real-time world** — 12 m tree, 24 m ice palace, 14 m Aurora Ferris wheel, carousel, Polar Express, Nordic market, snowman family, mirror lake, hot-air balloons and arctic fauna under 4,400 stars, aurora curtains, Santa's sleigh and shooting stars.
- **Six ultimate spells** — Five Elements, Frost Crown, Starfall, Fire Phoenix, Galaxy and Heart Vow. Each owns its magic circle, sky, screen transition, full-screen shockwave, world-scale set piece, photo-wall layout and fireworks choreography.
- **Four sleigh routes** — Tree Spiral, Grand Tour, Funfair and Star Album. Five reindeer pull the sleigh through the canopy, heart wall, Ferris wheel and aurora sky, with boost, gift drops and multiple camera views.
- **Five tree themes** — Classic Emerald, Ice Silver, Gilded Gold, Sakura Pink and Aurora Prism, with optional auto-rotation.
- **Winter festival life** — aurora star whales, a gingerbread dance troupe, elf snowball duels, twin comets spiralling up the tree and light ripples across the mirror lake.
- **12 hand-gesture spells** — MediaPipe hand tracking runs locally: open palm, fist, pinch, palm swipe, scissors, three fingers, prayer and more. A fist-drawn double circle plus an open palm casts the selected ultimate. Camera frames never leave the browser.
- **3D photo storytelling** — hang your own photos on the tree: curved floating frames, a rose-gold heart wall, a high-resolution viewer, slideshow and postcard download. Each ultimate re-stages the photos in its own way.
- **A letter, wish lanterns and five gifts** — open the wax-sealed letter with its 2D snow, stardust and shooting-star layer, leave a wish that rises as a sky lantern, and find five gifts across the scene.
- **Open-world exploration** — press `F` for free movement (`WASD`, sprint, jump, aim) with four weapons, a radar, combos and landmark interactions.
- **Film-grade post-processing and performance** — 4× MSAA, bloom, anamorphic streaks, crepuscular rays, chromatic aberration, vignette, grain and dithering, plus a dedicated spell screen pass, runtime static batching and pixel-size detail culling.
- **UE5-grade asset pipeline** — drag and drop local `.glb` / `.gltf` / `.hdr` files for automatic scaling, PBR, PMREM lighting and skeletal animation, or declare them in `public/assets/manifest.json`.
- **75-second promo film** — a 1024×576, 60 FPS cut is included in `promo/`.

## Quick Start

Requires **Node.js 20.19+** and a **WebGL2** browser. Hand tracking needs a secure context (`localhost` or HTTPS).

```bash
git clone https://github.com/oxomkbk/3D-Christmas-Tree.git
cd 3D-Christmas-Tree
npm install
npm run dev
```

Open <http://localhost:5173/>. Click the wax seal, read the letter, then enter the wonderland.

```bash
npm run build
npm run preview
```

For LAN access, run `khoi-dong-lan-Windows-admin.bat` on Windows (as administrator) or `./start-lan.sh` on macOS / Linux.

## Controls

| Action | Input |
| :--- | :--- |
| Wonderland hub (tools / gifts / FPS / sleigh / spells / tree themes) | `Tab` |
| Cast the selected ultimate | `X` (or draw two circles with a fist, then open the palm) |
| Sleigh take-off / land | `R` |
| While flying | `1`–`4` routes · `Shift` boost · `Space` drop gift · `V` view · `G` gallery · `Esc` land |
| Orbit / dolly | Drag · wheel |
| Magic 01–10 | `1`–`0` |
| Switch mood | `M` |
| Heart photo wall | `L` |
| Prayer blessing | `P` |
| Wish lantern | `W` |
| Photo gallery | `G` |
| Christmas music | `B` |
| Reset view | `0` |
| Cinema mode | `H` |
| Gesture panel | `Space` |
| Open-world mode | `F` |

**Open-world:** `WASD` move · `Shift` sprint · `Space` jump · right-click aim · left-click / `J` attack · `Q` weapon wheel · `1`–`4` weapons · `E` interact · `Esc` / `F` exit.

## Six Ultimates

Select a mode in the hub (`Tab`) and press `X`, or draw two circles with a fist and open the palm.

| Spell | Core scene | Signature |
| :--- | :--- | :--- |
| **Five Elements** | Five-element circle, five dragons, sparks spelling *Merry Christmas* | A ~64 m sigil descends layer by layer; a pillar of light strikes the tree |
| **Frost Crown** | Blizzard vortex, ice crown, frozen mirror photos | The valley freezes into diamond dust; ice mirrors crack open cell by cell |
| **Starfall** | Meteor storm, star map, constellation sleigh | Every meteor blooms on the snow; photos fall from the sky into a star map |
| **Fire Phoenix** | Fire phoenix, golden flame ribbons, golden butterflies | A colossal phoenix beats its wings over the tree |
| **Galaxy** | Spiral galaxy, ringed planets, Milky Way ribbon | A galaxy is born above the valley and slowly turns |
| **Heart Vow** | Beating heart, rose petals, gift ribbon | Stardust gathers into a heartbeat; a ribbon ties the whole tree into a gift |

## Sleigh Routes

| Route | Path |
| :--- | :--- |
| **1 · Tree Spiral** | A double corkscrew around the tree and through the heart wall |
| **2 · Grand Tour** | Tree → carousel → clock tower → sky gallery → Ferris wheel → market |
| **3 · Funfair** | A figure-eight around the Ferris wheel and carousel |
| **4 · Star Album** | A high aurora loop lined with floating photos |

## Promo

[![Watch the Christmas Wonderland promo](promo/poster.jpg)](promo/christmas-wonderland-2026.mp4)

[▶ Watch / download the 75-second MP4](promo/christmas-wonderland-2026.mp4) — 1024×576 · 60 FPS · ~24 MB.

## Tech Stack

Three.js r180 · WebGL2 · Vite 7 · MediaPipe Tasks Vision · custom cinematic post-processing · SpellScreenPass · runtime static batching · pixel-size detail culling · WebAudio · GLTFLoader / HDRLoader / PMREM · Node.js 20.19+ · static frontend only.

## Screenshots

[Wonderland Panorama](screenshot/01-wonderland-panorama.jpg) · [Aurora Plaza](screenshot/02-aurora-plaza.jpg) · [Heart Photo Wall](screenshot/03-heart-photo-wall.jpg) · [Floating Gallery](screenshot/04-floating-gallery.jpg) · [A Christmas Letter](screenshot/05-christmas-letter.jpg)

## Source & Friend Links

- [Code source / Bài gốc](https://human.rlybtd.com/31446.html)
- [🤖 Kho tài nguyên AI](https://human.rlybtd.com/)

## License

Code is released under the **MIT License**; see [LICENSE](LICENSE). Photos, fonts and third-party assets remain the property of their respective authors.
