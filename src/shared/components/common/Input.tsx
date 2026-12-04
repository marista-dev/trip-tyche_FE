import { forwardRef, useImperativeHandle, useRef } from 'react';

import { css } from '@emotion/react';
import { Input as GlassInput, InputProps as GlassInputProps } from 'glisse';

import { COLORS } from '@/shared/constants/style';
import { useLocalizedLabel } from '@/shared/hooks/useLocalizedLabel';
import { GLASS_FILL } from '@/shared/styles/glassControls';

interface InputProps extends Omit<GlassInputProps, 'value' | 'onValueChange'> {
    value: string;
    onChange: (value: string) => void;
    /** 값이 규칙에 맞지 않을 때: 빨간 테두리 + aria-invalid */
    invalid?: boolean;
}

/** 앱 공통 입력칸. 지우기 버튼은 `clearable`, 앞 아이콘은 `icon`, 뒤 글자·버튼은 `trailing`. */
const Input = forwardRef<HTMLInputElement, InputProps>(({ value, onChange, invalid, ...props }, ref) => {
    const inputRef = useRef<HTMLInputElement>(null);
    useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);
    useLocalizedLabel(inputRef, { selector: '.lg-input-clear', label: '입력 지우기', closest: '.lg-input' });

    return (
        <GlassInput
            ref={inputRef}
            css={[fieldStyle, invalid && invalidStyle]}
            value={value}
            onValueChange={onChange}
            aria-invalid={invalid || undefined}
            {...props}
        />
    );
});

Input.displayName = 'Input';

// 16px 글자: iOS Safari는 16px보다 작은 칸에 포커스하면 화면을 확대한다
const fieldStyle = css`
    --lg-control-size: 44px;
    --lg-control-font: 16px;
    --lg-field-glass: ${GLASS_FILL.field};
    --lg-field-outline: ${COLORS.INPUT_BORDER};
    max-width: none;
`;

// glisse 테두리는 0.5px라 오류가 안 보인다
const invalidStyle = css`
    --lg-field-outline: ${COLORS.TEXT.ERROR};
    --lg-ring: ${COLORS.TEXT.ERROR};
    outline: 1.5px solid ${COLORS.TEXT.ERROR};
    outline-offset: -1.5px;
`;

export default Input;
