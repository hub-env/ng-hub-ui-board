import { Component, signal, viewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { HubBoardColumnDropDirective } from '../../directives/board-column-drop.directive';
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
	selector: 'hub-board-drop-host',
	imports: [HubBoardComponent, HubBoardColumnDropDirective],
	template: `
		<hub-board [board]="board()">
			<ng-template columnDropTpt let-column="column" let-card="card">
				<span class="drop-marker">Drop {{ card?.title }} in {{ column.title }}</span>
			</ng-template>
		</hub-board>
	`
})
class ColumnDropHostComponent {
	readonly board = signal<Board>({
		title: 'Drop board',
		columns: [
			{ id: 1, title: 'Source', cards: [{ id: 11, columnId: 1, title: 'Card', data: {} }] },
			{ id: 2, title: 'Open', cards: [] },
			{ id: 3, title: 'Closed', cards: [], predicate: () => false }
		]
	});
	readonly boardRef = viewChild.required(HubBoardComponent);
}

describe('HubBoardComponent drop-target template', () => {
	function setup() {
		const fixture = TestBed.createComponent(ColumnDropHostComponent);
		fixture.detectChanges();
		const boardRef = fixture.componentInstance.boardRef();
		(boardRef as any).dragState.set({
			type: 'card',
			sourceColumnIndex: 0,
			sourceCardIndex: 0,
			item: fixture.componentInstance.board().columns![0].cards[0]
		});
		return { fixture, boardRef };
	}

	function dragOver(fixture: ReturnType<typeof setup>['fixture'], columnIndex: number): void {
		const bodies = fixture.nativeElement.querySelectorAll('.hub-board__column-body');
		bodies[columnIndex].dispatchEvent(new DragEvent('dragover', { bubbles: true, cancelable: true } as EventInit));
		fixture.detectChanges();
	}

	it('draws nothing until a card is dragged over a column', () => {
		const { fixture } = setup();
		expect(fixture.nativeElement.querySelector('.drop-marker')).toBeNull();
	});

	it('covers an accepting column with the template, with column and card as context', () => {
		const { fixture } = setup();
		dragOver(fixture, 1);

		const layers = fixture.nativeElement.querySelectorAll('.hub-board__column-drop');
		expect(layers.length).toBe(1);
		expect(layers[0].getAttribute('aria-hidden')).toBe('true');
		expect(layers[0].textContent).toContain('Drop Card in Open');
	});

	it('never shows the template over a column whose predicate refuses the card', () => {
		const { fixture } = setup();
		dragOver(fixture, 2);
		expect(fixture.nativeElement.querySelector('.drop-marker')).toBeNull();
	});

	it('removes the template when the drag ends', () => {
		const { fixture, boardRef } = setup();
		dragOver(fixture, 1);
		boardRef.onCardDragEnd(new DragEvent('dragend'));
		fixture.detectChanges();
		expect(fixture.nativeElement.querySelector('.drop-marker')).toBeNull();
	});
});
