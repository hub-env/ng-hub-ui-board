import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHubBoard } from '../../board-config';
import { Board } from '../../models/board';
import { HubBoardComponent } from './board.component';

const BOARD: Board = {
	title: 'Board',
	columns: [
		{ id: 1, title: 'To do', description: 'Not started', cards: [{ id: 11, columnId: 1, title: 'Card', data: {} }] },
		{ id: 2, title: 'Done', cards: [] }
	]
};

describe('HubBoardComponent heading level', () => {
	function setup(providers: unknown[] = []): ComponentFixture<HubBoardComponent> {
		TestBed.configureTestingModule({ imports: [HubBoardComponent], providers: providers as never[] });
		const fixture = TestBed.createComponent(HubBoardComponent);
		fixture.componentRef.setInput('board', BOARD);
		fixture.detectChanges();
		return fixture;
	}

	const levels = (fixture: ComponentFixture<HubBoardComponent>) =>
		[...fixture.nativeElement.querySelectorAll('.hub-board__column-header-title')].map((el: Element) =>
			el.getAttribute('aria-level')
		);

	it('announces the column titles at level 2 by default', () => {
		expect(levels(setup())).toEqual(['2', '2']);
	});

	it('takes the application default, and the input over it', () => {
		const fixture = setup([provideHubBoard({ headingLevel: 3 })]);
		expect(levels(fixture)).toEqual(['3', '3']);

		fixture.componentRef.setInput('headingLevel', 4);
		fixture.detectChanges();
		expect(levels(fixture)).toEqual(['4', '4']);
	});

	it('keeps card titles and column descriptions out of the heading outline', () => {
		const host: HTMLElement = setup().nativeElement;
		const headings = [...host.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(
			(el) => el.getAttribute('role') !== 'presentation'
		);

		expect(headings.map((el) => el.textContent?.trim())).toEqual(['To do', 'Done']);
	});
});
