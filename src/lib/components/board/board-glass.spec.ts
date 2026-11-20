import { TestBed } from '@angular/core/testing';
import { compile } from 'sass';
import { Board } from '../../models/board';
import { HubBoardComponent } from './board.component';

/**
 * Columns and cards sit in the page flow, so they follow the ds glass layer translucent and never
 * blurred. A card keeps the normal tint so it still reads as its own pane over the column; only the
 * header and footer bands nested in a surface use the inner opacity, so two tints do not stack.
 */
describe('board glass layer', () => {
	function rule(css: string, selector: string): string {
		return [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
			.filter(([, sel]) =>
				sel
					.split(';')
					.pop()!
					.split(',')
					.some((s) => s.trim() === selector)
			)
			.map(([, , body]) => body)
			.join('\n');
	}

	const css = compile('projects/board/src/lib/components/board/board.component.scss').css;

	it('marks columns and cards as glass surfaces', async () => {
		await TestBed.configureTestingModule({ imports: [HubBoardComponent] }).compileComponents();
		const fixture = TestBed.createComponent(HubBoardComponent);
		const board: Board = {
			id: 1,
			title: 'Board',
			columns: [{ id: 1, title: 'Todo', cards: [{ id: 101, columnId: 1, title: 'Card', data: {} }] }]
		};
		fixture.componentRef.setInput('board', board);
		fixture.detectChanges();

		expect(fixture.nativeElement.querySelector('.hub-board__column').classList).toContain('hub-glass-surface');
		expect(fixture.nativeElement.querySelector('.hub-board__card').classList).toContain('hub-glass-surface');
	});

	it.each(['.hub-board__column', '.hub-board__card'])('tints %s with an opaque fallback and never blurs it', (selector) => {
		const declarations = rule(css, selector);

		expect(declarations).toContain('var(--hub-sys-glass-opacity, 100%)');
		expect(declarations).toContain('var(--hub-sys-glass-sheen, none)');
		expect(declarations).toContain('var(--hub-sys-glass-rim');
		expect(declarations).not.toContain('backdrop-filter');
	});

	it.each(['.hub-board__column-header', '.hub-board__column-footer', '.hub-board__card-header', '.hub-board__card-footer'])(
		'lets the band %s add no tint of its own',
		(selector) => {
			const declarations = rule(css, selector);

			expect(declarations).toContain('var(--hub-sys-glass-inner-opacity, 100%)');
			expect(declarations).not.toContain('var(--hub-sys-glass-opacity');
		}
	);
});
