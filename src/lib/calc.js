export function fmt(n, d = 0) {
    if (n == null) return "-";
    return n.toLocaleString("ko-KR", { minimumFractionDigits: d, maximumFractionDigits: d });
}

export function fmtJo(m) {
    const e = m / 100;
    if (e >= 10000) return `${Math.floor(e / 10000)}조 ${fmt(Math.round(e % 10000))}억`;
    return `${fmt(Math.round(e))}억`;
}

export function fmtEok(million) {
    const e = million / 100;
    if (Math.abs(e) >= 1) return `${fmt(e, 0)}억`;
    return `${fmt(million, 0)}백만`;
}

export function calcRatio(s, pub, mem, cost) {
    const memT = s.memberArea * mem;
    const pubT = s.publicArea * pub;
    const renT = s.rentalArea * s.rentalPrice;
    const postT = memT + pubT + renT + s.shopTotal;
    const cst = s.grossArea * cost;
    const oh = cst * s.overheadRate;
    const bizT = cst + oh;
    return { postT, bizT, ratio: (postT - bizT) / s.prevTotal, memT, pubT, renT, cst, oh };
}
