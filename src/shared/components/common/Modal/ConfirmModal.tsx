import { Button, Dialog } from 'glisse';

import { glassDialog } from '@/shared/styles/glassOverlay';

export interface ConfirmModalProps {
    title: string;
    description?: string;
    confirmText: string;
    cancelText?: string;
    confirmModal?: () => void;
    closeModal?: () => void;
    /** 없으면 렌더하는 동안 열려 있다 */
    open?: boolean;
    /** 되돌릴 수 없는 동작(나가기·삭제)이면 확인 버튼을 빨갛게 */
    destructive?: boolean;
}

/** 한 가지를 묻는 확인 창. 취소는 버튼으로만 한다(Esc·바깥 누름으로 닫히지 않는다). */
const ConfirmModal = ({
    title,
    description,
    confirmText,
    cancelText,
    confirmModal,
    closeModal,
    open = true,
    destructive = false,
}: ConfirmModalProps) => (
    <Dialog
        open={open}
        dismissible={false}
        onOpenChange={(next) => {
            if (!next) closeModal?.();
        }}
        data-theme='light'
        title={title}
        description={description}
        css={glassDialog}
        actions={
            <>
                {cancelText && <Button onClick={closeModal}>{cancelText}</Button>}
                <Button variant={destructive ? 'glass' : 'filled'} destructive={destructive} onClick={confirmModal}>
                    {confirmText}
                </Button>
            </>
        }
    />
);

export default ConfirmModal;
