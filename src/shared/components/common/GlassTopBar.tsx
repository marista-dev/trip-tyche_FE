import { ReactNode } from 'react';

import { css } from '@emotion/react';
import { Glass } from 'glisse';

import { GLASS_CONTROL, glassCaption, glassControls, GlassTone } from '@/shared/styles/glassControls';

interface GlassTopBarProps {
    /** 아래가 밝은 지도면 light, 사진이면 dark */
    tone?: GlassTone;
    /** 나가기(뒤로·닫기) */
    leading?: ReactNode;
    /** 보조 기능 */
    trailing?: ReactNode;
    /** 가운데 상태. 보통 GlassCaption */
    children?: ReactNode;
    /** 숨기면 흐려지고 눌리지 않는다(사진 확대 중 등) */
    hidden?: boolean;
    zIndex?: number;
}

/** 지도·사진 위 상단 바: 나가기 · 상태 · 보조 기능. 칸은 고정이라 하나가 빠져도 나머지가 자리를 지킨다. */
const GlassTopBar = ({
    tone = 'light',
    leading,
    trailing,
    children,
    hidden = false,
    zIndex = 30,
}: GlassTopBarProps) => (
    <header
        ref={(element) => {
            if (element) element.inert = hidden;
        }}
        aria-hidden={hidden || undefined}
        css={barStyle(tone, hidden, zIndex)}
        data-theme={tone === 'dark' ? 'dark' : undefined}
    >
        {leading && <div css={leadingSlot}>{leading}</div>}
        {children && <div css={centerSlot}>{children}</div>}
        {trailing && <div css={trailingSlot}>{trailing}</div>}
    </header>
);

interface GlassCaptionProps {
    children: ReactNode;
    className?: string;
    /** 바뀔 때 화면 읽기가 읽는다. 자동으로 계속 바뀌는 값이면 끈다. */
    live?: boolean;
}

/** 상단 바 가운데 상태 캡슐. 덧붙인 css가 기본값을 덮는다. */
export const GlassCaption = ({ children, className, live = true }: GlassCaptionProps) => (
    <Glass css={glassCaption} className={className} role={live ? 'status' : undefined}>
        {children}
    </Glass>
);

const barStyle = (tone: GlassTone, hidden: boolean, zIndex: number) => css`
    ${glassControls(tone)};
    position: absolute;
    top: calc(12px + var(--app-safe-top));
    left: 16px;
    right: 16px;
    z-index: ${zIndex};
    display: grid;
    grid-template-columns: ${GLASS_CONTROL}px 1fr ${GLASS_CONTROL}px;
    align-items: center;
    gap: 10px;
    pointer-events: none;
    opacity: ${hidden ? 0 : 1};
    transition: opacity 200ms ease;

    .lg-button {
        pointer-events: ${hidden ? 'none' : 'auto'};
    }
`;

const leadingSlot = css`
    grid-column: 1;
    display: flex;
`;

const centerSlot = css`
    grid-column: 2;
    min-width: 0;
    display: flex;
    justify-content: center;
`;

const trailingSlot = css`
    grid-column: 3;
    display: flex;
`;

export default GlassTopBar;
