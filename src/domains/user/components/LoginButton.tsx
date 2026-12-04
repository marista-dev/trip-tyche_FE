import { css } from '@emotion/react';

import { FONT_FAMILY } from '@/shared/constants/style';

type ProviderType = 'kakao' | 'google';

interface LoginButtonProps {
    provider: ProviderType;
    onClick: () => void;
}

const LoginButton = ({ provider, onClick }: LoginButtonProps) => {
    const providerConfig = {
        google: {
            text: 'Google 계정으로 시작하기',
            icon: '/google-icon.svg',
        },
        kakao: {
            text: '카카오로 5초안에 시작하기',
            icon: '/kakao-icon.svg',
        },
    };

    // 카카오·구글 브랜드 가이드를 따라야 해서 glisse 버튼을 쓰지 않는다
    return (
        <button type='button' css={loginButtonStyles(provider)} onClick={onClick}>
            <img src={providerConfig[provider].icon} css={iconStyle} alt={`${provider} 로그인`} />
            {providerConfig[provider].text}
        </button>
    );
};

const loginButtonStyles = (provider: ProviderType) => css`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 48px;
    cursor: pointer;
    font-family: ${FONT_FAMILY};
    transition:
        background-color 0.15s ease,
        opacity 0.15s ease;
    -webkit-tap-highlight-color: transparent;
    color: #1d1d1f;
    font-size: 15px;
    font-weight: 500;
    letter-spacing: -0.374px;
    position: relative;
    border-radius: 8px;
    background-color: ${provider === 'kakao' ? '#fee500' : '#ffffff'};
    border: 1px solid ${provider === 'kakao' ? 'transparent' : 'rgba(0,0,0,0.12)'};
    @media (hover: hover) {
        &:hover {
            background-color: ${provider === 'kakao' ? '#fdd835' : '#f5f5f7'};
        }
    }
    &:active {
        opacity: 0.85;
    }
`;

const iconStyle = css`
    position: absolute;
    left: 20px;
    width: 18px;
    height: 18px;
    margin-right: 0px;
`;

export default LoginButton;
