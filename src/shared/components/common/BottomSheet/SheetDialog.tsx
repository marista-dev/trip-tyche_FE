import { ReactNode } from 'react';

import { css } from '@emotion/react';
import { Button } from 'glisse';

import BottomSheet from '@/shared/components/common/BottomSheet/BottomSheet';
import { COLORS } from '@/shared/constants/style';
import { GLASS_FILL } from '@/shared/styles/glassControls';

interface SheetAction {
    label: string;
    onClick: () => void;
}

interface SheetDialogProps {
    isOpen: boolean;
    onClose: () => void;
    /** 머리 바 제목(짧게: 로그인, 날짜 확인) */
    label: string;
    /** 큰 제목 위 머리말(예: GUEST PASS) */
    eyebrow?: ReactNode;
    /** 내용 맨 위 큰 제목(질문·안내 한 문장) */
    title: string;
    description?: ReactNode;
    /** 설명과 버튼 사이에 들어갈 내용(혜택 목록, 기간 비교 등) */
    children?: ReactNode;
    primary: SheetAction;
    secondary?: SheetAction;
}

/** 선택을 받는 시트(로그인 유도·날짜 확인). 그만두기는 머리 바 ✕. */
const SheetDialog = ({
    isOpen,
    onClose,
    label,
    eyebrow,
    title,
    description,
    children,
    primary,
    secondary,
}: SheetDialogProps) => {
    return (
        <BottomSheet isOpen={isOpen} onClose={onClose} title={label}>
            <div css={body}>
                {eyebrow && <p css={eyebrowStyle}>{eyebrow}</p>}
                <h3 css={titleStyle}>{title}</h3>
                {description && <p css={descriptionStyle}>{description}</p>}
                {children && <div css={content}>{children}</div>}
                <div css={actions}>
                    <Button variant='filled' css={primaryButton} onClick={() => primary.onClick()}>
                        {primary.label}
                    </Button>
                    {secondary && (
                        <Button css={secondaryButton} onClick={() => secondary.onClick()}>
                            {secondary.label}
                        </Button>
                    )}
                </div>
            </div>
        </BottomSheet>
    );
};

const body = css`
    display: flex;
    flex-direction: column;
    text-align: left;
    padding: 0 4px;
`;

const eyebrowStyle = css`
    margin: 0 0 6px;
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.6px;
    color: ${COLORS.PRIMARY};
`;

const titleStyle = css`
    margin: 0;
    font-size: 21px;
    font-weight: 700;
    letter-spacing: -0.4px;
    line-height: 1.35;
    color: ${COLORS.TEXT.BLACK};
    word-break: keep-all;
`;

const descriptionStyle = css`
    margin: 8px 0 0;
    font-size: 15px;
    line-height: 1.55;
    color: ${COLORS.TEXT.DESCRIPTION};
    word-break: keep-all;

    strong {
        color: ${COLORS.TEXT.BLACK};
    }
`;

const content = css`
    width: 100%;
    margin-top: 20px;
`;

const actions = css`
    width: 100%;
    margin-top: 20px;
    display: flex;
    flex-direction: column;
    gap: 8px;
`;

const buttonBase = css`
    width: 100%;
    font-weight: 600;
`;

const primaryButton = css`
    ${buttonBase};
    --lg-control-size: 52px;
    --lg-control-font: 15px;
    font-weight: 700;
`;

const secondaryButton = css`
    ${buttonBase};
    --lg-field-glass: ${GLASS_FILL.control};
    --lg-field-glass-active: ${GLASS_FILL.controlActive};
    --lg-control-size: 48px;
    --lg-control-font: 14px;
`;

export default SheetDialog;
