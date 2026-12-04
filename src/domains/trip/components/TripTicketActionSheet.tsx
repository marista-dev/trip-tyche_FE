import { css } from '@emotion/react';
import { ChevronRight, Edit, Image, Lock, Share2, Trash2 } from 'lucide-react';

import { getTicketView } from '@/domains/trip/ticketView';
import BottomSheet from '@/shared/components/common/BottomSheet';
import { COLORS } from '@/shared/constants/style';

interface ActionSheetTrip {
    tripTitle: string;
    country: string;
    coverPhoto?: string;
    startDate?: string;
    endDate?: string;
}

interface TripTicketActionSheetProps {
    open: boolean;
    onClose: () => void;
    trip: ActionSheetTrip;
    isOwner: boolean;
    isGuest: boolean;
    isCompletedTrip: boolean;
    handler: {
        edit: (isCompletedTrip: boolean) => void;
        images: () => void;
        delete: () => void;
    };
    onShare: () => void;
    /** 게스트가 잠긴 동작을 눌렀을 때 */
    onLocked: (id: LockedAction) => void;
}

type ActionId = 'edit' | 'photo' | 'share' | 'delete';
type LockedAction = Extract<ActionId, 'share' | 'delete'>;
type ActionMode = 'owner' | 'shared' | 'guest';
interface ActionCopy {
    label: string;
    sub: string;
    tone: 'default' | 'danger';
    locked?: boolean;
}

const ACTION_BASE: { id: ActionId; Icon: typeof Edit }[] = [
    { id: 'edit', Icon: Edit },
    { id: 'photo', Icon: Image },
    { id: 'share', Icon: Share2 },
    { id: 'delete', Icon: Trash2 },
];

const LOGIN_REQUIRED = '로그인하면 사용할 수 있어요';

// 게스트는 체험 여행의 소유자지만 쓰기 권한이 없다 — 보기는 열고 쓰기는 잠근다.
const ACTION_COPY: Record<ActionMode, Record<ActionId, ActionCopy>> = {
    owner: {
        edit: { label: '여행 정보 수정', sub: '제목, 날짜, 해시태그', tone: 'default' },
        photo: { label: '사진 관리', sub: '추가 · 삭제 · 위치 수정', tone: 'default' },
        share: { label: '친구에게 공유', sub: '링크 복사 또는 앱으로 보내기', tone: 'default' },
        delete: { label: '여행 삭제', sub: '복구할 수 없어요', tone: 'danger' },
    },
    shared: {
        edit: { label: '정보 보기', sub: '제목, 날짜, 해시태그', tone: 'default' },
        photo: { label: '사진 보기', sub: '추가 · 삭제 · 위치 수정', tone: 'default' },
        share: { label: '공유 정보', sub: '링크 복사 또는 앱으로 보내기', tone: 'default' },
        delete: { label: '공유 해제', sub: '이 티켓에 더 이상 접근할 수 없어요', tone: 'danger' },
    },
    guest: {
        edit: { label: '정보 보기', sub: '제목, 날짜, 해시태그', tone: 'default' },
        photo: { label: '사진 보기', sub: '지도 위 사진과 날짜별 기록', tone: 'default' },
        share: { label: '친구에게 공유', sub: LOGIN_REQUIRED, tone: 'default', locked: true },
        delete: { label: '여행 삭제', sub: LOGIN_REQUIRED, tone: 'default', locked: true },
    },
};

const TripTicketActionSheet = ({ open, onClose, ...rest }: TripTicketActionSheetProps) => (
    <BottomSheet isOpen={open} onClose={onClose} title='여행 옵션' maxHeight='75vh'>
        <ActionSheetBody onClose={onClose} {...rest} />
    </BottomSheet>
);

type ActionSheetBodyProps = Omit<TripTicketActionSheetProps, 'open'>;

