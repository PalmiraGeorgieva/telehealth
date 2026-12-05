const weekDays = [
    'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'
];

export const formatRecurrence = (recurrence, recurrenceDays = []) => {
    switch (recurrence) {
        case 'daily':
            return 'Daily';
        case 'weekly':{
            const days = [1, 2, 3, 4, 5, 6, 0].filter(day => recurrenceDays?.includes(day)).map(day => weekDays[day]);
            return days.length ? `Weekly on ${days.join(', ')}` : 'Weekly';
        }

        case 'monthly':
            return 'Monthly';
        default:
            return 'Does not repeat';
    }
};


export const getNextOccurrence = (therapy, now = new Date()) => {
    if (!therapy.start_date) return null;

    const start = new Date(
        `${therapy.start_date}T${therapy.start_time || '23:59:59'}`
    );

    const end = therapy.end_date ? new Date(`${therapy.end_date}T23:59:59`) : null;
    const recurrence = therapy.recurrence || 'none';

    if (!Number.isFinite(start.getTime()) || !Number.isFinite(now.getTime()) || (end && !Number.isFinite(end.getTime()))){
        return null;
    }

    if (recurrence === 'none') {
        return start >= now ? start : null;
    }

    if(end && end < now) {
        return null;
    }

    const candidate = new Date(start);

    if(candidate < now) {
        candidate.setFullYear(
            now.getFullYear(),
            now.getMonth(),
            now.getDate()
        );
    }

    const originalDay = start.getDate();

    for (let i = 0; i < 32; i++)  {
        if(end && candidate > end) {
            return null;
        }

        let matches = false;

        switch(recurrence) {
            case 'daily':
                matches = true;
                break;
            case 'weekly':
                const days = therapy.recurrence_days ?? [];

                if(days.length === 0) {
                    return null;
                }

                matches = days.includes(candidate.getDay());
                break;
            case 'monthly': {
                const lastDay = new Date(
                    candidate.getFullYear(),
                    candidate.getMonth() + 1,
                    0
                ).getDate();


                matches = candidate.getDate() === Math.min(originalDay, lastDay);

                break;
            }
            default:
                return null;
        }

        if(matches && candidate >= now && candidate >= start) {
            return candidate;
        }

        candidate.setDate(candidate.getDate() + 1);
    }
    return null;
};
