export class tasks {
  tasks: textProcessor[]
  constructor(...tasks: textProcessor[]) {
    this.tasks = tasks
  }
  append(...tasks: textProcessor[]) {
    this.tasks.push(...tasks)
  }
  process(s: string) {
    let output = s
    let first = true
    while (true) {
      for (const task of this.tasks)
        if (first || !task.once()) s = task.process(s)
      if (s === output) return output
      else output = s
      if (first) first = false
    }
  }
  processAll(s: string[]) {
    const output = []
    for (const i of s) {
      const s = this.process(i)
      output.push(s)
    }
    return output
  }
}

export class removeByRegExp implements textProcessor {
  re: RegExp
  constructor(re: RegExp) {
    if (!re.global) re = new RegExp(re, 'g')
    this.re = re
  }
  once() { return false }
  process(s: string) {
    return s.replaceAll(this.re, '')
  }
}

export class extractByRegExp implements textProcessor {
  re: RegExp;
  constructor(re: RegExp) {
    this.re = re;
  }
  once() { return false }
  process(s: string): string {
    const match = s.match(this.re);
    return match ? match[0] : "";
  }
}

export class cut implements textProcessor {
  sep: string
  constructor(sep: string) {
    this.sep = sep
  }
  once() { return true }
  process(s: string) {
    const index = s.indexOf(this.sep)
    if (index === -1) {
      return s
    }
    return s.substring(0, index)
  }
}

export class trim implements textProcessor {
  cutset: string
  constructor(cutset: string) {
    this.cutset = cutset
  }
  once() { return false }
  process(s: string) {
    return s.replaceAll(new RegExp(`^[${this.cutset}]+|[${this.cutset}]+$`, 'g'), '')
  }
}

export class processor implements textProcessor {
  isOnce: boolean
  fn: (s: string) => string
  constructor(once: boolean, fn: (s: string) => string) {
    this.isOnce = once
    this.fn = fn
  }
  once() { return this.isOnce }
  process(s: string) {
    return this.fn(s)
  }
}

export const trimSpace = new processor(false, (s: string) => s.trim())

export const cutSpace = new processor(true, (s: string) => {
  const matches = s.match(/\S+/g)
  if (!matches) {
    return ''
  }
  return matches[0]
})

export const removeParentheses = new tasks(new removeByRegExp(/\([^)]*\)/), new removeByRegExp(/（[^）]*）/))

const escapeRegExp = (s: string) => {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export const removeChaoDai=new removeByRegExp(/秦|西汉|新|东汉|三国|西晋|东晋|十六国|南朝|隋|唐|五代十国|北宋|辽|西夏|金|南宋|元|明|清|中华民国|中华人民共和国/)
export const removeNianHao=new removeByRegExp(/建隆|乾德|开宝|太平兴国|雍熙|端拱|淳化|至道|咸平|景德|大中祥符|天禧|乾兴|天圣|明道|景祐|宝元|康定|庆历|皇祐|至和|嘉祐|治平|熙宁|元丰|元祐|绍圣|元符|建中靖国|崇宁|大观|政和|重和|宣和|靖康|建炎|绍兴|隆兴|乾道|淳熙|绍熙|庆元|嘉泰|开禧|嘉定|宝庆|绍定|端平|嘉熙|淳祐|宝祐|开庆|景定|咸淳|德祐|景炎|祥兴|中统|至元|元贞|大德|至大|皇庆|延祐|至治|泰定|致和|天顺|天历|至顺|元统|至正|宣光|天元|洪武|建文|永乐|洪熙|宣德|正统|景泰|成化|弘治|正德|嘉靖|隆庆|万历|泰昌|天启|崇祯|弘光|隆武|绍武|永历|天命|天聪|崇德|顺治|康熙|雍正|乾隆|嘉庆|道光|咸丰|祺祥|同治|光绪|宣统/)
export const removeDiQu=new removeByRegExp(/北京|天津|河北|山西|内蒙古|辽宁|吉林|黑龙江|上海|江苏|浙江|安徽|福建|江西|山东|河南|湖北|湖南|广东|广西|海南|重庆|四川|贵州|云南|西藏|陕西|甘肃|青海|宁夏|新疆|台湾|香港|澳门/)
