import { css } from '@emotion/react';

export const GLASS_CONTROL = 52;
export const GLASS_PRIMARY = 64;

/** 흰 바탕 위 컨트롤·입력칸의 회색 막(iOS 시스템 fill) */
export const GLASS_FILL = {
    field: 'rgb(118 118 128 / 0.08)',
    control: 'rgb(118 118 128 / 0.12)',
    controlActive: 'rgb(118 118 128 / 0.24)',
} as const;

export type GlassTone = 'light' | 'dark';

// 지도(light) 위에서는 글자가 읽히도록 막을 두껍게, 사진(dark) 위에서는 사진이 보이도록 옅게. 가장자리 빛과 색 분산은 키운다.
const tone = {
    light: { glass: 'rgb(255 255 255 / 0.55)', active: 'rgb(255 255 255 / 0.75)', shine: 0.7, blur: 14 },
    dark: { glass: 'rgb(30 30 30 / 0.32)', active: 'rgb(70 70 70 / 0.45)', shine: 0.45, blur: 1.5 },
} as const;

/** 지도·사진 위에 뜨는 glisse 컨트롤의 크기와 유리 값. 버튼은 field 계열 변수를 따로 읽어 함께 맞춘다. */
export const glassControls = (theme: GlassTone = 'light') => css`
    --lg-control-size: ${GLASS_CONTROL}px;
    --lg-blur: ${tone[theme].blur}px;
    --lg-glass-dispersion: 1.2;
    --lg-glass: ${tone[theme].glass};
    --lg-rim-shine: ${tone[theme].shine};
    --lg-field-glass: ${tone[theme].glass};
    --lg-field-glass-active: ${tone[theme].active};
    --lg-field-shine: ${tone[theme].shine};
    --lg-field-saturate: 1.5;

    /* 아이콘 크기는 버튼에 --glass-icon을 주어 바꾼다 */
    .lg-button:not([data-variant='filled']) > svg {
        width: var(--glass-icon, 22px);
        height: var(--glass-icon, 22px);
        stroke-width: 2.4;
    }

    .lg-button > svg:is(.lucide-chevron-left, .lucide-chevron-right) {
        stroke-width: 2.8;
    }
`;

/** 버튼과 같은 높이의 상태 캡슐 */
export const glassCaption = css`
    max-width: 100%;
    min-width: 0;
    height: ${GLASS_CONTROL}px;
    border-radius: 999px;
    padding: 0 18px;
    display: flex;
    align-items: center;
    gap: 10px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
`;
