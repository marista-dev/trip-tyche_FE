import { css } from '@emotion/react';
import { Button as GlassButton, ButtonProps as GlassButtonProps } from 'glisse';

import { COLORS } from '@/shared/constants/style';

interface ButtonProps extends Omit<GlassButtonProps, 'variant' | 'destructive' | 'loading'> {
    text?: string;
    isLoading?: boolean;
    loadingText?: string;
}

/** 화면 아래 꽉 찬 주 동작 버튼 */
const Button = ({ text, children, isLoading = false, loadingText, disabled, ...props }: ButtonProps) => {
    const label = text ?? children;

    return (
        <GlassButton css={baseStyles} variant='filled' loading={isLoading} disabled={disabled && !isLoading} {...props}>
            {isLoading ? (loadingText ?? label) : label}
        </GlassButton>
    );
};

const baseStyles = css`
    --lg-fill: ${COLORS.PRIMARY};
    --lg-control-size: 48px;
    --lg-control-font: 17px;
    width: 100%;
    letter-spacing: -0.374px;
`;

export default Button;
