import { Component, signal, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { HubBoardColumnEmptyDirective } from '../../directives/board-column-empty.directive';
import { Board } from '../../models/board';
import { HubBoardComponent } from './board.component';

// jsdom does not implement `DragEvent`; a bubbling `Event` is enough for the handlers.
if (typeof (globalThis as any).DragEvent === 'undefined') {
	(globalThis as any).DragEvent = class DragEvent extends Event {
		dataTransfer: unknown = null;
		clientY = 0;
	};
}

@Component({
	selector: 'hub-board-empty-host',
	imports: [HubBoardComponent, HubBoardColumnEmptyDirective],
	template: `
		<hub-board [board]="board()">
			<ng-template columnEmptyTpt let-column="column">
				<span class="empty-marker">Nothing in {{ column.title }}</span>
			</ng-template>
		</hub-board>
	`
})
class EmptyColumnHostComponent {
	readonly board = signal<Board>({
		title: 'Empty column board',
		columns: [
			{ id: 1, title: 'Filled', cards: [{ id: 11, columnId: 1, title: 'Card', data: {} }] },
			{ id: 2, title: 'Vacant', cards: [] }
		]
	});
	readonly boardRef = viewChild.required(HubBoardComponent);
}

describe('HubBoardComponent empty-column template', () => {
	function setup() {
		const fixture = TestBed.createComponent(EmptyColumnHostComponent);
		fixture.detectChanges();
		return fixture;
	}

	it('renders the template only inside a column without cards, with the column as context', () => {
		const fixture = setup();
		const markers = fixture.nativeElement.querySelectorAll('.hub-board__column-body .empty-marker');

		expect(markers.length).toBe(1);
		expect(markers[0].textContent).toContain('Nothing in Vacant');
	});

	it('drops the list role while the template is shown, since a list may only hold list items', () => {
		const fixture = setup();
		const roles = () =>
			[...fixture.nativeElement.querySelectorAll('.hub-board__column-body')].map((el: Element) =>
				el.getAttribute('role')
			);
		expect(roles()).toEqual(['list', null]);

		const board = fixture.componentInstance.board();
		board.columns![1].cards.push({ id: 21, columnId: 2, title: 'Arrived', data: {} });
		fixture.componentInstance.board.set({ ...board });
		fixture.detectChanges();
		expect(roles()).toEqual(['list', 'list']);
	});

	it('removes the template once the column receives a card', () => {
		const fixture = setup();
		const board = fixture.componentInstance.board();
		board.columns![1].cards.push({ id: 21, columnId: 2, title: 'Arrived', data: {} });
		fixture.componentInstance.board.set({ ...board });
		fixture.detectChanges();

		expect(fixture.nativeElement.querySelector('.empty-marker')).toBeNull();
	});

	it('keeps the empty column a drop target while the template is shown', () => {
		const fixture = setup();
		const board = fixture.componentInstance.board();
		const boardRef = fixture.componentInstance.boardRef();
		const moved = vi.fn();
		boardRef.onCardMoved.subscribe(moved);

		(boardRef as any).dragState.set({
			type: 'card',
			sourceColumnIndex: 0,
			sourceCardIndex: 0,
			item: board.columns![0].cards[0]
		});

		const marker: HTMLElement = fixture.nativeElement.querySelector('.empty-marker');
		const over = new DragEvent('dragover', { bubbles: true, cancelable: true } as EventInit);
		marker.dispatchEvent(over);

		expect(over.defaultPrevented).toBe(true);
		expect(boardRef.hoveredColumnIndex()).toBe(1);

		marker.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true } as EventInit));
		fixture.detectChanges();

		expect(moved).toHaveBeenCalledTimes(1);
		expect(board.columns![1].cards.map((card) => card.id)).toEqual([11]);

		// The source column emptied in the same drop, so it now carries the template instead.
		const markers = fixture.nativeElement.querySelectorAll('.empty-marker');
		expect(markers.length).toBe(1);
		expect(markers[0].textContent).toContain('Nothing in Filled');
	});
});
