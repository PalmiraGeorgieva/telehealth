import * as Notifications from 'expo-notifications';
import { getNextOccurrence } from './scheduling';
import { supabase } from '../lib/supabase';

let reminderPause = false;
export const pauseReminderScheduling = () => {
    reminderPause = true;
};

export const resumeReminderScheduling = () => {
    reminderPause = false;
};

Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowBanner: true,
        shouldShowList: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
    }),
});


export const requestNotificationPermissions = async () => {

    const { status } = await Notifications.getPermissionsAsync();

    if (status === 'granted') {
        return true;
    }

    const permission = await Notifications.requestPermissionsAsync();

    return permission.status === 'granted';
};

export const getReminderDates = (therapy) => {
    if (!therapy.reminder_minutes || !therapy.start_time) {
        return [];
    }

    const dates = [];
    const now = new Date();

    const reminderMs = therapy.reminder_minutes * 60 * 1000;

    const limit = new Date(now);
    limit.setDate(limit.getDate() + 90);

    let searchFrom = new Date(
        now.getTime() + reminderMs + 1
    );

    while (dates.length < 100) {
        const occurrence = getNextOccurrence(therapy, searchFrom);
        if(!occurrence || !Number.isFinite(occurrence.getTime())) {
            break;
        }

        const reminderDate = new Date(
            occurrence.getTime() - reminderMs
        );

        if(reminderDate > limit) {
            break;
        }

        if(reminderDate > now) {
            dates.push(reminderDate);
        }

        if(!therapy.recurrence || therapy.recurrence === 'none') {
            break;
        }

        searchFrom = new Date(occurrence.getTime() + 1000);
    }
    return dates;
};
export const scheduleTherapyReminder = async (therapy, isActive = () => true) => {
    const canSchedule = () => !reminderPause && isActive();
    if (!canSchedule()) return [];

    await cancelTherapyReminders(therapy.id);

    const reminderDates = getReminderDates(therapy);

    if (reminderDates.length === 0 || !canSchedule()) {
        return [];
    }

    const hasPermission = await requestNotificationPermissions();

    if (!hasPermission || !canSchedule()) {
        return [];
    }

    const notificationIds = [];

    for (const reminderDate of reminderDates) {
        if(!canSchedule()) break;

        if (reminderDate.getTime() <= Date.now()) {
            continue;
        }

        const notificationId =
            await Notifications.scheduleNotificationAsync({
                content: {
                    title: 'Therapy Reminder',
                    body: `Your therapy starts in ${therapy.reminder_minutes} minutes.`,
                    sound: 'default',
                    data: {
                        therapyId: therapy.id,
                        userId: therapy.user_id,
                        kind: 'therapy-reminder',
                    },
                },
                trigger: {
                    type: Notifications.SchedulableTriggerInputTypes.DATE,
                    date: reminderDate.getTime(),
                },
            });

        if(!canSchedule()) {
            await Notifications.cancelScheduledNotificationAsync(
                notificationId
            );

            break;
        }

        notificationIds.push(notificationId);
    }

    console.log('Total reminders scheduled:', notificationIds.length);

    return notificationIds;
};

export const cancelTherapyReminders = async (therapyId) => {
    const notifications = await Notifications.getAllScheduledNotificationsAsync();

    for(const notification of notifications) {
        const data = notification.content.data;

        if(data?.kind === 'therapy-reminder' && data?.therapyId === therapyId) {
            await Notifications.cancelScheduledNotificationAsync(
                notification.identifier
            );

            console.log('Reminder cancelled:', notification.identifier);
        }
    }
};

export const cancelUserReminders = async (userId) => {
    const scheduled =
        await Notifications.getAllScheduledNotificationsAsync();

    const userReminders = scheduled.filter(
        item =>
            item.content.data?.userId === userId &&
            item.content.data?.kind === 'therapy-reminder'
    );

    for (const reminder of userReminders) {
        await Notifications.cancelScheduledNotificationAsync(
            reminder.identifier
        );
    }

    console.log('User reminders cancelled:', userReminders.length);
};

export const syncUserReminders = async (userId, isActive = () => true) => {
    const { data: therapies, error } = await supabase
        .from('therapies')
        .select('*')
        .eq('user_id', userId)
        .not('reminder_minutes', 'is', null);

    if (error) throw error;

    if(!isActive()) return;

    await cancelUserReminders(userId);

    for (const therapy of therapies ?? []) {
        if (!isActive()) {
            return;
        }

        await scheduleTherapyReminder(therapy, isActive);
    }
    console.log('Reminder synchronization completed');
}