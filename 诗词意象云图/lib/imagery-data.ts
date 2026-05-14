// 中国古代诗词常用意象数据
// 按朝代分类，每个意象包含名称、出现频率等

export interface Imagery {
  name: string;
  frequency: Record<string, number>; // 各朝代出现次数
  category: "自然" | "植物" | "动物" | "人文" | "时间" | "情感";
  meaning: string; // 象征意义
}

export const dynasties = [
  { id: "all", name: "全部", period: "" },
  { id: "xianqin", name: "先秦", period: "约前21世纪-前221年" },
  { id: "hanwei", name: "汉魏", period: "前206年-420年" },
  { id: "tang", name: "唐", period: "618年-907年" },
  { id: "song", name: "宋", period: "960年-1279年" },
  { id: "yuan", name: "元", period: "1271年-1368年" },
  { id: "ming", name: "明", period: "1368年-1644年" },
  { id: "qing", name: "清", period: "1644年-1912年" },
];

export const imageries: Imagery[] = [
  // 自然类意象
  {
    name: "月",
    frequency: { xianqin: 45, hanwei: 120, tang: 380, song: 320, yuan: 85, ming: 150, qing: 180 },
    category: "自然",
    meaning: "思乡、团圆、孤独、永恒",
  },
  {
    name: "风",
    frequency: { xianqin: 60, hanwei: 100, tang: 280, song: 250, yuan: 70, ming: 120, qing: 140 },
    category: "自然",
    meaning: "自由、变化、离别、时光流逝",
  },
  {
    name: "云",
    frequency: { xianqin: 35, hanwei: 80, tang: 220, song: 180, yuan: 55, ming: 90, qing: 110 },
    category: "自然",
    meaning: "漂泊、自由、隐逸",
  },
  {
    name: "雨",
    frequency: { xianqin: 40, hanwei: 90, tang: 260, song: 240, yuan: 65, ming: 110, qing: 130 },
    category: "自然",
    meaning: "愁绪、离别、生机",
  },
  {
    name: "雪",
    frequency: { xianqin: 20, hanwei: 45, tang: 150, song: 180, yuan: 60, ming: 85, qing: 95 },
    category: "自然",
    meaning: "纯洁、高雅、凄凉",
  },
  {
    name: "山",
    frequency: { xianqin: 55, hanwei: 110, tang: 300, song: 280, yuan: 80, ming: 140, qing: 160 },
    category: "自然",
    meaning: "稳重、隐逸、阻隔、思念",
  },
  {
    name: "水",
    frequency: { xianqin: 70, hanwei: 130, tang: 320, song: 290, yuan: 85, ming: 150, qing: 170 },
    category: "自然",
    meaning: "时光、愁绪、离别、柔情",
  },
  {
    name: "江",
    frequency: { xianqin: 30, hanwei: 85, tang: 240, song: 200, yuan: 60, ming: 100, qing: 120 },
    category: "自然",
    meaning: "离别、漂泊、壮阔",
  },
  {
    name: "河",
    frequency: { xianqin: 45, hanwei: 70, tang: 180, song: 150, yuan: 45, ming: 80, qing: 90 },
    category: "自然",
    meaning: "阻隔、思念、永恒",
  },
  {
    name: "霜",
    frequency: { xianqin: 15, hanwei: 40, tang: 120, song: 100, yuan: 35, ming: 55, qing: 65 },
    category: "自然",
    meaning: "凄凉、岁月、高洁",
  },
  {
    name: "露",
    frequency: { xianqin: 25, hanwei: 50, tang: 140, song: 110, yuan: 40, ming: 60, qing: 70 },
    category: "自然",
    meaning: "短暂、纯净、晨曦",
  },
  {
    name: "日",
    frequency: { xianqin: 50, hanwei: 90, tang: 200, song: 170, yuan: 50, ming: 90, qing: 100 },
    category: "自然",
    meaning: "光明、时光、希望",
  },
  {
    name: "星",
    frequency: { xianqin: 20, hanwei: 35, tang: 90, song: 80, yuan: 25, ming: 45, qing: 55 },
    category: "自然",
    meaning: "永恒、孤独、思念",
  },
  // 植物类意象
  {
    name: "柳",
    frequency: { xianqin: 25, hanwei: 60, tang: 250, song: 200, yuan: 55, ming: 95, qing: 110 },
    category: "植物",
    meaning: "离别、依依不舍、春天",
  },
  {
    name: "花",
    frequency: { xianqin: 40, hanwei: 100, tang: 350, song: 320, yuan: 90, ming: 160, qing: 190 },
    category: "植物",
    meaning: "美好、青春、短暂、爱情",
  },
  {
    name: "梅",
    frequency: { xianqin: 15, hanwei: 35, tang: 120, song: 200, yuan: 55, ming: 90, qing: 100 },
    category: "植物",
    meaning: "高洁、坚强、孤傲",
  },
  {
    name: "菊",
    frequency: { xianqin: 10, hanwei: 45, tang: 100, song: 150, yuan: 45, ming: 75, qing: 85 },
    category: "植物",
    meaning: "隐逸、高洁、坚贞",
  },
  {
    name: "竹",
    frequency: { xianqin: 20, hanwei: 50, tang: 130, song: 160, yuan: 50, ming: 85, qing: 95 },
    category: "植物",
    meaning: "正直、坚韧、虚心",
  },
  {
    name: "松",
    frequency: { xianqin: 25, hanwei: 55, tang: 140, song: 130, yuan: 40, ming: 70, qing: 80 },
    category: "植物",
    meaning: "坚贞、长寿、高洁",
  },
  {
    name: "兰",
    frequency: { xianqin: 30, hanwei: 45, tang: 90, song: 110, yuan: 35, ming: 60, qing: 70 },
    category: "植物",
    meaning: "高雅、君子、幽静",
  },
  {
    name: "莲",
    frequency: { xianqin: 15, hanwei: 40, tang: 110, song: 140, yuan: 40, ming: 70, qing: 80 },
    category: "植物",
    meaning: "纯洁、出淤泥而不染",
  },
  {
    name: "荷",
    frequency: { xianqin: 20, hanwei: 50, tang: 130, song: 120, yuan: 35, ming: 65, qing: 75 },
    category: "植物",
    meaning: "纯洁、君子、夏天",
  },
  {
    name: "草",
    frequency: { xianqin: 35, hanwei: 70, tang: 180, song: 150, yuan: 45, ming: 80, qing: 90 },
    category: "植物",
    meaning: "离别、荒凉、生命力",
  },
  {
    name: "叶",
    frequency: { xianqin: 25, hanwei: 55, tang: 140, song: 120, yuan: 35, ming: 60, qing: 70 },
    category: "植物",
    meaning: "秋天、凋零、离别",
  },
  {
    name: "桃",
    frequency: { xianqin: 20, hanwei: 45, tang: 120, song: 100, yuan: 30, ming: 55, qing: 65 },
    category: "植物",
    meaning: "春天、爱情、美好",
  },
  // 动物类意象
  {
    name: "雁",
    frequency: { xianqin: 20, hanwei: 55, tang: 180, song: 150, yuan: 45, ming: 75, qing: 85 },
    category: "动物",
    meaning: "思乡、离别、书信",
  },
  {
    name: "燕",
    frequency: { xianqin: 15, hanwei: 45, tang: 150, song: 130, yuan: 40, ming: 70, qing: 80 },
    category: "动物",
    meaning: "春天、爱情、时光流逝",
  },
  {
    name: "鸟",
    frequency: { xianqin: 40, hanwei: 80, tang: 200, song: 170, yuan: 50, ming: 90, qing: 100 },
    category: "动物",
    meaning: "自由、孤独、归隐",
  },
  {
    name: "蝉",
    frequency: { xianqin: 10, hanwei: 30, tang: 90, song: 80, yuan: 25, ming: 45, qing: 55 },
    category: "动物",
    meaning: "高洁、夏天、短暂",
  },
  {
    name: "鹤",
    frequency: { xianqin: 15, hanwei: 35, tang: 100, song: 120, yuan: 35, ming: 60, qing: 70 },
    category: "动物",
    meaning: "长寿、隐逸、高洁",
  },
  {
    name: "鸿",
    frequency: { xianqin: 20, hanwei: 45, tang: 120, song: 100, yuan: 30, ming: 55, qing: 65 },
    category: "动物",
    meaning: "离别、志向高远、书信",
  },
  {
    name: "马",
    frequency: { xianqin: 35, hanwei: 70, tang: 160, song: 120, yuan: 50, ming: 80, qing: 85 },
    category: "动物",
    meaning: "奔腾、壮志、边塞",
  },
  {
    name: "鱼",
    frequency: { xianqin: 25, hanwei: 50, tang: 110, song: 100, yuan: 30, ming: 55, qing: 60 },
    category: "动物",
    meaning: "自由、书信、丰收",
  },
  {
    name: "蝶",
    frequency: { xianqin: 10, hanwei: 25, tang: 80, song: 90, yuan: 30, ming: 50, qing: 60 },
    category: "动物",
    meaning: "爱情、自由、梦幻",
  },
  {
    name: "鸦",
    frequency: { xianqin: 10, hanwei: 25, tang: 70, song: 60, yuan: 25, ming: 40, qing: 50 },
    category: "动物",
    meaning: "凄凉、黄昏、孤寂",
  },
  // 人文类意象
  {
    name: "酒",
    frequency: { xianqin: 30, hanwei: 90, tang: 300, song: 250, yuan: 80, ming: 140, qing: 160 },
    category: "人文",
    meaning: "愁绪、豪情、友情",
  },
  {
    name: "剑",
    frequency: { xianqin: 25, hanwei: 60, tang: 150, song: 100, yuan: 45, ming: 80, qing: 70 },
    category: "人文",
    meaning: "壮志、侠义、报国",
  },
  {
    name: "琴",
    frequency: { xianqin: 20, hanwei: 45, tang: 100, song: 110, yuan: 35, ming: 60, qing: 70 },
    category: "人文",
    meaning: "高雅、知己、隐逸",
  },
  {
    name: "书",
    frequency: { xianqin: 15, hanwei: 35, tang: 80, song: 100, yuan: 30, ming: 55, qing: 65 },
    category: "人文",
    meaning: "学识、思念、传承",
  },
  {
    name: "舟",
    frequency: { xianqin: 20, hanwei: 50, tang: 140, song: 120, yuan: 40, ming: 70, qing: 80 },
    category: "人文",
    meaning: "漂泊、离别、归隐",
  },
  {
    name: "楼",
    frequency: { xianqin: 15, hanwei: 40, tang: 120, song: 130, yuan: 40, ming: 70, qing: 80 },
    category: "人文",
    meaning: "思念、孤独、登高望远",
  },
  {
    name: "亭",
    frequency: { xianqin: 10, hanwei: 30, tang: 90, song: 100, yuan: 35, ming: 60, qing: 70 },
    category: "人文",
    meaning: "送别、休憩、雅致",
  },
  {
    name: "桥",
    frequency: { xianqin: 15, hanwei: 35, tang: 100, song: 90, yuan: 30, ming: 50, qing: 60 },
    category: "人文",
    meaning: "相会、离别、牵挂",
  },
  {
    name: "灯",
    frequency: { xianqin: 10, hanwei: 25, tang: 80, song: 90, yuan: 30, ming: 55, qing: 65 },
    category: "人文",
    meaning: "孤独、思念、温暖",
  },
  {
    name: "笛",
    frequency: { xianqin: 10, hanwei: 30, tang: 100, song: 80, yuan: 25, ming: 45, qing: 55 },
    category: "人文",
    meaning: "思乡、离愁、边塞",
  },
  // 时间类意象
  {
    name: "春",
    frequency: { xianqin: 45, hanwei: 100, tang: 280, song: 250, yuan: 70, ming: 130, qing: 150 },
    category: "时间",
    meaning: "生机、希望、爱情、短暂",
  },
  {
    name: "秋",
    frequency: { xianqin: 40, hanwei: 90, tang: 260, song: 240, yuan: 65, ming: 120, qing: 140 },
    category: "时间",
    meaning: "萧瑟、悲凉、思念、成熟",
  },
  {
    name: "夜",
    frequency: { xianqin: 35, hanwei: 80, tang: 220, song: 200, yuan: 55, ming: 100, qing: 120 },
    category: "时间",
    meaning: "孤独、思念、宁静",
  },
  {
    name: "暮",
    frequency: { xianqin: 20, hanwei: 50, tang: 140, song: 120, yuan: 35, ming: 65, qing: 75 },
    category: "时间",
    meaning: "迟暮、离别、惆怅",
  },
  {
    name: "晨",
    frequency: { xianqin: 15, hanwei: 35, tang: 90, song: 80, yuan: 25, ming: 45, qing: 55 },
    category: "时间",
    meaning: "希望、新生、清新",
  },
  {
    name: "夕",
    frequency: { xianqin: 20, hanwei: 45, tang: 120, song: 100, yuan: 30, ming: 55, qing: 65 },
    category: "时间",
    meaning: "离别、惆怅、思念",
  },
  // 情感类意象
  {
    name: "愁",
    frequency: { xianqin: 25, hanwei: 70, tang: 200, song: 220, yuan: 65, ming: 110, qing: 130 },
    category: "情感",
    meaning: "忧愁、思念、离别之苦",
  },
  {
    name: "泪",
    frequency: { xianqin: 20, hanwei: 55, tang: 150, song: 140, yuan: 45, ming: 80, qing: 95 },
    category: "情感",
    meaning: "悲伤、思念、感动",
  },
  {
    name: "梦",
    frequency: { xianqin: 25, hanwei: 60, tang: 180, song: 200, yuan: 55, ming: 95, qing: 110 },
    category: "情感",
    meaning: "思念、虚幻、理想",
  },
  {
    name: "恨",
    frequency: { xianqin: 15, hanwei: 40, tang: 110, song: 120, yuan: 35, ming: 60, qing: 70 },
    category: "情感",
    meaning: "遗憾、怨恨、离愁",
  },
  {
    name: "思",
    frequency: { xianqin: 30, hanwei: 75, tang: 190, song: 180, yuan: 50, ming: 90, qing: 105 },
    category: "情感",
    meaning: "思念、思考、眷恋",
  },
  {
    name: "情",
    frequency: { xianqin: 25, hanwei: 60, tang: 170, song: 180, yuan: 50, ming: 90, qing: 100 },
    category: "情感",
    meaning: "爱情、友情、真情",
  },
];

// 计算某朝代的意象频率
export function getFrequencyForDynasty(imagery: Imagery, dynastyId: string): number {
  if (dynastyId === "all") {
    return Object.values(imagery.frequency).reduce((sum, val) => sum + val, 0);
  }
  return imagery.frequency[dynastyId] || 0;
}

// 获取某朝代的所有意象并按频率排序
export function getImageriesForDynasty(dynastyId: string): Array<Imagery & { totalFrequency: number }> {
  return imageries
    .map((img) => ({
      ...img,
      totalFrequency: getFrequencyForDynasty(img, dynastyId),
    }))
    .filter((img) => img.totalFrequency > 0)
    .sort((a, b) => b.totalFrequency - a.totalFrequency);
}

// 获取最大频率（用于计算字号比例）
export function getMaxFrequency(dynastyId: string): number {
  const imageryList = getImageriesForDynasty(dynastyId);
  return imageryList.length > 0 ? imageryList[0].totalFrequency : 1;
}
