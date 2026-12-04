import { ReactNode } from 'react';

import { css, SerializedStyles } from '@emotion/react';
import { Modal as GlassModal } from 'glisse';

import { useOverlayFocus } from '@/shared/hooks/useOverlayFocus';
import { glassModal, overlayFocusTarget } from '@/shared/styles/glassOverlay';

interface ModalProps {
    closeModal?: () => void;
    children: ReactNode;
    customStyle?: SerializedStyles;
}

/**
 * 가운데 패널. 렌더하는 동안 열려 있고, 닫으려면 부모가 그리지 않는다.
 * `closeModal`이 없으면 Esc·바깥 누름으로 닫히지 않는다.
 */
const Modal = ({ closeModal, children, customStyle }: ModalProps) => {
    const focus = useOverlayFocus(true);

    return (
        <GlassModal
            open
            dismissible={Boolean(closeModal)}
            closeButton={false}
            onOpenChange={(open) => {
                if (!open) closeModal?.();
            }}
            data-theme='light'
            css={glassModal}
        >
            <div {...focus} css={[overlayFocusTarget, contentStyle, customStyle]}>
                {children}
            </div>
        </GlassModal>
    );
};

const contentStyle = css`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
`;

export default Modal;
