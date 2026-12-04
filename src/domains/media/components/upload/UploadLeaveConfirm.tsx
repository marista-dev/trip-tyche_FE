import { UPLOAD_GUARD_TEXT, type useUploadGuard } from '@/domains/media/hooks/useUploadGuard';
import ConfirmModal from '@/shared/components/common/Modal/ConfirmModal';

interface UploadLeaveConfirmProps {
    guard: ReturnType<typeof useUploadGuard>;
}

/** 업로드 중에 화면을 떠나려 할 때 묻는다. 나가면 남은 사진을 잃는다. */
const UploadLeaveConfirm = ({ guard }: UploadLeaveConfirmProps) => (
    <ConfirmModal
        open={guard.isLeaveBlocked}
        title={UPLOAD_GUARD_TEXT.leaveTitle}
        description={UPLOAD_GUARD_TEXT.leaveDescription}
        cancelText={UPLOAD_GUARD_TEXT.leaveCancel}
        confirmText={UPLOAD_GUARD_TEXT.leaveConfirm}
        closeModal={guard.stay}
        confirmModal={guard.leave}
        destructive
    />
);

export default UploadLeaveConfirm;
