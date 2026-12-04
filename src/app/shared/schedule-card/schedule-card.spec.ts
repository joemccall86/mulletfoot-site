import { TestBed } from '@angular/core/testing';
import { SCHEDULE } from '../../data/schedule';
import { ScheduleCard } from './schedule-card';

describe('ScheduleCard', () => {
  it('renders the web variant with icons, address, and reward', async () => {
    const fixture = TestBed.createComponent(ScheduleCard);
    fixture.componentRef.setInput('item', SCHEDULE[0]);
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Celery City Craft');
    expect(element.textContent).toContain('114 S Palmetto Ave, Sanford, FL');
    expect(element.textContent).toContain('Free drink with completed run!');
    expect(element.textContent).toContain('Get Directions');
    expect(element.querySelector('svg')).toBeTruthy();
  });

  it('renders the flyer variant with the run-card classes', async () => {
    const fixture = TestBed.createComponent(ScheduleCard);
    fixture.componentRef.setInput('item', SCHEDULE.find((s) => s.day === 'Sundays')!);
    fixture.componentRef.setInput('variant', 'flyer');
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('.run-card.blue')).toBeTruthy();
    expect(element.textContent).toContain('Colonial Room Sanford');
    expect(element.textContent).toContain('Coffee & Community');
  });

  it('opens Google Maps directions for the item address', async () => {
    const fixture = TestBed.createComponent(ScheduleCard);
    fixture.componentRef.setInput('item', SCHEDULE[0]);
    await fixture.whenStable();

    const open = vi.spyOn(window, 'open').mockImplementation(() => null);
    (fixture.nativeElement as HTMLElement)
      .querySelector('button')
      ?.click();

    expect(open).toHaveBeenCalledWith(
      `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        SCHEDULE[0].address,
      )}`,
      '_blank',
    );
    open.mockRestore();
  });
});
