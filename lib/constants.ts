import { LeadChannel, LeadNeed, LeadStage, LeadBudget, ScoreLabel } from './types';

export const STAGE_CONFIG: Record<LeadStage, {
  label: string;
  color: string;
  textColor: string;
  order: number;
}> = {
  new:         { label: 'Lead mới',       color: 'bg-blue-100',   textColor: 'text-blue-800',   order: 0 },
  approaching: { label: 'Đang tiếp cận', color: 'bg-yellow-100', textColor: 'text-yellow-800', order: 1 },
  consulting:  { label: 'Đang tư vấn',   color: 'bg-orange-100', textColor: 'text-orange-800', order: 2 },
  follow_up:   { label: 'Follow-up',     color: 'bg-purple-100', textColor: 'text-purple-800', order: 3 },
  closed_won:  { label: 'Chốt đơn',      color: 'bg-green-100',  textColor: 'text-green-800',  order: 4 },
  closed_lost: { label: 'Đã mất',        color: 'bg-gray-100',   textColor: 'text-gray-600',   order: 5 },
};

export const CHANNEL_CONFIG: Record<LeadChannel, { label: string; points: number }> = {
  facebook_ads:  { label: 'Facebook Ads',  points: 10 },
  google_search: { label: 'Google Search', points: 25 },
  zalo:          { label: 'Zalo / TikTok', points: 8  },
  referral:      { label: 'Referral',      points: 30 },
  tiktok:        { label: 'TikTok',        points: 8  },
  other:         { label: 'Khác',          points: 0  },
};

export const NEED_CONFIG: Record<LeadNeed, { label: string }> = {
  new_career:    { label: 'Nghề mới / Chuyển ngành' },
  upskill:       { label: 'Nâng cao kỹ năng'        },
  certification: { label: 'Lấy chứng chỉ / bằng'   },
  income:        { label: 'Tăng thu nhập'            },
  unclear:       { label: 'Chưa rõ'                  },
};

export const BUDGET_CONFIG: Record<LeadBudget, { label: string }> = {
  under_3m: { label: 'Dưới 3 triệu'  },
  '3_5m':   { label: '3–5 triệu'    },
  '5_10m':  { label: '5–10 triệu'   },
  over_10m: { label: 'Trên 10 triệu' },
  unclear:  { label: 'Chưa rõ'      },
};

export const SCORE_THRESHOLD = {
  HOT: 70,
  COLD: 30,
} as const;

export function getScoreLabel(score: number): ScoreLabel {
  if (score >= SCORE_THRESHOLD.HOT) return 'hot';
  if (score <= SCORE_THRESHOLD.COLD) return 'cold';
  return 'warm';
}

export const SCORE_CONFIG: Record<ScoreLabel, {
  label: string;
  emoji: string;
  color: string;
  action: string;
}> = {
  hot:  { label: 'Lead Nóng', emoji: '🔥', color: 'text-red-600',    action: 'Gọi ngay trong 2h'   },
  warm: { label: 'Lead Ấm',   emoji: '🌡️', color: 'text-yellow-600', action: 'Tiếp tục nurturing'  },
  cold: { label: 'Lead Lạnh', emoji: '❄️', color: 'text-gray-500',   action: 'Chuỗi tự động'       },
};

export const SPIN_CONFIG = {
  s: {
    key: 'spin_s',
    label: 'S',
    title: 'Situation',
    titleVi: 'Tình huống',
    placeholder: 'Học viên đang làm gì? Bao nhiêu tuổi? Background như thế nào?',
    color: 'border-blue-500',
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-700',
    questions: [
      'Hiện tại bạn đang làm ở lĩnh vực nào?',
      'Bạn đã học hoặc làm trong lĩnh vực này được bao lâu?',
      'Trước đây bạn có trải nghiệm học nghề trực tuyến chưa?',
    ],
  },
  p: {
    key: 'spin_p',
    label: 'P',
    title: 'Problem',
    titleVi: 'Vấn đề',
    placeholder: 'Khó khăn, vấn đề chưa giải quyết được?',
    color: 'border-orange-500',
    bgColor: 'bg-orange-50',
    textColor: 'text-orange-700',
    questions: [
      'Bạn đang gặp khó khăn gì trong công việc hiện tại?',
      'Điều gì đang khiến bạn muốn thay đổi hoặc nâng cấp bản thân?',
      'Bạn đã thử cách nào để giải quyết chưa?',
    ],
  },
  i: {
    key: 'spin_i',
    label: 'I',
    title: 'Implication',
    titleVi: 'Hệ quả',
    placeholder: 'Nếu không giải quyết thì sẽ ra sao?',
    color: 'border-red-500',
    bgColor: 'bg-red-50',
    textColor: 'text-red-700',
    questions: [
      'Nếu tình trạng này kéo dài thêm 1 năm, bạn nghĩ điều gì sẽ xảy ra?',
      'Khó khăn này ảnh hưởng thế nào đến thu nhập / gia đình / sự nghiệp?',
      'Bạn có cảm thấy thời gian đang cạn dần không?',
    ],
  },
  n: {
    key: 'spin_n',
    label: 'N',
    title: 'Need-payoff',
    titleVi: 'Giá trị',
    placeholder: 'Học xong họ sẽ được gì? Điều họ mong muốn nhất?',
    color: 'border-green-500',
    bgColor: 'bg-green-50',
    textColor: 'text-green-700',
    questions: [
      'Nếu được giải quyết vấn đề này, cuộc sống của bạn sẽ thay đổi thế nào?',
      'Điều quan trọng nhất bạn muốn đạt được sau khóa học là gì?',
      'Bạn muốn đạt được điều đó trong bao lâu?',
    ],
  },
};