const ActionSheetBody = ({
    onClose,
    trip,
    isOwner,
    isGuest,
    isCompletedTrip,
    handler,
    onShare,
    onLocked,
}: ActionSheetBodyProps) => {
    const { routeText, isDayTrip } = getTicketView(trip, { completed: isCompletedTrip });

    const mode: ActionMode = isGuest ? 'guest' : isOwner ? 'owner' : 'shared';
    const actions = ACTION_BASE.map(({ id, Icon }) => ({ id, Icon, ...ACTION_COPY[mode][id] }));

    const handleAction = (id: ActionId) => {
        onClose();
        if (ACTION_COPY[mode][id].locked) {
            onLocked(id as LockedAction);
            return;
        }
        if (id === 'edit') handler.edit(isCompletedTrip);
        if (id === 'photo') handler.images();
        if (id === 'share') onShare();
        if (id === 'delete') handler.delete();
    };

    return (
        <>
            <div css={headerStyle}>
                <div css={coverStyle}>
                    {trip.coverPhoto && <img src={trip.coverPhoto} alt='' css={coverImageStyle} />}
                </div>
                <div css={headerTextStyle}>
                    <div css={eyebrowStyle}>
                        {routeText}
                        {isDayTrip && ' · 당일여행'}
                    </div>
                    <div css={titleStyle}>{trip.tripTitle}</div>
                </div>
            </div>

            <ul css={listStyle}>
                {actions.map((action, i) => {
                    const isDanger = action.tone === 'danger';
                    return (
                        <li key={action.id}>
                            {i === actions.length - 1 && <div css={dividerStyle} />}
                            <button type='button' onClick={() => handleAction(action.id)} css={rowStyle}>
                                <div css={iconTileStyle(isDanger)}>
                                    <action.Icon size={18} strokeWidth={2} />
                                </div>
                                <div css={rowTextStyle}>
                                    <div css={rowLabelStyle(isDanger)}>{action.label}</div>
                                    <div css={rowSubStyle}>{action.sub}</div>
                                </div>
                                {action.locked ? (
                                    <span aria-label='로그인 필요' css={lockBadgeStyle}>
                                        <Lock size={11} strokeWidth={2.5} aria-hidden='true' />
                                        로그인
                                    </span>
                                ) : (
                                    !isDanger && (
                                        <ChevronRight size={16} strokeWidth={2.2} color='rgba(15, 23, 42, 0.25)' />
                                    )
                                )}
                            </button>
                        </li>
                    );
                })}
            </ul>
        </>
    );
};

const headerStyle = css`
    padding: 0 0 16px;
    border-bottom: 1px solid rgba(15, 23, 42, 0.08);
    display: flex;
    align-items: center;
    gap: 12px;
`;

const coverStyle = css`
    width: 44px;
    height: 44px;
    border-radius: 10px;
    overflow: hidden;
    flex-shrink: 0;
    background: ${COLORS.BACKGROUND.GRAY};
`;

const coverImageStyle = css`
    width: 100%;
    height: 100%;
    object-fit: cover;
`;

const headerTextStyle = css`
    min-width: 0;
    flex: 1;
`;

const eyebrowStyle = css`
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: ${COLORS.PRIMARY};
    margin-bottom: 3px;
`;

const titleStyle = css`
    font-size: 15px;
    font-weight: 700;
    color: ${COLORS.TICKET_BAND};
    letter-spacing: -0.2px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`;

const listStyle = css`
    list-style: none;
    margin: 0;
    padding: 6px 0;
`;

const rowStyle = css`
    width: calc(100% + 16px);
    margin: 0 -8px;
    border: none;
    background: none;
    border-radius: 14px;
    padding: 12px 8px;
    display: flex;
    align-items: center;
    gap: 14px;
    cursor: pointer;
    text-align: left;
    font-family: inherit;
    -webkit-tap-highlight-color: transparent;

    &:active {
        background: rgba(15, 23, 42, 0.06);
    }

    @media (hover: hover) {
        &:hover {
            background: rgba(15, 23, 42, 0.06);
        }
    }
`;

const iconTileStyle = (isDanger: boolean) => css`
    width: 38px;
    height: 38px;
    border-radius: 10px;
    background: ${isDanger ? 'rgba(239, 68, 68, 0.1)' : 'rgba(15, 23, 42, 0.05)'};
    color: ${isDanger ? COLORS.TEXT.ERROR : COLORS.TICKET_BAND};
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
`;

const rowTextStyle = css`
    flex: 1;
    min-width: 0;
`;

const rowLabelStyle = (isDanger: boolean) => css`
    font-size: 14px;
    font-weight: 600;
    color: ${isDanger ? COLORS.TEXT.ERROR : COLORS.TICKET_BAND};
    letter-spacing: -0.2px;
`;

const rowSubStyle = css`
    font-size: 11px;
    color: ${COLORS.TEXT.SECONDARY};
    margin-top: 1px;
`;

const lockBadgeStyle = css`
    display: inline-flex;
    align-items: center;
    gap: 3px;
    padding: 4px 8px;
    border-radius: 999px;
    background: ${COLORS.BACKGROUND.PRIMARY_LIGHT};
    color: ${COLORS.PRIMARY};
    font-size: 11px;
    font-weight: 700;
    flex-shrink: 0;
`;

const dividerStyle = css`
    height: 1px;
    margin: 4px 0;
    background: rgba(15, 23, 42, 0.08);
`;

export default TripTicketActionSheet;
