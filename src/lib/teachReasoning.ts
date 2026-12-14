type Check={state:"matched"|"missing"|"conflict"|"uncertain",label:string,hint:string};

function fold(value:string) {
  return value.normalize("NFD").toLowerCase().replace(/\p{M}/gu,"").replace(/đ/g,"d")
    .replace(/≥/g,">=").replace(/≤/g,"<=").replace(/\s+/g," ").trim()
    .replace(/\bkhong (?:cho phep|chap nhan|co|ton tai) (?:canh|trong so) am\b/g,"khong co canh am");
}

// Only require a step actually stated in the reference. Never infer that a
// student must use a particular algorithm just because it shares a topic.
export function reasoningChecks(reference:string,reply:string):Check[] {
  if(reference.length>8000 || reply.length>8000) return [];
  const ref=fold(reference), draft=fold(reply);
  const checks:Check[]=[];
  function step(label:string,hint:string,idea:RegExp,opposite?:RegExp) {
    if(!idea.test(ref) || opposite?.test(ref)) return;
    const hit=idea.exec(draft);
    const reversed=opposite?.exec(draft);
    // Contrasting alternatives and negated examples need human review.
    const doubtful=hit && /\b(?:khong|chua|sai khi|khong can|khong nen|khong phai|khong dung|bo qua|thay vi) (?:la )?$/.test(draft.slice(0,hit.index));
    const contrast=reversed && /\b(?:khong|chua|neu|tranh|thay vi|khong nen|khong duoc|khong phai|khong the|sai khi) $/.test(draft.slice(0,reversed.index));
    const state=hit ? reversed || doubtful ? "uncertain":"matched"
      : contrast ? "uncertain" : reversed ? "conflict" : "missing";
    checks.push({state,label,hint});
  }

  if(/\b(?:dijkstra|trong so|canh am|canh co do dai)\b/.test(ref)) {
    step("Điều kiện trọng số",
      "Nếu một cạnh có thể làm giảm độ dài đường đi, khoảng cách vừa chốt còn chắc chắn nhỏ nhất không?",
      /\b(?:(?:trong so|canh|do dai|chi phi|w)(?: (?:canh|cua canh|deu|phai|la|co|moi canh)){0,4} *(?:khong am|>= *0|lon hon hoac bang 0)|khong (?:duoc |ton tai |co ){0,2}(?:canh|trong so) am|nonnegative weights?)\b/,
      /\b(?:cho phep|chap nhan|ke ca|van dung (?:voi|khi co)|co the co) (?:canh|trong so) am\b|\b(?:trong so|w) (?:phai |deu )?(?:am|< *0)\b/);
    step("Chọn đỉnh để chốt",
      "Trong những đỉnh chưa chốt, đại lượng nào cần nhỏ nhất? Thử so sánh hai đường đi từ nguồn.",
      /\b(?:chon|lay|chot|rut) [^.;!?]{0,48}\b(?:khoang cach|dist|nhan|duong di|chi phi) [^.;!?]{0,20}\b(?:nho nhat|ngan nhat|min)\b/,
      /\b(?:chon|lay|chot) [^.;!?]{0,36}\bkhoang cach lon nhat\b/);
  }

  if(/\b(?:ba lo|balo|knapsack|mon|vat|dp|suc chua|trong luong)\b/.test(ref)) {
    step("Chiều cập nhật bảng",
      "Thử một món nặng 2 với sức chứa 4. Khi tính ô 4, ô 2 đã chứa chính món đó chưa?",
      /\b(?:duyet|cap nhat|lap|chay) (?:[a-z]+ ){0,4}(?:giam(?: dan)?|nguoc|tu lon (?:ve|den|xuong) nho|tu w (?:ve|xuong))\b/,
      /\b(?:duyet|cap nhat|lap|chay) (?:[a-z]+ ){0,3}(?:tang dan|tang|tu nho (?:den|len) lon)\b/);
    step("Giới hạn số lần chọn mỗi món",
      "Ô nguồn phải thuộc lượt xử lý nào để bảo đảm số lần dùng một món đúng với đề?",
      /\b(?:(?:tranh|khong|de khong) (?:bi |cho phep |duoc )?(?:dung|su dung|chon|lay|tinh) (?:lai|lap|trung|[^.;!?]{0,25}\b(?:nhieu lan|hai lan|2 lan))|moi (?:mon|vat) [^.;!?]{0,28}\b(?:mot lan|1 lan)|(?:dung|lay|doc) (?:du lieu |trang thai )?(?:tu )?(?:hang|dong|luot) truoc)\b/,
      /\b(?:co the|cho phep|duoc phep) (?:lay|dung|chon) (?:lai |mot )?(?:mon|vat) (?:nhieu lan|tuy y)\b/);
  }

  if(/\b(?:nhi phan|binary search|mid|lower bound|bat bien|don dieu)\b/.test(ref)) {
    step("Điều kiện thứ tự",
      "Điều gì cho phép suy ra tính chất của cả một đoạn chỉ từ phép thử ở giữa?",
      /\b(?:day tang|sap (?:xep )?(?:tang|giam)|da (?:duoc )?sap xep|co thu tu|khong giam|don dieu|sorted|monotone)\b/,
      /\b(?:khong can (?:sap xep|don dieu)|du (?:day|mang) chua sap xep)\b/);
    step("Bảo toàn vị trí đáp án",
      "Sau khi đổi một biên, vì sao phần vừa bỏ chắc chắn không chứa vị trí cần tìm?",
      /\b(?:(?:dap an|nghiem|vi tri can tim) (?:neu co )?(?:van |luon |con )+(?:nam |o |thuoc |trong )|(?:doan|khoang|nua) [^.;!?]{0,26}\b(?:van chua|luon chua|khong (?:the )?chua) (?:dap an|nghiem)|khong (?:loai mat|bo sot|lam mat) (?:dap an|nghiem|vi tri)|khong vi tri nao [^.;!?]{0,50}\bdap an|(?:loai|bo) (?:bo )?(?:ca )?(?:nua|phan|doan) [^.;!?]{0,24}\bvi [^.;!?]{0,24}\bkhong (?:the )?chua)\b/);
    step("Tiến tới điều kiện dừng",
      "Đoạn chỉ còn hai phần tử thì mỗi nhánh có làm đoạn ngắn đi không?",
      /\b(?:thu hep (?:khoang|doan|pham vi)|(?:doan|khoang|do dai|kich thuoc) [^.;!?]{0,18}\b(?:ngan di|giam dan|giam nghiem ngat|nho dan)|bo mot nua|loai mot nua)\b/);
  }

  if(/\b(?:tham lam|phuong an toi uu|nghiem toi uu|greedy|lap luan trao doi)\b/.test(ref)) {
    step("Phép đổi trong phương án tối ưu",
      "Bắt đầu từ một phương án tối ưu khác. Bạn đổi lựa chọn nào để bước đầu trùng với chiến lược đang xét?",
      /\b(?:trao doi|hoan doi|doi cho|thay (?:the )?[^.;!?]{1,35} bang|exchange argument)\b/);
    step("So sánh sau phép đổi",
      "Sau khi đổi, hãy so sánh giá trị mục tiêu trước và sau. Chiều bất đẳng thức phụ thuộc vào mục tiêu nào?",
      /\b(?:khong (?:lam )?(?:te hon|xau hon|kem hon|giam gia tri|tang chi phi|lam mat tinh toi uu)|van toi uu|van dat toi uu|van giu (?:duoc )?tinh toi uu|gia tri khong giam|chi phi khong tang)\b/);
  }
  return checks;
}
