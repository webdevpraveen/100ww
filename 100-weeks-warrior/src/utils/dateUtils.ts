import { differenceInDays, addDays, startOfDay, isBefore, isAfter, isSameDay } from 'date-fns';

export const MISSION_START = startOfDay(new Date('2026-03-04T00:00:00'));
export const TOTAL_DAYS = 700;
export const TOTAL_WEEKS = 100;

export const EXPECTED_END_DATE = addDays(MISSION_START, TOTAL_DAYS);

/**
 * Calculates current progress given a specific "now" date.
 */
export function calculateProgress(now: Date = new Date()) {
    const current = startOfDay(now);

    if (isBefore(current, MISSION_START)) {
        return {
            daysPassed: 0,
            daysLeft: TOTAL_DAYS,
            weeksPassed: 0,
            weeksLeft: TOTAL_WEEKS,
            percentComplete: 0,
            isFinished: false,
        };
    }

    if (isAfter(current, EXPECTED_END_DATE) || isSameDay(current, EXPECTED_END_DATE)) {
        return {
            daysPassed: TOTAL_DAYS,
            daysLeft: 0,
            weeksPassed: TOTAL_WEEKS,
            weeksLeft: 0,
            percentComplete: 100,
            isFinished: true,
        };
    }

    const daysPassed = differenceInDays(current, MISSION_START);
    const daysLeft = TOTAL_DAYS - daysPassed;
    const weeksPassed = Math.floor(daysPassed / 7);

    // Calculate exact percentage based on days for a smoother progression
    // Or maybe user wanted exact percentage based on days, but we should show 2 decimals
    const percentComplete = Number(((daysPassed / TOTAL_DAYS) * 100).toFixed(2));

    return {
        daysPassed,
        daysLeft,
        weeksPassed: Math.min(weeksPassed, TOTAL_WEEKS),
        weeksLeft: Math.max(0, TOTAL_WEEKS - weeksPassed),
        percentComplete,
        isFinished: false,
    };
}
