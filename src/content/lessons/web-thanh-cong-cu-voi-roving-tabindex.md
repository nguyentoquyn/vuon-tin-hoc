---
title: "Điều khiển thanh công cụ bằng roving tabindex"
summary: "Cho Tab vào thanh công cụ tại một điểm và dùng phím mũi tên để di chuyển giữa các nút."
grades: [12]
topic: "Quản lý tiêu điểm trong nhóm điều khiển web"
keywords: ["lớp 12", "roving tabindex", "toolbar", "ARIA APG", "bàn phím"]
---

## Mục tiêu

- Duy trì đúng một nút có `tabindex="0"` trong nhóm.
- Cập nhật điểm dừng Tab và chuyển tiêu điểm khi người dùng bấm mũi tên.
- Phân biệt việc đưa tiêu điểm tới nút với việc kích hoạt nút.

## Giải thích

Một thanh công cụ nằm ngang có thể cung cấp một điểm Tab để vào nhóm. Bên trong, phím mũi tên trái và phải chuyển tiêu điểm. Dùng `tabindex="0"` cho nút sẽ đón Tab, `tabindex="-1"` cho các nút còn lại. Khi dịch sang nút khác, cập nhật cả hai rồi gọi `.focus()` trên nút mới. [Mẫu thanh công cụ của W3C APG](https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/).

Nút HTML vẫn dùng Enter hoặc phím cách để kích hoạt. Mẫu này cho chuyển vòng ở hai đầu và ghi nhớ mục cuối để lần Tab trở lại dễ tiếp tục. Chọn phím phù hợp với hướng trình bày của nhóm.

## Ví dụ

Ba nút đặt cách căn dòng mẫu. Chuyển bằng mũi tên chỉ đổi tiêu điểm. Sau khi nhấn Enter hoặc bấm chuột, đoạn mẫu mới đổi cách căn.

```html
<div id="canh-le" role="toolbar" aria-label="Căn dòng mẫu">
  <button type="button" data-align="left" aria-pressed="true" tabindex="0">Trái</button>
  <button type="button" data-align="center" aria-pressed="false" tabindex="-1">Giữa</button>
  <button type="button" data-align="right" aria-pressed="false" tabindex="-1">Phải</button>
</div>
<p id="dong-mau">Bản tin câu lạc bộ sắp phát hành.</p>

<script>
  const thanh = document.getElementById("canh-le");
  const dong = document.getElementById("dong-mau");
  const cacNut = Array.from(thanh.querySelectorAll("button"));

  function datDiemTab(nutMoi) {
    for (const nut of cacNut) {
      nut.tabIndex = nut === nutMoi ? 0 : -1;
    }
  }

  for (const nut of cacNut) {
    nut.addEventListener("click", () => {
      datDiemTab(nut);
      dong.style.textAlign = nut.dataset.align;
      for (const tuyChon of cacNut) {
        tuyChon.setAttribute("aria-pressed", String(tuyChon === nut));
      }
    });
  }

  thanh.addEventListener("keydown", (suKien) => {
    const viTri = cacNut.indexOf(suKien.target);
    const buoc = { ArrowLeft: -1, ArrowRight: 1 }[suKien.key];
    if (viTri < 0 || buoc === undefined) return;
    suKien.preventDefault();
    const soNut = cacNut.length;
    const nutMoi = cacNut[(viTri + buoc + soNut) % soNut];
    datDiemTab(nutMoi);
    nutMoi.focus();
  });
</script>
```

## Luyện tập

1. Ban đầu nút Trái được nhấn. Người dùng bấm mũi tên phải một lần. Nút nào nhận tiêu điểm và nút nào vẫn đang được nhấn?
2. Sau đó nhấn Enter. Thuộc tính nào thay đổi để biểu thị cách căn mới?

## Đáp án gợi ý

1. Giữa nhận tiêu điểm và trở thành điểm Tab. Trái vẫn có `aria-pressed="true"` cho tới khi người dùng kích hoạt nút khác.
2. Giữa nhận `aria-pressed="true"`, các nút còn lại nhận `aria-pressed="false"` và đoạn mẫu được căn giữa.

Xem [cheatsheet của bài](/cheatsheet/web-thanh-cong-cu-voi-roving-tabindex/).
