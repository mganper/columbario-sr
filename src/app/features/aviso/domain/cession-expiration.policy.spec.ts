import { isCessionEndingWithinPeriod } from './cession-expiration.policy';

describe('isCessionEndingWithinPeriod', () => {
	it('incluye hoy y limita el periodo mensual al último día del mes', () => {
		expect(isCessionEndingWithinPeriod('2026-01-31', '2026-01-31', '1-month')).toBeTrue();
		expect(isCessionEndingWithinPeriod('2026-02-28', '2026-01-31', '1-month')).toBeTrue();
		expect(isCessionEndingWithinPeriod('2026-03-01', '2026-01-31', '1-month')).toBeFalse();
	});

	it('admite periodos de 15 días y varios meses', () => {
		expect(isCessionEndingWithinPeriod('2026-02-15', '2026-01-31', '15-days')).toBeTrue();
		expect(isCessionEndingWithinPeriod('2026-02-16', '2026-01-31', '15-days')).toBeFalse();
		expect(isCessionEndingWithinPeriod('2026-04-30', '2026-01-31', '3-months')).toBeTrue();
		expect(isCessionEndingWithinPeriod('2026-05-01', '2026-01-31', '3-months')).toBeFalse();
	});

	it('excluye las cesiones vencidas', () => {
		expect(isCessionEndingWithinPeriod('2026-01-30', '2026-01-31', '1-month')).toBeFalse();
	});
});