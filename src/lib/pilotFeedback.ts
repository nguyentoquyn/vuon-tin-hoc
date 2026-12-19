// Version 1 is a closed vocabulary. Do not add identifiers or free-text fields.
export const trialLessons = [
  { id: "tin-7-15", title: "Lớp 7 · Tìm thẻ bí mật" },
  { id: "tin-10-20", title: "Lớp 10 · Vòng lặp của Bíp" },
  { id: "tin-11-ict-4", title: "Lớp 11 · Công tắc thông minh" },
] as const;

export const pilotChoices = {
  mode: {
    label: "Lớp đã dùng học liệu thế nào?",
    options: { online: "Có mạng", offline: "Ngoại tuyến", mixed: "Kết hợp cả hai" },
  },
  time: {
    label: "So với thường lệ, thời gian chuẩn bị thay đổi thế nào?",
    options: {
      longer: "Lâu hơn", same: "Như cũ", under15: "Bớt dưới 15 phút", "15plus": "Bớt từ 15 phút",
    },
  },
  participation: {
    label: "Bao nhiêu học sinh chủ động thử nhiệm vụ?",
    options: { few: "Dưới một nửa", half: "Khoảng một nửa", most: "Đa số", unknown: "Chưa rõ" },
  },
  blocker: {
    label: "Điều gì gây khó khăn nhất?",
    options: {
      none: "Không gặp khó", setup: "Máy hoặc mạng", instructions: "Hướng dẫn",
      pace: "Thời lượng", level: "Độ khó", other: "Vấn đề khác",
    },
  },
  reuse: {
    label: "Thầy cô có muốn dạy lại bằng bộ này?",
    options: { no: "Không", maybe: "Cần chỉnh sửa", yes: "Có" },
  },
  interest: {
    label: "Nếu có bộ 5 tiết mới kèm slide và phiếu chỉnh sửa được với giá 79.000đ, thầy cô có muốn mua?",
    options: { skip: "Bỏ qua", no: "Không", preview: "Cần xem mẫu", yes: "Có" },
  },
} as const;

export type PilotFeedback = {
  version: 1;
  lesson: typeof trialLessons[number]["id"];
} & { [K in keyof typeof pilotChoices]: keyof typeof pilotChoices[K]["options"] };

export const pilotFields = Object.keys(pilotChoices) as (keyof typeof pilotChoices)[];

export function validPilotFeedback(value: unknown): value is PilotFeedback {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const data = value as Record<string, unknown>;
  return Object.keys(data).length === pilotFields.length + 2 &&
    Object.hasOwn(data,"version") && data.version === 1 &&
    Object.hasOwn(data,"lesson") && trialLessons.some(l => l.id === data.lesson) &&
    pilotFields.every(key => Object.hasOwn(data,key) && typeof data[key] === "string" &&
      Object.hasOwn(pilotChoices[key].options, data[key]));
}

export function pilotSummary(data: PilotFeedback) {
  const lesson = trialLessons.find(l => l.id === data.lesson)!;
  const lines = pilotFields.map(key => {
    const {label,options} = pilotChoices[key];
    return label + " " + (options as Record<string,string>)[data[key]];
  });
  return ["Vườn Tin Học · Phiếu dạy thử", lesson.title, ...lines].join("\n");
}
