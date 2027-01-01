import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { provideTranslateService } from '@ngx-translate/core';

import { routes } from '../../app.routes';
import { Playground } from './playground';
import { ElementOne } from './element-one/element-one';
import { ElementTwo } from './element-two/element-two';

describe('Playground routes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), provideTranslateService()],
    });
  });

  it('displays two links to independent pages', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/playground', Playground);

    const cards = harness.routeNativeElement?.querySelectorAll('a.playgroundElement');
    expect(cards?.length).toBe(2);
    expect(cards?.item(0).getAttribute('href')).toBe('/playground/element-1');
    expect(cards?.item(1).getAttribute('href')).toBe('/playground/element-2');
  });

  it('loads the first element as its own route with a return link', async () => {
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl('/playground/element-1', ElementOne);
    expect(harness.routeNativeElement?.querySelector('#element-one-title')).toBeTruthy();
    expect(harness.routeNativeElement?.querySelector('.backLink')?.getAttribute('href')).toBe(
      '/playground',
    );

    await harness.navigateByUrl('/playground', Playground);
    expect(harness.routeNativeElement?.querySelectorAll('.playgroundElement').length).toBe(2);
  });

  it('loads the second element as its own route with a return link', async () => {
    const harness = await RouterTestingHarness.create();

    await harness.navigateByUrl('/playground/element-2', ElementTwo);
    expect(harness.routeNativeElement?.querySelector('#element-two-title')).toBeTruthy();
    expect(harness.routeNativeElement?.querySelector('.backLink')?.getAttribute('href')).toBe(
      '/playground',
    );
  });
});
