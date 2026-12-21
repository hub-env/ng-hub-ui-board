import { Directive, TemplateRef } from '@angular/core';

/**
 * Directive that supplies the content drawn over a column while a card is dragged over it
 * and the column accepts that card.
 *
 * It answers "can I drop here?" for the whole column, while `cardPlaceholder` still marks the
 * exact slot the card will take. The layer ignores the pointer, so the drop keeps landing on the
 * column body underneath. Columns that refuse the card (their `predicate` returns `false`, or
 * `cardSortingDisabled` is set) never show it.
 *
 * @publicApi
 *
 * @example
 * ```html
 * <ng-template columnDropTpt let-column="column" let-card="card">
 *   <p>Drop "{{ card.title }}" in {{ column.title }}</p>
 * </ng-template>
 * ```
 */
@Directive({
	selector: '[columnDropTpt]',
	standalone: true
})
export class HubBoardColumnDropDirective {
	/**
	 * Creates a new HubBoardColumnDropDirective instance.
	 *
	 * @param templateRef - The template reference drawn over the column during a drag
	 */
	constructor(public templateRef: TemplateRef<unknown>) {}
}
