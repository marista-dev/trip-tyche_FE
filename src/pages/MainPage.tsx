import { useEffect, useState } from 'react';

import { css, keyframes } from '@emotion/react';
import { useQueryClient } from '@tanstack/react-query';
import { Button, Glass } from 'glisse';
import { Globe, MessageCircleMore, Settings, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { prefetchStubCurl } from '@/domains/trip/components/ticket/stubCurl/loadStubCurl';
import TripTicket from '@/domains/trip/components/TripTicket';
import { useTripTicketList } from '@/domains/trip/hooks/queries';
import { invalidateTripLists } from '@/domains/trip/queryKeys';
import { getTicketView } from '@/domains/trip/ticketView';
import { Trip } from '@/domains/trip/types';
import { useSummary } from '@/domains/user/hooks/queries';
import { useMemberOnly } from '@/domains/user/hooks/useMemberOnly';
import useUserStore from '@/domains/user/stores/useUserStore';
import { ANALYTICS_EVENTS, track } from '@/libs/analytics';
import { tripAPI } from '@/libs/apis';
import { toResult } from '@/libs/apis/shared/utils';
import Indicator from '@/shared/components/common/Spinner/Indicator';
import { ROUTES } from '@/shared/constants/route';
import { STORAGE_KEYS } from '@/shared/constants/storage';
import { COLORS } from '@/shared/constants/style';
import { useMapScript } from '@/shared/hooks/useMapScript';
import { useToastStore } from '@/shared/stores/useToastStore';
import { GLASS_CONTROL, glassControls } from '@/shared/styles/glassControls';

const MainPage = () => {
    const userInfo = useUserStore((state) => state.userInfo);
    const requireMember = useMemberOnly();
    const login = useUserStore((state) => state.login);
    const showToast = useToastStore((state) => state.showToast);
    useMapScript(); // TripRoutePage 진입 전 Google Maps 스크립트 백그라운드 로드

    // socket 이벤트로 invalidate되면 새 데이터로 store를 동기화한다.
    // 인증 실패 처리는 interceptor + RequireAuth가 책임지므로 여기서는 success 분기만 처리.
    const { data: summaryResult } = useSummary();
    useEffect(() => {
        if (summaryResult?.success) login(summaryResult.data);
    }, [summaryResult, login]);

    // 페이지 첫 렌더링 완료 후 trip 목록 fetch — 렌더링 전에 BE 트리거가 발화하는 것을 방지
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
    }, []);
    // RequireAuth가 authenticated 상태에서만 렌더하므로 userInfo는 항상 truthy.
    const shouldFetchTrips = mounted && !!userInfo;
    const { data: myTrips, isLoading: isTripsLoading } = useTripTicketList(shouldFetchTrips);

    const hasDayPass =
        !!myTrips?.success &&
        myTrips.data.some((trip) => getTicketView(trip, { completed: !!trip.confirmed }).isDayTrip);
    useEffect(() => {
        if (hasDayPass) return prefetchStubCurl();
    }, [hasDayPass]);

    const [pendingCheckDone, setPendingCheckDone] = useState(false);
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    useEffect(() => {
        sessionStorage.removeItem(STORAGE_KEYS.IMAGE_DATES);
        sessionStorage.removeItem(STORAGE_KEYS.CINEMATIC_RESUME_IDX);
    }, []);

    useEffect(() => {
        if (!myTrips?.success) return;
        setPendingCheckDone(true);
    }, [myTrips]);

    const createNewTrip = async () => {
        const result = await toResult(() => tripAPI.createNewTrip());
        if (result.success) {
            void invalidateTripLists(queryClient);
            // 여행 생성 퍼널 집계. 실패한 생성은 세지 않도록 success 분기 안에서만 보낸다.
            track(ANALYTICS_EVENTS.TRIP_CREATED);
            const { tripKey } = result.data;
            navigate(`${ROUTES.PATH.TRIP.NEW(tripKey!)}`);
        } else {
            showToast(result.error);
        }
    };

    if (!userInfo) return null;

    const { userId, unreadNotificationsCount } = userInfo;
    const sortedTrips = myTrips && myTrips.success ? [...myTrips.data].reverse() : [];
    const tripCount = sortedTrips.length;

    if (!isTripsLoading && myTrips && tripCount === 0) {
        navigate(ROUTES.PATH.HOME, { replace: true });
        return null;
    }

    return (
        <div css={page}>
            {isTripsLoading && <Indicator text='티켓 정보 불러오는 중...' />}

            <header css={header}>
                <Glass css={logo}>TRIPTYCHE</Glass>
                <div css={headerIcons}>
                    <Button icon={<Globe />} aria-label='지구본' onClick={() => navigate(ROUTES.PATH.HOME)} />
                    <span css={badgeAnchor}>
                        <Button
                            icon={<MessageCircleMore />}
                            aria-label='알림'
                            onClick={() => userId && navigate(ROUTES.PATH.NOTIFICATION(userId))}
                        />
                        {!!(pendingCheckDone && unreadNotificationsCount) && (
                            <span css={badge}>{unreadNotificationsCount}</span>
                        )}
                    </span>
                    <Button icon={<Settings />} aria-label='설정' onClick={() => navigate(ROUTES.PATH.SETTING)} />
                </div>
            </header>

            <main css={main}>
                <div css={titleRow}>
                    <div>
                        <h2 css={mainTitle}>나의 여행 티켓</h2>
                        {tripCount > 0 && (
                            <p css={subtitle}>
                                지금까지 <strong css={countAccent}>{tripCount}장</strong>의 티켓을 만들었어요
                            </p>
                        )}
                    </div>
                    {/* 게스트에게도 보여 만들 수 있다는 걸 알리고, 누르면 로그인을 유도한다 */}
                    <Button
                        css={addButton}
                        variant='filled'
                        tint={COLORS.PRIMARY}
                        onClick={() => requireMember('trip', createNewTrip)}
                        icon={<Plus />}
                        aria-label='새 여행 티켓 만들기'
                    />
                </div>

                <div css={tripList}>
                    {sortedTrips.map((trip: Trip, i: number) => (
                        <div key={trip.tripKey} css={tripItem(i)}>
                            <TripTicket tripInfo={trip} />
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default MainPage;

/* ════════════════════════════════════════════
   STYLES
════════════════════════════════════════════ */

const cardEnter = keyframes`
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0);    }
`;

const page = css`
    position: relative;
    height: 100dvh;
    display: flex;
    flex-direction: column;
    background: #f8fafc;
    font-family:
        'Outfit',
        -apple-system,
        'SF Pro Text',
        sans-serif;
`;

// 본문 위에 뜬 헤더. 헤더 자리를 끌어도 본문이 스크롤되도록 버튼만 눌린다.
const header = css`
    ${glassControls('light')};
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    z-index: 30;
    padding: calc(12px + var(--app-safe-top)) 16px 10px;
    background: linear-gradient(
        to bottom,
        rgb(248 250 252 / 0.92) 0%,
        rgb(248 250 252 / 0.7) 60%,
        rgb(248 250 252 / 0) 100%
    );
    display: flex;
    justify-content: space-between;
    align-items: center;
    pointer-events: none;

    & .lg-button {
        pointer-events: auto;
    }
`;

const logo = css`
    height: ${GLASS_CONTROL}px;
    padding: 0 18px;
    display: flex;
    align-items: center;
    border-radius: 999px;
    /* 글자는 지나가는 티켓 위에서도 읽히도록 버튼보다 진한 유리 */
    --lg-glass: rgb(255 255 255 / 0.6);
    --lg-blur: 10px;
    font-family: 'Outfit', sans-serif;
    font-size: 17px;
    font-weight: 800;
    letter-spacing: -0.3px;
    color: ${COLORS.PRIMARY};
    user-select: none;
`;

const headerIcons = css`
    display: flex;
    align-items: center;
    gap: 6px;
`;

const badgeAnchor = css`
    position: relative;
    display: inline-flex;
`;

const badge = css`
    position: absolute;
    top: 4px;
    right: 4px;
    min-width: 16px;
    height: 16px;
    background: ${COLORS.PRIMARY};
    color: #ffffff;
    font-size: 10px;
    font-weight: 700;
    line-height: 1;
    border-radius: 999px;
    border: 2px solid #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 4px;
    box-shadow: 0 2px 6px rgba(0, 113, 227, 0.35);
    pointer-events: none;
`;

const main = css`
    flex: 1;
    overflow-y: auto;
    padding: calc(${12 + GLASS_CONTROL + 14}px + var(--app-safe-top)) 16px 32px;
    display: flex;
    flex-direction: column;
`;

const titleRow = css`
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 20px;
`;

const mainTitle = css`
    font-family: 'Outfit', sans-serif;
    font-size: 26px;
    font-weight: 800;
    letter-spacing: -0.5px;
    color: #0f172a;
    line-height: 1.1;
    margin-bottom: 5px;
`;

const subtitle = css`
    font-size: 13px;
    color: #94a3b8;
    letter-spacing: -0.1px;
    font-family: 'Outfit', sans-serif;
`;

const countAccent = css`
    color: ${COLORS.PRIMARY};
    font-weight: 700;
`;

const addButton = css`
    --lg-control-size: 44px;
    flex-shrink: 0;
`;

const tripList = css`
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

const tripItem = (i: number) => css`
    animation: ${cardEnter} 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.07}s both;
`;
