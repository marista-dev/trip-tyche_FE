import { ReactNode } from 'react';

import { css } from '@emotion/react';
import { useNavigate } from 'react-router-dom';

import BackButton from '@/shared/components/common/Button/BackButton';

interface HeaderProps {
    title: string;
    subtitle?: string;
    isBackButton?: boolean;
    /** 없으면 이전 화면으로 */
    onBack?: () => void;
    /** 오른쪽 동작 */
    children?: ReactNode;
}

/** 흰 화면의 상단 머리: 뒤로 · 제목(부제) · 동작 */
const Header = ({ title, subtitle, isBackButton, onBack, children }: HeaderProps) => {
    const navigate = useNavigate();

    return (
        <header css={headerStyle}>
            {isBackButton && <BackButton onClick={onBack ?? (() => navigate(-1))} />}
            <div css={titleColumn}>
                <h1 css={titleStyle}>{title}</h1>
                {subtitle && <p css={subtitleStyle}>{subtitle}</p>}
            </div>
            {children && <div css={actionGroup}>{children}</div>}
        </header>
    );
};

const headerStyle = css`
    --lg-control-size: 44px;
    position: sticky;
    top: 0;
    z-index: 30;
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: calc(54px + var(--app-safe-top));
    padding: calc(5px + var(--app-safe-top)) 16px 5px;
    background: #ffffff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.06);
    user-select: none;

    & > .lg-button {
        flex-shrink: 0;
    }
`;

const titleColumn = css`
    flex: 1;
    min-width: 0;
`;

const ellipsis = css`
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
`;

const titleStyle = css`
    ${ellipsis};
    margin: 0;
    font-size: 17px;
    font-weight: 700;
    letter-spacing: -0.3px;
    color: #0f172a;
`;

const subtitleStyle = css`
    ${ellipsis};
    margin: 1px 0 0;
    font-size: 11px;
    color: #888888;
`;

const actionGroup = css`
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
`;

export default Header;
