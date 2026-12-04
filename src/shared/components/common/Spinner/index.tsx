import { css } from '@emotion/react';
import { Spinner as GlassSpinner, SpinnerProps as GlassSpinnerProps } from 'glisse';

import { COLORS } from '@/shared/constants/style';

interface SpinnerProps extends GlassSpinnerProps {
    isLightBackGround?: boolean;
}

const Spinner = ({
    isLightBackGround = true,
    size = 'lg',
    'aria-label': ariaLabel = '불러오는 중',
    ...props
}: SpinnerProps) => {
    return <GlassSpinner css={spinner(isLightBackGround)} size={size} aria-label={ariaLabel} {...props} />;
};

const spinner = (isLightBackGround: boolean) => css`
    color: ${isLightBackGround ? COLORS.SECONDARY : COLORS.BACKGROUND.WHITE};
`;

export default Spinner;
