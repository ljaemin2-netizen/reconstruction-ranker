export const DISTRICTS = [
    {
        id: 1, name: "압구정3구역", location: "강남구 압구정동",
        landValuePerPyeong: 565, postCompletionValue: 250, constructionCost: 10.6,
        totalPostValue: 57220022, totalConstructionCost: 5896076, totalLandValue: 49432688,
        totalHouseholds: 3934, landArea: 240446, far: 300, maxFloors: 65,
        dataDate: "2026.01.31", source: "25.12 고시 기준", priceNote: "조합원 시세 기준",
        sim: {
            memberArea: 217914.16, publicArea: 15491.44, rentalArea: 17011.81,
            rentalPrice: 6, shopTotal: 1322639, grossArea: 427872.02, overheadRate: 0.3,
            prevTotal: 24936338.4,
            defPub: 85, defMem: 83, defCost: 10.6,
            pubSrc: "25.12 분상제 고시", memSrc: "25.12 고시", costSrc: "25.12 고시",
        },
        prevGroups: [
            {
                group: "현대1,2차", types: [
                    { label: "43평", excl: 131.48, hh: 216, prev: 5063 },
                    { label: "53평", excl: 161.19, hh: 180, prev: 7088 },
                    { label: "54평", excl: 172.94, hh: 264, prev: 6928 },
                    { label: "65평", excl: 196.21, hh: 300, prev: 8328 },
                ]
            },
            {
                group: "현대10차", types: [
                    { label: "36평", excl: 108.15, hh: 96, prev: 4337 },
                    { label: "50평", excl: 151.93, hh: 48, prev: 6145 },
                ]
            },
            {
                group: "현대3차", types: [
                    { label: "33평", excl: 82.50, hh: 432, prev: 4091 },
                ]
            },
            {
                group: "현대14차", types: [
                    { label: "32평", excl: 84.98, hh: 388, prev: 4348 },
                ]
            },
            {
                group: "현대13차", types: [
                    { label: "36A평", excl: 105.45, hh: 104, prev: 4660 },
                    { label: "36B평", excl: 108.47, hh: 130, prev: 4660 },
                ]
            },
            {
                group: "현대5차", types: [
                    { label: "35평", excl: 82.23, hh: 224, prev: 4259 },
                ]
            },
            {
                group: "현대6,7차", types: [
                    { label: "48평", excl: 144.70, hh: 560, prev: 5798 },
                    { label: "53평", excl: 157.36, hh: 420, prev: 6373 },
                    { label: "65평", excl: 196.70, hh: 252, prev: 7979 },
                    { label: "80평", excl: 245.20, hh: 56, prev: 9995 },
                ]
            },
            {
                group: "현대4차", types: [
                    { label: "44평", excl: 117.91, hh: 170, prev: 5989 },
                ]
            },
            {
                group: "대림아크로빌", types: [
                    { label: "81평", excl: 232.67, hh: 4, prev: 6467 },
                    { label: "85평", excl: 243.96, hh: 52, prev: 7449 },
                ]
            },
            {
                group: "대림빌라트", types: [
                    { label: "75평", excl: 193.33, hh: 17, prev: 5499 },
                    { label: "93평", excl: 234.75, hh: 2, prev: 6602 },
                ]
            },
            {
                group: "현대빌라트", types: [
                    { label: "83평", excl: 181.81, hh: 17, prev: 5490 },
                    { label: "87평", excl: 217.03, hh: 2, prev: 6403 },
                ]
            },
        ],
        newTypes: [
            { label: "59", excl: 59.9, supM2: 81.1, baseCost: 2036 },
            { label: "84", excl: 84.79, supM2: 113.81, baseCost: 2857 },
            { label: "99", excl: 99.46, supM2: 133.5, baseCost: 3352 },
            { label: "118", excl: 118.5, supM2: 159.06, baseCost: 3994 },
            { label: "134", excl: 134.27, supM2: 180.22, baseCost: 4525 },
            { label: "152", excl: 152.18, supM2: 204.26, baseCost: 5128 },
            { label: "167", excl: 167.89, supM2: 225.35, baseCost: 5658 },
            { label: "187", excl: 187.07, supM2: 251.1, baseCost: 6304 },
            { label: "214", excl: 214.89, supM2: 288.44, baseCost: 7242 },
            { label: "248", excl: 248.74, supM2: 333.88, baseCost: 8383 },
            { label: "187P", excl: 187.45, supM2: 251.61, baseCost: 6317, ph: true },
            { label: "214P", excl: 214.89, supM2: 288.44, baseCost: 7242, ph: true },
            { label: "248P", excl: 248.74, supM2: 333.88, baseCost: 8383, ph: true },
        ],
        rankTypes: [
            { name: "현대1,2차", pyeong: "43평", hh: 216, land: 17.57, prev: 50.63, kb: 66.84 },
            { name: "현대1,2차", pyeong: "53평", hh: 180, land: 21.97, prev: 70.88, kb: 86.17 },
            { name: "현대1,2차", pyeong: "54평", hh: 264, land: 21.97, prev: 69.28, kb: 96.70 },
            { name: "현대1,2차", pyeong: "65평", hh: 300, land: 26.28, prev: 83.28, kb: 120.92 },
            { name: "현대10차", pyeong: "36평", hh: 96, land: 17.66, prev: 43.37, kb: 61.75 },
            { name: "현대10차", pyeong: "50평", hh: 48, land: 25.11, prev: 61.45, kb: 76.75 },
            { name: "현대3차", pyeong: "33평", hh: 432, land: 12.77, prev: 40.91, kb: 56.63 },
            { name: "현대14차", pyeong: "32평", hh: 388, land: 17.54, prev: 43.48, kb: 62.50 },
            { name: "현대13차", pyeong: "36A평", hh: 234, land: 21.85, prev: 46.60, kb: 65.50 },
            { name: "현대5차", pyeong: "35평", hh: 224, land: 17.64, prev: 42.59, kb: 62.00 },
            { name: "현대6,7차", pyeong: "48평", hh: 560, land: 22.39, prev: 57.98, kb: 76.09 },
            { name: "현대6,7차", pyeong: "53평", hh: 420, land: 24.20, prev: 63.73, kb: 85.50 },
            { name: "현대6,7차", pyeong: "65평", hh: 252, land: 30.42, prev: 79.79, kb: 98.84 },
            { name: "현대6,7차", pyeong: "80평", hh: 56, land: 37.75, prev: 99.95, kb: 126.42 },
            { name: "현대4차", pyeong: "44평", hh: 170, land: 36.50, prev: 59.89, kb: 77.50 },
        ],
    },
    {
        id: 2, name: "신반포2단지", location: "서초구 반포동",
        landValuePerPyeong: 441, postCompletionValue: 210, constructionCost: 10,
        totalPostValue: 12801633, totalConstructionCost: 1757297, totalLandValue: 10945605,
        totalHouseholds: 1572, landArea: 49840, far: 437, maxFloors: 49,
        dataDate: "2026.01.26", source: "24.07 고시 기준", priceNote: "조합원 시세 기준",
        sim: {
            memberArea: 58286.16, publicArea: 5667.77, rentalArea: 4577.82,
            rentalPrice: 6, shopTotal: 108990.1, grossArea: 135176.67, overheadRate: 0.3,
            prevTotal: 4571252,
            defPub: 75, defMem: 73.29, defCost: 7.9,
            pubSrc: "24.07 고시", memSrc: "24.07 고시", costSrc: "24.07 고시",
        },
        prevGroups: [
            {
                group: "아파트", types: [
                    { label: "68.91㎡(25평)", excl: 68.91, hh: 336, prev: 2050 },
                    { label: "79.42㎡(29평)", excl: 79.42, hh: 288, prev: 2350 },
                    { label: "92.2㎡(33평)", excl: 92.20, hh: 192, prev: 2870 },
                    { label: "93.71㎡(34평)", excl: 93.71, hh: 144, prev: 2870 },
                    { label: "107.31㎡(39평)", excl: 107.31, hh: 360, prev: 3150 },
                    { label: "135.97㎡(49평)", excl: 135.97, hh: 60, prev: 3850 },
                    { label: "137.66㎡(50평)", excl: 137.66, hh: 96, prev: 3850 },
                    { label: "150.58㎡(55평)", excl: 150.58, hh: 96, prev: 4250 },
                ]
            },
        ],
        newTypes: [
            { label: "65", excl: 59.0, supM2: 88.373, baseCost: 2005 },
            { label: "75", excl: 74.0, supM2: 101.77, baseCost: 2309 },
            { label: "84", excl: 84.0, supM2: 113.408, baseCost: 2573 },
            { label: "94", excl: 94.0, supM2: 126.758, baseCost: 2790 },
            { label: "105", excl: 105.0, supM2: 141.443, baseCost: 3113 },
            { label: "112", excl: 112.0, supM2: 150.788, baseCost: 3284 },
            { label: "126", excl: 126.0, supM2: 169.478, baseCost: 3653 },
            { label: "138", excl: 138.0, supM2: 185.498, baseCost: 3830 },
            { label: "150", excl: 150.0, supM2: 204.518, baseCost: 6960, ph: true },
        ],
        rankTypes: [
            { name: "아파트", pyeong: "68.91㎡", hh: 336, land: 11.21, prev: 20.50, kb: 39.50 },
            { name: "아파트", pyeong: "79.42㎡", hh: 288, land: 13.03, prev: 23.50, kb: 41.50 },
            { name: "아파트", pyeong: "92.2㎡", hh: 192, land: 15.08, prev: 28.70, kb: 48.75 },
            { name: "아파트", pyeong: "93.71㎡", hh: 144, land: 15.08, prev: 28.70, kb: 48.75 },
            { name: "아파트", pyeong: "107.31㎡", hh: 360, land: 17.49, prev: 31.50, kb: 57.75 },
            { name: "아파트", pyeong: "135.97㎡", hh: 60, land: 22.60, prev: 38.50, kb: 65.25 },
            { name: "아파트", pyeong: "137.66㎡", hh: 96, land: 22.60, prev: 38.50, kb: 65.25 },
            { name: "아파트", pyeong: "150.58㎡", hh: 96, land: 25.43, prev: 42.50, kb: 76.75 },
        ],
    },
];
