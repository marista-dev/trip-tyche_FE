import { css } from '@emotion/react';

import { COLORS } from '@/shared/constants/style';
import { GLASS_FILL } from '@/shared/styles/glassControls';

/*
 * glisse 시트·다이얼로그·모달 공통.
 * 제자리에서 그려지는 <dialog>라 조상의 pointer-events: none을 물려받지 않게 되돌린다.
 */
const overlayBase = css`
    --lg-fill: ${COLORS.PRIMARY};
    pointer-events: auto;
`;

/** useOverlayFocus로 포커스를 받는 내용 상자. 프로그램이 옮긴 포커스라 링을 그리지 않는다. */
export const overlayFocusTarget = css`
    &:focus,
    &:focus-visible {
        outline: none;
        box-shadow: none;
    }
`;

const PANEL_ROOM = 'calc(100% - 2 * var(--lg-sheet-inset, var(--lg-sheet-gap)) - 18px)';

// 키보드에 맞춰 줄어드는 dvh를 뒤에 한 번 더 쓴다(모르는 브라우저는 앞의 vh).
const maxHeightOf = (value: string) =>
    `max-height: min(${value}, ${PANEL_ROOM}); max-height: min(${value.replace(/vh$/, 'dvh')}, ${PANEL_ROOM});`;

interface GlassSheetOptions {
    maxHeight?: string;
    /** 고정 높이 시트: 내용이 남은 높이를 채우도록 flex 열로 놓는다 */
    fill?: boolean;
}

/**
 * 불투명 흰 시트. 머리 바는 ✕(왼쪽) · 제목 · 완료(오른쪽).
 * 아래 간격은 --app-safe-bottom을 쓴다 — glisse는 env()만 읽는데 구형 Android WebView는 0을 준다.
 */
export const glassSheet = ({ maxHeight, fill }: GlassSheetOptions = {}) => css`
    ${overlayBase};
    --lg-sheet-width: 428px;

    & .lg-sheet-panel.lg-glass {
        --lg-glass: #fff;
        background-image: none;
        -webkit-backdrop-filter: none;
        backdrop-filter: none;
        box-shadow: 0 12px 40px rgb(15 23 42 / 0.18);
        color: ${COLORS.TEXT.BLACK};
        bottom: max(
            var(--lg-sheet-inset, var(--lg-sheet-gap)),
            var(--app-safe-bottom, env(safe-area-inset-bottom, 0px))
        );
        ${maxHeight && maxHeightOf(maxHeight)}
    }

    & .lg-sheet-panel > .lg-drawn {
        display: none;
    }

    & .lg-sheet-bar {
        --lg-field-glass: ${GLASS_FILL.control};
        --lg-field-glass-active: ${GLASS_FILL.controlActive};
        --lg-field-shine: 0;
    }

    & .lg-sheet-bar > .lg-sheet-close {
        grid-column: 1;
        justify-self: start;
        color: ${COLORS.TEXT.BLACK};
    }

    & .lg-sheet-title {
        letter-spacing: -0.2px;
    }

    & .lg-sheet-action .lg-button {
        font-weight: 600;
    }

    ${fill &&
    `& .lg-sheet-body {
        display: flex;
        flex-direction: column;
    }`}
`;

/** 확인 창. glisse 기본(13px 글자, 40px 버튼)은 데스크톱 크기라 키운다. 설명의 '\n'은 줄바꿈으로 살린다. */
export const glassDialog = css`
    ${overlayBase};
    --lg-dialog-width: 340px;
    --lg-control-size: 48px;
    --lg-control-font: 15px;

    &.lg-dialog .lg-dialog-title {
        font-size: 17px;
        line-height: 1.35;
        word-break: keep-all;
    }

    &.lg-dialog .lg-dialog-description {
        font-size: 14px;
        line-height: 1.5;
        white-space: pre-line;
        word-break: keep-all;
    }
`;

export const glassModal = css`
    ${overlayBase};
    --lg-modal-width: 360px;
`;
