import { Directive, TemplateRef } from '@angular/core';

/**
 * Directive that supplies the content a column shows while it holds no cards.
 *
 * The template renders inside the column body, so the empty column keeps accepting dropped
 * cards exactly as a populated one does. It disappears as soon as the column receives a card.
 * Without it, an empty column shows nothing between its header and footer.
 *
 * @publicApi
 *
 * @example
 * ```html
 * <ng-template columnEmptyTpt let-column="column">
 *   <p>Nothing in {{ column.title }} yet.</p>
 *   <button (click)="addCard(column)">Add a card</button>
 * </ng-template>
 * ```
 */
@Directive({
	selector: '[columnEmptyTpt]',
	standalone: true
})
export class HubBoardColumnEmptyDirective {
	/**
	 * Creates a new HubBoardColumnEmptyDirective instance.
	 *
	 * @param templateRef - The template reference that contains the empty-column layout
	 */
	constructor(public templateRef: TemplateRef<unknown>) {}
}
