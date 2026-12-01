import { GetWeeks } from "./get-weeks.js";
import { CalendarMonthSettingsValidator } from "./calendar-month-settings-validator.js";

export class CalendarMonth {
   get data() {
      return Object.freeze(Object.assign({}, this.__data));
   }

   constructor(settings, __settingsValidator = new CalendarMonthSettingsValidator()) {
      this.__settingsValidator = __settingsValidator;
      this.__data = {
         year: undefined,
         month: undefined,
         day: undefined,
         weekBeginsOn: undefined,
         weeks: undefined,
      };
      this.set(settings);
   }

   set(settings = {}) {
      const previousSetting = Object.assign({}, this.__data);
      this.__data = Object.assign(
         Object.assign({}, this.__data),
         this.__settingsValidator.getValidatedSettings(settings, this.__data)
      );
      if (
         this.__data.month !== previousSetting.month ||
         this.__data.year !== previousSetting.year ||
         this.__data.weekBeginsOn !== previousSetting.weekBeginsOn
         // We don't check if `day` changed because a change to `day` alone doesn't trigger
         // weeks recalculation.
      ) {
         this.__data.weeks = GetWeeks.go(this.__data);
      }
   }
}