export const OBJECTIONS = [
  {
    id: 'price',
    title: 'Học phí cao quá',
    quote: '"Học phí hơi cao so với mình dự tính..."',
    color: 'border-red-400',
    wrong: 'Đây là mức giá bình thường mà, bạn so sánh với chỗ nào?',
    right: 'Mình hiểu bạn cân nhắc kỹ — đây là khoản đầu tư, không phải chi phí. Nếu sau 3 tháng thu nhập tăng thêm X triệu, học phí có còn là vấn đề không?',
    tip: 'Chuyển từ "chi phí" sang "đầu tư có ROI". Hỏi về thu nhập mong muốn, tính ROI cụ thể.',
  },
  {
    id: 'think',
    title: 'Cần suy nghĩ thêm',
    quote: '"Để mình suy nghĩ thêm đã..."',
    color: 'border-yellow-400',
    wrong: 'OK bạn nghĩ đi rồi báo mình nhé!',
    right: 'Hoàn toàn được — điều gì đang khiến bạn chưa quyết định được? Thường thì đó là [giá / thời gian / chất lượng]. Mình có thể giúp bạn rõ hơn về điểm đó.',
    tip: 'Không để họ "suy nghĩ một mình". Hỏi cụ thể điều gì đang cản lại — đó mới là từ chối thật.',
  },
  {
    id: 'busy',
    title: 'Đang bận, chưa có thời gian',
    quote: '"Mình đang rất bận, chưa có thời gian học..."',
    color: 'border-orange-400',
    wrong: 'Khóa này linh hoạt lắm, bạn học online được!',
    right: 'Mình biết bạn bận — nhưng tại sao bạn lại tìm hiểu về khóa học này đúng lúc đang bận vậy? Chắc có điều gì đó quan trọng hơn đang thúc đẩy bạn đúng không?',
    tip: 'Bận = họ chưa thấy đủ giá trị. Kéo về vấn đề gốc: tại sao họ tìm kiếm giải pháp này ngay bây giờ.',
  },
  {
    id: 'family',
    title: 'Cần hỏi gia đình',
    quote: '"Để mình hỏi chồng / vợ / ba mẹ đã..."',
    color: 'border-purple-400',
    wrong: 'Ừ bạn hỏi đi, xong nhắn mình!',
    right: 'Rất hiểu — quyết định lớn nên có sự đồng thuận. Bạn nghĩ điều gì trong khóa học này sẽ khó thuyết phục người nhà nhất? Mình giúp bạn chuẩn bị câu trả lời.',
    tip: 'Giúp họ "bán" ý tưởng cho gia đình thay vì để họ tự chiến. Bạn là đồng minh, không phải người bán.',
  },
  {
    id: 'compare',
    title: 'So sánh giá với nơi khác',
    quote: '"Chỗ kia rẻ hơn, học phí chỉ X triệu..."',
    color: 'border-blue-400',
    wrong: 'Mình không biết chỗ đó, nhưng học phí chúng mình đã bao gồm...',
    right: 'Hay lắm bạn đã nghiên cứu kỹ — bạn so sánh dựa trên tiêu chí nào quan trọng nhất? Outcome sau khóa học, hay mức học phí?',
    tip: 'Không cạnh tranh về giá. Chuyển cuộc so sánh sang outcome và cam kết đầu ra — đó là điểm khác biệt.',
  },
];

export const SCORING_CRITERIA = {
  info: {
    title: 'Thông tin cung cấp',
    items: [
      { id: 'has_name_phone', label: 'Có họ tên và số điện thoại', points: 15 },
      { id: 'has_email',      label: 'Email thực (không spam)',    points: 10 },
      { id: 'has_job_need',   label: 'Nghề nghiệp và mục tiêu học', points: 20 },
    ],
  },
  channel: {
    title: 'Nguồn kênh tiếp cận',
    items: [
      { id: 'ch_referral', label: 'Referral — học viên giới thiệu', points: 30 },
      { id: 'ch_google',   label: 'Google Search / SEO',            points: 25 },
      { id: 'ch_facebook', label: 'Facebook Ads',                   points: 10 },
      { id: 'ch_zalo',     label: 'Zalo / TikTok',                  points: 8  },
    ],
  },
  behavior: {
    title: 'Hành vi sau tư vấn',
    items: [
      { id: 'asked_price',    label: 'Yêu cầu báo giá cụ thể',    points: 30 },
      { id: 'proactive_msg',  label: 'Nhắn hỏi thêm chủ động',    points: 25 },
      { id: 'email_opened',   label: 'Mở email 2 lần trở lên',     points: 20 },
      { id: 'revisited_page', label: 'Xem lại landing page',       points: 15 },
    ],
  },
};
