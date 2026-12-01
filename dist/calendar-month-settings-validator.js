import { getTodaysDate } from "./get-todays-date";
import { not } from "@writetome51/not";
import { inRange } from "@writetome51/in-range";
export class CalendarMonthSettingsValidator {
    getValidatedSettings(newSettings, currentSettings) {
        const isInt = Number.isInteger;
        const today = getTodaysDate();
        const validated = {
            year: undefined,
            month: undefined,
            day: undefined,
            weekBeginsOn: undefined,
        };
        validated.year = isInt(newSettings.year)
            ? newSettings.year
            : isInt(currentSettings.year)
                ? currentSettings.year
                : today.year;
        validated.month = isInt(newSettings.month)
            ? newSettings.month
            : isInt(currentSettings.month)
                ? currentSettings.month
                : validated.year === today.year
                    ? today.month
                    : 1;
        validated.day = isInt(newSettings.day)
            ? newSettings.day
            : isInt(currentSettings.day)
                ? currentSettings.day
                : 1;
        validated.weekBeginsOn = isInt(newSettings.weekBeginsOn)
            ? newSettings.weekBeginsOn
            : currentSettings.weekBeginsOn || 1;
        if (not(inRange([1, 7], validated.weekBeginsOn))) {
            throw new Error(`'weekBeginsOn' must be integer from 1 to 7`);
        }
        // If any values overflow, adjustments are made here
        const date = new Date(validated.year, validated.month - 1, validated.day);
        validated.year = date.getFullYear();
        validated.month = date.getMonth() + 1;
        validated.day = date.getDate();
        return validated;
    }
}
