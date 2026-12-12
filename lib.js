// Amer Karim Solar Panel Output - what a panel gives from the sunshine on it, and how much panel a target needs (no DOM)
(function (root) {
  'use strict';

  function num(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error(name + ' لازم يكون رقم');
    return n;
  }

  function positive(v, name) {
    var n = num(v, name);
    if (n <= 0) throw new Error(name + ' لازم يكون أكبر من صفر');
    return n;
  }

  // The efficiency is a fraction between nothing and one.
  function fraction(v, name) {
    var n = num(v, name);
    if (n <= 0 || n > 1) throw new Error(name + ' لازم تكون بين صفر وواحد (0.2 يعني 20%)');
    return n;
  }

  // The power a panel gives: the sunshine on it, times its area, times its efficiency.
  function power(area, irradiance, efficiency) {
    return positive(area, 'المساحة') * positive(irradiance, 'شدة الشمس') * fraction(efficiency, 'الكفاءة');
  }

  // The energy in a day, from the number of hours of full sunshine the place gets.
  function dailyEnergy(area, irradiance, efficiency, peakHours) {
    return power(area, irradiance, efficiency) * positive(peakHours, 'ساعات الشمس الفعالة');
  }

  function monthlyEnergy(area, irradiance, efficiency, peakHours, days) {
    return dailyEnergy(area, irradiance, efficiency, peakHours) * positive(days, 'عدد الأيام');
  }

  // How much panel is needed to make a target amount of energy in a day.
  function areaForTarget(targetWh, irradiance, efficiency, peakHours) {
    return positive(targetWh, 'الطاقة المطلوبة') /
      (positive(irradiance, 'شدة الشمس') * fraction(efficiency, 'الكفاءة') * positive(peakHours, 'ساعات الشمس الفعالة'));
  }

  // What a panel of a given area is worth in a month, with the units in kilowatt hours.
  function summary(area, irradiance, efficiency, peakHours, days) {
    var p = power(area, irradiance, efficiency);
    var day = p * positive(peakHours, 'ساعات الشمس الفعالة');
    var month = day * positive(days, 'عدد الأيام');
    return {
      power: p,
      dailyWh: day,
      monthlyWh: month,
      monthlyKwh: month / 1000,
      dailyKwh: day / 1000
    };
  }

  // Two panels side by side, which is how a question asks which one is worth the space.
  function compare(first, second) {
    var a = summary(first.area, first.irradiance, first.efficiency, first.peakHours, first.days);
    var b = summary(second.area, second.irradiance, second.efficiency, second.peakHours, second.days);
    return {
      first: a,
      second: b,
      difference: a.monthlyWh - b.monthlyWh,
      better: a.monthlyWh >= b.monthlyWh ? 'first' : 'second'
    };
  }

  var api = {
    power: power,
    dailyEnergy: dailyEnergy,
    monthlyEnergy: monthlyEnergy,
    areaForTarget: areaForTarget,
    summary: summary,
    compare: compare
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.SolarPanelOutput = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);